"""
Exporta totes les pàgines estàtiques compilades a `dist/` en fitxers HTML
100% autònoms i clicables directament des de l'explorador de fitxers
(`<slug>.html` i `index.html` a l'arrel del projecte).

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

SLUGS = [
    'serrat-llobater',
    'pica-destats',
    'vulturo',
    'tosa-dalp',
    'penyes-altes-del-moixero',
    'canigo',
    'carlit',
    'pedro-dels-quatre-batlles-port-del-comte',
]


def read_text(p):
    with open(p, 'r', encoding='utf-8') as f:
        return f.read()


def inline_assets(html, out_file):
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

    html = re.sub(r'href="/"', 'href="index.html"', html)
    for slug in SLUGS:
        html = re.sub(rf'href="/{re.escape(slug)}/?"', f'href="{slug}.html"', html)

    html = re.sub(r'<meta property="og:image" content="/[^"]+">', '', html)

    with open(out_file, 'w', encoding='utf-8') as f:
        f.write(html)
    size_kb = os.path.getsize(out_file) / 1024.0
    print(f'Exported standalone HTML -> {os.path.basename(out_file):48s} ({size_kb:6.1f} KB)')


if __name__ == '__main__':
    pages = [(os.path.join(DIST, 'index.html'), os.path.join(ROOT, 'index.html'))]
    for slug in SLUGS:
        pages.append((os.path.join(DIST, slug, 'index.html'), os.path.join(ROOT, f'{slug}.html')))

    for src, dst in pages:
        if os.path.exists(src):
            inline_assets(read_text(src), dst)
        else:
            print('MISSING:', src)
