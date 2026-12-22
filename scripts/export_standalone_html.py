"""
Exporta les pàgines estàtiques compilades a `dist/` en fitxers HTML
100% autònoms i clicables directament des de l'explorador de fitxers
(`serrat-llobater.html` i `index.html` a l'arrel del projecte).

- Incrusta tot el CSS dins `<style>`.
- Incrusta totes les imatges locals en Base64 (zero enllaços trencats en `file:///`).
- Ajusta els enllaços interns perquè funcionin directament entre fitxers locals.
"""
import base64
import mimetypes
import os
import re

ROOT = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
DIST = os.path.join(ROOT, 'dist')
BASE_PATH = '/7MUNTJU/'


def read_text(p):
    with open(p, 'r', encoding='utf-8') as f:
        return f.read()


def inline_assets(html, out_file):
    # 1. Inline local stylesheets (<link rel="stylesheet" href="/_astro/...">)
    def repl_css(m):
        href = m.group(1)
        if href.startswith('http://') or href.startswith('https://') or href.startswith('//'):
            return m.group(0)
        css_path = os.path.join(DIST, href.removeprefix(BASE_PATH).lstrip('/'))
        if os.path.exists(css_path):
            css = read_text(css_path)
            return f'<style>\n{css}\n</style>'
        return m.group(0)

    html = re.sub(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\'][^>]*>', repl_css, html)

    # 2. Inline local images as base64 data URIs
    def repl_img(m):
        src = m.group(1)
        if src.startswith('http') or src.startswith('data:'):
            return m.group(0)
        img_path = os.path.join(DIST, src.removeprefix(BASE_PATH).lstrip('/'))
        if os.path.exists(img_path):
            mime, _ = mimetypes.guess_type(img_path)
            mime = mime or 'image/jpeg'
            with open(img_path, 'rb') as f:
                b64 = base64.b64encode(f.read()).decode('ascii')
            return f'src="data:{mime};base64,{b64}"'
        return m.group(0)

    html = re.sub(r'src="([^"]+)"', repl_img, html)

    # 3. Rewrite internal links for standalone file:/// browsing
    html = re.sub(r'href="/"', 'href="index.html"', html)
    html = re.sub(r'href="/serrat-llobater/?"', 'href="serrat-llobater.html"', html)

    # 4. Also fix og:image meta if local so it doesn't break validation
    html = re.sub(r'<meta property="og:image" content="/[^"]+">', '', html)

    with open(out_file, 'w', encoding='utf-8') as f:
        f.write(html)
    size_kb = os.path.getsize(out_file) / 1024.0
    print(f'Exported standalone clickable HTML -> {out_file} ({size_kb:.1f} KB)')


if __name__ == '__main__':
    pages = [
        (os.path.join(DIST, 'serrat-llobater', 'index.html'), os.path.join(ROOT, 'serrat-llobater.html')),
        (os.path.join(DIST, 'index.html'), os.path.join(ROOT, 'index.html')),
    ]
    for src, dst in pages:
        if os.path.exists(src):
            inline_assets(read_text(src), dst)
        else:
            print('MISSING:', src)
