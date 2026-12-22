"""
Generador cartogràfic real per a TOTES les muntanyes del Projecte Pica d'Estats.

Fonts d'elevació oficials:
  - ICGC MDE 2m (`terreny_icgc_2m_rgb`) per als cims de Catalunya.
  - AWS Open Data Terrarium DEM (basat en SRTM/EU-DEM) per als cims de Catalunya Nord
    (Canigó i Carlit), on el MDE de l'ICGC no arriba.

Genera per a cada muntanya:
  - public/topo/<slug>-profile.svg   (perfil real del relleu amb traç fi, cotes i marca del cim)
  - public/topo/<slug>-contours.svg  (fragment real de corbes de nivell amb marching squares)
"""
import math
import os
import struct
import urllib.request
import zlib

COLOR_GREEN = "#1F3328"
COLOR_GREEN_SOFT = "#3B5244"
COLOR_STONE = "#5B605B"
COLOR_STONE_LIGHT = "#A8ADA6"
COLOR_EARTH = "#7C5A3E"
COLOR_PAPER = "#F5F1E8"
COLOR_MAP_BG = "#EFEADF"


def deg2pix(lat_deg, lon_deg, zoom, tile_size):
    lat_rad = math.radians(lat_deg)
    n = 2.0 ** zoom
    fx = (lon_deg + 180.0) / 360.0 * n * tile_size
    fy = (1.0 - math.asinh(math.tan(lat_rad)) / math.pi) / 2.0 * n * tile_size
    return fx, fy


def decode_png_rgb(data):
    assert data[:8] == b'\x89PNG\r\n\x1a\n', 'No és un PNG vàlid'
    pos = 8
    idat = bytearray()
    width = height = color_type = None
    while pos < len(data):
        length = struct.unpack('>I', data[pos:pos+4])[0]
        ctype = data[pos+4:pos+8]
        chunk = data[pos+8:pos+8+length]
        pos += 12 + length
        if ctype == b'IHDR':
            width, height, bit_depth, color_type, *_ = struct.unpack('>IIBBBBB', chunk)
        elif ctype == b'IDAT':
            idat.extend(chunk)
        elif ctype == b'IEND':
            break
    raw = zlib.decompress(bytes(idat))
    bpp = 4 if color_type == 6 else 3
    stride = width * bpp
    out = bytearray(height * stride)
    in_pos = 0
    for y in range(height):
        ftype = raw[in_pos]
        in_pos += 1
        row_start = y * stride
        prev_start = (y - 1) * stride
        for x in range(stride):
            val = raw[in_pos + x]
            a = out[row_start + x - bpp] if x >= bpp else 0
            b = out[prev_start + x] if y > 0 else 0
            c = out[prev_start + x - bpp] if (y > 0 and x >= bpp) else 0
            if ftype == 0:
                recon = val
            elif ftype == 1:
                recon = (val + a) & 0xff
            elif ftype == 2:
                recon = (val + b) & 0xff
            elif ftype == 3:
                recon = (val + ((a + b) >> 1)) & 0xff
            elif ftype == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                recon = (val + pr) & 0xff
            else:
                raise ValueError(f'Filtre PNG desconegut {ftype}')
            out[row_start + x] = recon
        in_pos += stride
    return width, height, bpp, out


class DEMGrid:
    def __init__(self, source='icgc', zoom=12, cache_dir='scripts/.tile_cache'):
        self.source = source
        self.zoom = zoom
        self.cache_dir = cache_dir
        os.makedirs(cache_dir, exist_ok=True)
        self.tiles = {}
        self.tile_size = 512 if source == 'icgc' else 256

    def get_tile(self, tx, ty):
        key = (self.source, self.zoom, tx, ty)
        if key in self.tiles:
            return self.tiles[key]
        cache_path = os.path.join(self.cache_dir, f'{self.source}_{self.zoom}_{tx}_{ty}.png')
        if os.path.exists(cache_path):
            with open(cache_path, 'rb') as f:
                raw = f.read()
        else:
            if self.source == 'icgc':
                url = f'https://tilemaps.icgc.cat/tileserver/tileserver.php/terreny_icgc_2m_rgb/{self.zoom}/{tx}/{ty}.png'
            else:
                url = f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{self.zoom}/{tx}/{ty}.png'
            req = urllib.request.Request(url, headers={'User-Agent': 'GuiaMuntanyesEditorial/1.0'})
            raw = urllib.request.urlopen(req, timeout=20).read()
            with open(cache_path, 'wb') as f:
                f.write(raw)
        w, h, bpp, pixels = decode_png_rgb(raw)
        self.tile_size = w
        self.tiles[key] = (w, h, bpp, pixels)
        return self.tiles[key]

    def decode_elev(self, r, g, b):
        if self.source == 'icgc':
            return -10000.0 + ((r * 65536 + g * 256 + b) * 0.1)
        return (r * 256.0 + g + b / 256.0) - 32768.0

    def elev_at(self, lat, lon):
        fx, fy = deg2pix(lat, lon, self.zoom, self.tile_size)
        tx = int(fx // self.tile_size)
        ty = int(fy // self.tile_size)
        w, h, bpp, pixels = self.get_tile(tx, ty)
        lx = fx - tx * w
        ly = fy - ty * h
        x0 = max(0, min(w - 1, int(math.floor(lx))))
        y0 = max(0, min(h - 1, int(math.floor(ly))))
        x1 = min(w - 1, x0 + 1)
        y1 = min(h - 1, y0 + 1)
        dx = lx - x0
        dy = ly - y0

        def px(ix, iy):
            idx = (iy * w + ix) * bpp
            return self.decode_elev(pixels[idx], pixels[idx + 1], pixels[idx + 2])

        z00, z10, z01, z11 = px(x0, y0), px(x1, y0), px(x0, y1), px(x1, y1)
        return (z00 * (1 - dx) * (1 - dy) +
                z10 * dx * (1 - dy) +
                z01 * (1 - dx) * dy +
                z11 * dx * dy)


def smooth_1d(vals, radius=2):
    n = len(vals)
    out = []
    for i in range(n):
        s = w = 0.0
        for k in range(-radius, radius + 1):
            j = max(0, min(n - 1, i + k))
            weight = math.exp(-(k * k) / (2 * max(0.8, radius * 0.55) ** 2))
            s += vals[j] * weight
            w += weight
        out.append(s / w)
    return out


def catmull_rom_path(pts):
    if len(pts) < 2:
        return ''
    d = [f'M {pts[0][0]:.2f} {pts[0][1]:.2f}']
    n = len(pts)
    for i in range(n - 1):
        p0 = pts[i - 1] if i > 0 else pts[0]
        p1 = pts[i]
        p2 = pts[i + 1]
        p3 = pts[i + 2] if i + 2 < n else pts[-1]
        c1x = p1[0] + (p2[0] - p0[0]) / 6.0
        c1y = p1[1] + (p2[1] - p0[1]) / 6.0
        c2x = p2[0] - (p3[0] - p1[0]) / 6.0
        c2y = p2[1] - (p3[1] - p1[1]) / 6.0
        d.append(f'C {c1x:.2f} {c1y:.2f} {c2x:.2f} {c2y:.2f} {p2[0]:.2f} {p2[1]:.2f}')
    return ' '.join(d)


def smooth_grid_2d(grid, passes=1):
    h, w = len(grid), len(grid[0])
    cur = [row[:] for row in grid]
    for _ in range(passes):
        nxt = [[0.0] * w for _ in range(h)]
        for y in range(h):
            y0, y1 = max(0, y - 1), min(h - 1, y + 1)
            for x in range(w):
                x0, x1 = max(0, x - 1), min(w - 1, x + 1)
                nxt[y][x] = (
                    cur[y][x] * 4.0 +
                    cur[y0][x] + cur[y1][x] + cur[y][x0] + cur[y][x1] +
                    0.5 * (cur[y0][x0] + cur[y0][x1] + cur[y1][x0] + cur[y1][x1])
                ) / 10.0
        cur = nxt
    return cur


def marching_squares_segments(grid, level):
    h, w = len(grid), len(grid[0])
    segs = []

    def interp(v1, v2, x1, y1, x2, y2):
        dv = v2 - v1
        if abs(dv) < 1e-9:
            return (0.5 * (x1 + x2), 0.5 * (y1 + y2))
        t = max(0.0, min(1.0, (level - v1) / dv))
        return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))

    for y in range(h - 1):
        for x in range(w - 1):
            tl, tr, br, bl = grid[y][x], grid[y][x + 1], grid[y + 1][x + 1], grid[y + 1][x]
            code = (8 if tl >= level else 0) | (4 if tr >= level else 0) | (2 if br >= level else 0) | (1 if bl >= level else 0)
            if code in (0, 15):
                continue
            top = lambda: interp(tl, tr, x, y, x + 1, y)
            right = lambda: interp(tr, br, x + 1, y, x + 1, y + 1)
            bottom = lambda: interp(bl, br, x, y + 1, x + 1, y + 1)
            left = lambda: interp(tl, bl, x, y, x, y + 1)
            if code in (1, 14): segs.append((left(), bottom()))
            elif code in (2, 13): segs.append((bottom(), right()))
            elif code in (3, 12): segs.append((left(), right()))
            elif code in (4, 11): segs.append((top(), right()))
            elif code == 5:
                if 0.25 * (tl + tr + br + bl) >= level:
                    segs.extend([(left(), top()), (bottom(), right())])
                else:
                    segs.extend([(left(), bottom()), (top(), right())])
            elif code in (6, 9): segs.append((top(), bottom()))
            elif code in (7, 8): segs.append((left(), top()))
            elif code == 10:
                if 0.25 * (tl + tr + br + bl) >= level:
                    segs.extend([(left(), bottom()), (top(), right())])
                else:
                    segs.extend([(left(), top()), (bottom(), right())])
    return segs


def chain_segments(segs, eps=1e-3):
    def key(pt):
        return (round(pt[0] / eps), round(pt[1] / eps))

    adj = {}
    for i, (a, b) in enumerate(segs):
        ka, kb = key(a), key(b)
        adj.setdefault(ka, []).append((i, b))
        adj.setdefault(kb, []).append((i, a))

    used = [False] * len(segs)
    polylines = []
    for i, (a, b) in enumerate(segs):
        if used[i]:
            continue
        used[i] = True
        line = [a, b]
        for _rev in range(2):
            while True:
                k = key(line[-1])
                nxt = None
                for si, pt in adj.get(k, []):
                    if not used[si]:
                        used[si] = True
                        nxt = pt
                        break
                if nxt is None:
                    break
                line.append(nxt)
            line.reverse()
        polylines.append(line)
    return polylines


def build_profile_svg(grid, cfg):
    slug = cfg['slug']
    name = cfg['name']
    summit_lat, summit_lon = cfg['lat'], cfg['lon']
    alt_str = cfg['alt_str']
    half_width_m = cfg.get('profile_half_w', 2400.0)
    bearing_deg = cfg.get('bearing', 100.0)
    left_label = cfg.get('left_label', 'O')
    right_label = cfg.get('right_label', 'E')
    scale_m = cfg.get('profile_scale_m', 1000)

    W, H = 760, 275
    pad_l, pad_r, pad_t, pad_b = 68, 24, 58, 46
    plot_w = W - pad_l - pad_r
    plot_h = H - pad_t - pad_b

    m_per_deg_lat = 111320.0
    m_per_deg_lon = 111320.0 * math.cos(math.radians(summit_lat))
    theta = math.radians(bearing_deg)
    ux, uy = math.sin(theta), math.cos(theta)
    px, py = -uy, ux

    samples = 120
    layer_offsets = [-420.0, -210.0, 0.0, 260.0]

    profiles = []
    main_min, main_max = 1e9, -1e9
    for off in layer_offsets:
        elevs = []
        for i in range(samples):
            t = (i / (samples - 1)) * 2.0 - 1.0
            dist = t * half_width_m
            dx_m = ux * dist + px * off
            dy_m = uy * dist + py * off
            lat = summit_lat + dy_m / m_per_deg_lat
            lon = summit_lon + dx_m / m_per_deg_lon
            elevs.append(grid.elev_at(lat, lon))
        sm = smooth_1d(elevs, radius=1 if off == 0.0 else 3)
        if off == 0.0:
            c = samples // 2
            peak_idx = max(range(c - 12, c + 13), key=lambda k: elevs[k])
            profiles.append((off, elevs, sm, peak_idx))
            main_min, main_max = min(sm), max(sm)
        else:
            profiles.append((off, elevs, sm, None))

    y_min = math.floor(main_min / 50.0) * 50.0 - 20.0
    y_max = math.ceil(main_max / 25.0) * 25.0 + 35.0
    if (y_max - y_min) < 220:
        y_min = math.floor(main_min / 20.0) * 20.0 - 12.0
        y_max = math.ceil(main_max / 10.0) * 10.0 + 20.0

    def to_xy(i, elev, y_shift=0.0):
        return (pad_l + (i / (samples - 1)) * plot_w,
                pad_t + (1.0 - (elev - y_min) / (y_max - y_min)) * plot_h + y_shift)

    bg_lines = [(pad_t + (1.0 - k / 5.0) * plot_h, y_min + (y_max - y_min) * (k / 5.0)) for k in range(1, 5)]
    _, main_raw, main_sm, peak_idx = [p for p in profiles if p[0] == 0.0][0]
    peak_x, peak_y = to_xy(peak_idx, main_sm[peak_idx])
    gid = f'ridge-wash-{slug[:8]}'
    src_note = 'MDE 2m ICGC' if cfg.get('source', 'icgc') == 'icgc' else 'DEM Terrarium / SRTM'

    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" fill="none" role="img" '
        f'aria-label="Perfil topogràfic real de {name} ({alt_str}) elaborat amb {src_note}">',
        '  <defs>',
        f'    <linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1">',
        f'      <stop offset="0%" stop-color="{COLOR_GREEN}" stop-opacity="0.10"/>',
        f'      <stop offset="100%" stop-color="{COLOR_GREEN}" stop-opacity="0.0"/>',
        '    </linearGradient>',
        '  </defs>',
    ]

    for y_band, elev_band in bg_lines:
        parts.append(
            f'  <line x1="{pad_l}" y1="{y_band:.1f}" x2="{W - pad_r}" y2="{y_band:.1f}" '
            f'stroke="{COLOR_STONE_LIGHT}" stroke-width="0.7" stroke-dasharray="2 5" opacity="0.5"/>'
        )
        parts.append(
            f'  <text x="{pad_l - 8}" y="{y_band + 4:.1f}" text-anchor="end" '
            f'font-family="ui-monospace, SFMono-Regular, Menlo, monospace" '
            f'font-size="12" fill="{COLOR_STONE}" opacity="0.84">{int(round(elev_band))} m</text>'
        )

    styles = {
        -420.0: (COLOR_STONE_LIGHT, 0.8, 0.52, -10),
        -210.0: (COLOR_STONE, 0.85, 0.36, -5),
        260.0: (COLOR_GREEN_SOFT, 0.8, 0.28, 9),
    }
    for off, _, sm, _ in profiles:
        if off == 0.0:
            continue
        stroke, sw, op, yshift = styles[off]
        d = catmull_rom_path([to_xy(i, sm[i], yshift) for i in range(samples)])
        parts.append(f'  <path d="{d}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')

    main_pts = [to_xy(i, main_sm[i], 0.0) for i in range(samples)]
    main_d = catmull_rom_path(main_pts)
    base_y = H - pad_b
    fill_d = main_d + f' L {main_pts[-1][0]:.2f} {base_y:.2f} L {main_pts[0][0]:.2f} {base_y:.2f} Z'
    parts.append(f'  <path d="{fill_d}" fill="url(#{gid})"/>')
    parts.append(f'  <path d="{main_d}" stroke="{COLOR_GREEN}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>')

    parts.append(f'  <line x1="{pad_l}" y1="{base_y:.1f}" x2="{W - pad_r}" y2="{base_y:.1f}" stroke="{COLOR_GREEN}" stroke-width="0.8" opacity="0.45"/>')
    parts.append(f'  <text x="{pad_l}" y="{base_y + 20:.1f}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" letter-spacing="0.08em" fill="{COLOR_STONE}">{left_label}</text>')
    parts.append(f'  <text x="{W - pad_r}" y="{base_y + 20:.1f}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" letter-spacing="0.08em" fill="{COLOR_STONE}">{right_label}</text>')

    px_per_m = plot_w / (2.0 * half_width_m)
    scale_px = scale_m * px_per_m
    sx0, sx1, sy = W - pad_r - scale_px, W - pad_r, base_y + 36
    scale_lbl = f'{int(scale_m / 1000)} km' if scale_m >= 1000 else f'{int(scale_m)} m'
    parts.append(
        f'  <line x1="{sx0:.1f}" y1="{sy:.1f}" x2="{sx1:.1f}" y2="{sy:.1f}" stroke="{COLOR_STONE}" stroke-width="1.2" opacity="0.72"/>'
        f'  <line x1="{sx0:.1f}" y1="{sy-3.5:.1f}" x2="{sx0:.1f}" y2="{sy+3.5:.1f}" stroke="{COLOR_STONE}" stroke-width="1.2" opacity="0.72"/>'
        f'  <line x1="{sx1:.1f}" y1="{sy-3.5:.1f}" x2="{sx1:.1f}" y2="{sy+3.5:.1f}" stroke="{COLOR_STONE}" stroke-width="1.2" opacity="0.72"/>'
        f'  <text x="{sx0 - 8:.1f}" y="{sy + 4:.1f}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" fill="{COLOR_STONE}" opacity="0.82">{scale_lbl}</text>'
    )

    label_y = max(28.0, peak_y - 30.0)
    parts.append(f'  <line x1="{peak_x:.2f}" y1="{label_y + 9:.2f}" x2="{peak_x:.2f}" y2="{peak_y - 6:.2f}" stroke="{COLOR_GREEN}" stroke-width="1.15" stroke-dasharray="2.5 2.5" opacity="0.82"/>')
    parts.append(f'  <circle cx="{peak_x:.2f}" cy="{peak_y:.2f}" r="6.5" fill="{COLOR_PAPER}" stroke="{COLOR_GREEN}" stroke-width="1.6"/>')
    parts.append(f'  <circle cx="{peak_x:.2f}" cy="{peak_y:.2f}" r="2.4" fill="{COLOR_GREEN}"/>')
    parts.append(f'  <text x="{peak_x:.2f}" y="{label_y:.2f}" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="22" font-weight="600" letter-spacing="0.01em" fill="{COLOR_GREEN}" stroke="{COLOR_PAPER}" stroke-width="5" paint-order="stroke fill">{alt_str}</text>')
    parts.append('</svg>')

    out_path = f'public/topo/{slug}-profile.svg'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(parts))
    print(f'  profile  -> {out_path} ({main_min:.0f}..{main_max:.0f} m, summit sample {main_raw[peak_idx]:.1f} m)')


def build_contours_svg(grid, cfg):
    slug = cfg['slug']
    name = cfg['name']
    center_lat, center_lon = cfg.get('map_center_lat', cfg['lat']), cfg.get('map_center_lon', cfg['lon'])
    summit_lat, summit_lon = cfg['lat'], cfg['lon']
    alt_str = cfg['alt_str']
    span_east_m = cfg.get('span_e', 4200.0)
    span_north_m = cfg.get('span_n', 3000.0)
    step_m = cfg.get('step_m', 25.0)
    major_step_m = cfg.get('major_m', 100.0)
    scale_m = cfg.get('contour_scale_m', 1000)
    landmarks = cfg.get('landmarks', [])
    src_note = 'MDE 2m ICGC' if cfg.get('source', 'icgc') == 'icgc' else 'DEM Terrarium / SRTM'

    W, H = 760, 540
    m_per_deg_lat = 111320.0
    m_per_deg_lon = 111320.0 * math.cos(math.radians(center_lat))

    cols, rows = 92, 66
    raw_grid = []
    min_e, max_e = 1e9, -1e9
    for r in range(rows):
        ny = 0.5 - r / (rows - 1)
        lat = center_lat + (ny * span_north_m) / m_per_deg_lat
        row_vals = []
        for c in range(cols):
            nx = c / (cols - 1) - 0.5
            lon = center_lon + (nx * span_east_m) / m_per_deg_lon
            e = grid.elev_at(lat, lon)
            row_vals.append(e)
            min_e, max_e = min(min_e, e), max(max_e, e)
        raw_grid.append(row_vals)

    elev_grid = smooth_grid_2d(raw_grid, passes=1)

    def ll_to_svg(lat, lon):
        dx = (lon - center_lon) * m_per_deg_lon
        dy = (lat - center_lat) * m_per_deg_lat
        return (dx / span_east_m + 0.5) * W, (0.5 - dy / span_north_m) * H

    def cell_to_svg(cx, cy):
        return (cx / (cols - 1) * W, cy / (rows - 1) * H)

    cid = f'topo-clip-{slug[:8]}'
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" fill="none" role="img" '
        f'aria-label="Fragment de corbes de nivell topogràfiques de {name} ({src_note})">',
        '  <defs>',
        f'    <clipPath id="{cid}"><rect x="18" y="18" width="{W-36}" height="{H-36}"/></clipPath>',
        '  </defs>',
        f'  <rect x="0" y="0" width="{W}" height="{H}" fill="{COLOR_PAPER}"/>',
        f'  <rect x="18" y="18" width="{W-36}" height="{H-36}" fill="{COLOR_MAP_BG}" stroke="{COLOR_GREEN}" stroke-width="0.9" opacity="0.94"/>',
        f'  <g clip-path="url(#{cid})">',
    ]

    for gx in range(1, 5):
        xx = 18 + (W - 36) * (gx / 5.0)
        parts.append(f'    <line x1="{xx:.1f}" y1="18" x2="{xx:.1f}" y2="{H-18}" stroke="{COLOR_STONE_LIGHT}" stroke-width="0.5" opacity="0.35"/>')
    for gy in range(1, 4):
        yy = 18 + (H - 36) * (gy / 4.0)
        parts.append(f'    <line x1="18" y1="{yy:.1f}" x2="{W-18}" y2="{yy:.1f}" stroke="{COLOR_STONE_LIGHT}" stroke-width="0.5" opacity="0.35"/>')

    start_lvl = math.ceil(min_e / step_m) * step_m
    end_lvl = math.floor(max_e / step_m) * step_m
    lvl = start_lvl
    placed_labels = []
    while lvl <= end_lvl + 0.01:
        is_major = abs(round(lvl / major_step_m) * major_step_m - lvl) < 0.01
        segs = marching_squares_segments(elev_grid, lvl)
        polylines = chain_segments(segs)
        stroke = COLOR_GREEN if is_major else COLOR_STONE
        sw = 1.05 if is_major else 0.45
        op = 0.65 if is_major else 0.34
        for line in polylines:
            if len(line) < 4:
                continue
            pts = [cell_to_svg(px, py) for px, py in line]
            spts = pts[::2] if len(pts) >= 12 else pts
            if pts[-1] != spts[-1]:
                spts.append(pts[-1])
            d = 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in spts)
            parts.append(f'    <path d="{d}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')

            if is_major and len(spts) > 16:
                mid = spts[len(spts) // 2]
                if 75 < mid[0] < W - 75 and 65 < mid[1] < H - 75:
                    if not any(math.hypot(mid[0] - lx, mid[1] - ly) < 118 for lx, ly in placed_labels):
                        placed_labels.append(mid)
                        parts.append(
                            f'    <text x="{mid[0]:.1f}" y="{mid[1]+4:.1f}" text-anchor="middle" '
                            f'font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="500" '
                            f'fill="{COLOR_GREEN}" stroke="{COLOR_MAP_BG}" stroke-width="6" stroke-linejoin="round" '
                            f'paint-order="stroke fill">{int(round(lvl))}</text>'
                        )
        lvl += step_m

    for lm in landmarks:
        lx, ly = ll_to_svg(lm['lat'], lm['lon'])
        if 36 < lx < W - 36 and 36 < ly < H - 56:
            parts.append(f'    <circle cx="{lx:.1f}" cy="{ly:.1f}" r="3.6" fill="{COLOR_PAPER}" stroke="{COLOR_EARTH}" stroke-width="1.6"/>')
            tx, ty = lx + lm.get('dx', 9), ly + lm.get('dy', 5)
            anchor = lm.get('anchor', 'start')
            parts.append(
                f'    <text x="{tx:.1f}" y="{ty:.1f}" text-anchor="{anchor}" '
                f'font-family="Georgia, serif" font-style="italic" font-size="15.5" font-weight="500" '
                f'fill="{COLOR_EARTH}" stroke="{COLOR_MAP_BG}" stroke-width="5.5" stroke-linejoin="round" '
                f'paint-order="stroke fill">{lm["label"]}</text>'
            )

    sx, sy = ll_to_svg(summit_lat, summit_lon)
    tri = f'{sx:.1f},{sy-8:.1f} {sx-7.5:.1f},{sy+5.5:.1f} {sx+7.5:.1f},{sy+5.5:.1f}'
    s_anchor = cfg.get('summit_label_anchor', 'start')
    sdx = -14 if s_anchor == 'end' else 14
    parts.append(f'    <polygon points="{tri}" fill="{COLOR_PAPER}" stroke="{COLOR_GREEN}" stroke-width="1.8"/>')
    parts.append(f'    <circle cx="{sx:.1f}" cy="{sy+1:.1f}" r="1.8" fill="{COLOR_GREEN}"/>')
    parts.append(
        f'    <text x="{sx + sdx:.1f}" y="{sy - 2:.1f}" text-anchor="{s_anchor}" font-family="Georgia, serif" font-size="18" font-weight="600" '
        f'fill="{COLOR_GREEN}" stroke="{COLOR_MAP_BG}" stroke-width="6" stroke-linejoin="round" paint-order="stroke fill">{name}</text>'
        f'    <text x="{sx + sdx:.1f}" y="{sy + 15:.1f}" text-anchor="{s_anchor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" '
        f'font-size="13" font-weight="500" fill="{COLOR_STONE}" stroke="{COLOR_MAP_BG}" stroke-width="5.5" stroke-linejoin="round" paint-order="stroke fill">{alt_str}</text>'
    )
    parts.append('  </g>')

    nx0, ny0 = W - 46, 56
    parts.append(
        f'  <line x1="{nx0}" y1="{ny0+18}" x2="{nx0}" y2="{ny0-10}" stroke="{COLOR_GREEN}" stroke-width="1.4"/>'
        f'  <polygon points="{nx0},{ny0-15} {nx0-4.5},{ny0-4} {nx0},{ny0-7}" fill="{COLOR_GREEN}"/>'
        f'  <text x="{nx0}" y="{ny0-21}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" '
        f'font-size="12" font-weight="500" letter-spacing="0.1em" fill="{COLOR_GREEN}" stroke="{COLOR_MAP_BG}" stroke-width="4.5" paint-order="stroke fill">N</text>'
    )

    bar_w = (scale_m / span_east_m) * W
    scale_lbl = f'{int(scale_m / 1000)} km' if scale_m >= 1000 else f'{int(scale_m)} m'
    bx0, by0 = 34, H - 38
    parts.append(
        f'  <rect x="{bx0-8}" y="{by0-16}" width="{bar_w+72:.1f}" height="28" fill="{COLOR_PAPER}" stroke="{COLOR_STONE_LIGHT}" stroke-width="0.6" opacity="0.95"/>'
        f'  <line x1="{bx0}" y1="{by0}" x2="{bx0+bar_w:.1f}" y2="{by0}" stroke="{COLOR_GREEN}" stroke-width="1.6"/>'
        f'  <line x1="{bx0}" y1="{by0-4.5}" x2="{bx0}" y2="{by0+4.5}" stroke="{COLOR_GREEN}" stroke-width="1.6"/>'
        f'  <line x1="{bx0+bar_w:.1f}" y1="{by0-4.5}" x2="{bx0+bar_w:.1f}" y2="{by0+4.5}" stroke="{COLOR_GREEN}" stroke-width="1.6"/>'
        f'  <text x="{bx0+bar_w+8:.1f}" y="{by0+4}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" fill="{COLOR_GREEN}">{scale_lbl}</text>'
    )

    parts.append(
        f'  <rect x="{W-348}" y="{H-52}" width="320" height="24" fill="{COLOR_PAPER}" stroke="{COLOR_STONE_LIGHT}" stroke-width="0.6" opacity="0.95"/>'
        f'  <text x="{W-36}" y="{H-36}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" '
        f'font-size="10.8" letter-spacing="0.04em" fill="{COLOR_STONE}">Equidistància {int(step_m)} m · {src_note} · ETRS89</text>'
    )
    parts.append('</svg>')

    out_path = f'public/topo/{slug}-contours.svg'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(parts))
    print(f'  contours -> {out_path} ({min_e:.0f}..{max_e:.0f} m, labels={len(placed_labels)})')


PEAKS = [
    {
        'slug': 'serrat-llobater', 'name': 'Serrat Llobater', 'source': 'icgc', 'zoom': 13,
        'lat': 41.95726772, 'lon': 1.98687383, 'alt_str': '695,8 m',
        'profile_half_w': 1750.0, 'bearing': 110.0, 'left_label': 'ONO', 'right_label': 'ESE · Riera de Relat', 'profile_scale_m': 1000,
        'map_center_lat': 41.9565, 'map_center_lon': 1.9945, 'span_e': 2900.0, 'span_n': 2050.0, 'step_m': 10.0, 'major_m': 50.0, 'contour_scale_m': 500,
        'landmarks': [
            {'lat': 41.95597036, 'lon': 1.99948770, 'label': 'Balma de les Pastorelles', 'dx': -8, 'dy': 18, 'anchor': 'middle'},
            {'lat': 41.95952140, 'lon': 2.00007001, 'label': 'Riera de Relat', 'dx': 8, 'dy': -6, 'anchor': 'start'},
            {'lat': 41.96130089, 'lon': 2.00608543, 'label': 'Vilaclara', 'dx': 7, 'dy': 4, 'anchor': 'start'},
            {'lat': 41.96518083, 'lon': 1.98205691, 'label': 'el Solerot', 'dx': 7, 'dy': 4, 'anchor': 'start'},
        ],
    },
    {
        'slug': 'pica-destats', 'name': "Pica d'Estats", 'source': 'icgc', 'zoom': 12,
        'lat': 42.666949, 'lon': 1.397893, 'alt_str': '3.143 m',
        'profile_half_w': 2800.0, 'bearing': 95.0, 'left_label': 'O · Vallferrera', 'right_label': 'E · Arieja', 'profile_scale_m': 1000,
        'map_center_lat': 42.661, 'map_center_lon': 1.394, 'span_e': 4600.0, 'span_n': 3250.0, 'step_m': 50.0, 'major_m': 200.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'start',
        'landmarks': [
            {'lat': 42.66885, 'lon': 1.39182, 'label': 'Port de Sotllo', 'dx': -10, 'dy': -8, 'anchor': 'end'},
            {'lat': 42.65715, 'lon': 1.38973, 'label': "Estany d'Estats", 'dx': -10, 'dy': 5, 'anchor': 'end'},
            {'lat': 42.65098, 'lon': 1.38327, 'label': 'Estany de Sotllo', 'dx': 10, 'dy': 5, 'anchor': 'start'},
        ],
    },
    {
        'slug': 'vulturo', 'name': 'Vulturó', 'source': 'icgc', 'zoom': 12,
        'lat': 42.285805, 'lon': 1.636421, 'alt_str': '2.649 m',
        'profile_half_w': 3200.0, 'bearing': 100.0, 'left_label': 'O · Serra del Cadí', 'right_label': 'E · Costa Cabirolera', 'profile_scale_m': 1000,
        'map_center_lat': 42.283, 'map_center_lon': 1.644, 'span_e': 6200.0, 'span_n': 4400.0, 'step_m': 50.0, 'major_m': 200.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'end',
        'landmarks': [
            {'lat': 42.28951, 'lon': 1.63062, 'label': 'Canal Baridana', 'dx': -10, 'dy': -8, 'anchor': 'end'},
            {'lat': 42.28150, 'lon': 1.67042, 'label': 'Costa Cabirolera', 'dx': -8, 'dy': -10, 'anchor': 'end'},
            {'lat': 42.27093, 'lon': 1.59753, 'label': 'Coll de Jovell', 'dx': 8, 'dy': 16, 'anchor': 'start'},
        ],
    },
    {
        'slug': 'tosa-dalp', 'name': "Tosa d'Alp", 'source': 'icgc', 'zoom': 12,
        'lat': 42.320589, 'lon': 1.892665, 'alt_str': '2.536 m',
        'profile_half_w': 3000.0, 'bearing': 112.0, 'left_label': 'ONO · Cerdanya', 'right_label': 'ESE · Coll de Pal', 'profile_scale_m': 1000,
        'map_center_lat': 42.318, 'map_center_lon': 1.908, 'span_e': 5200.0, 'span_n': 3700.0, 'step_m': 25.0, 'major_m': 100.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'start',
        'landmarks': [
            {'lat': 42.32212, 'lon': 1.91704, 'label': 'Comabella', 'dx': 8, 'dy': -6, 'anchor': 'start'},
            {'lat': 42.30384, 'lon': 1.92254, 'label': 'Coll de Pal', 'dx': -8, 'dy': -8, 'anchor': 'end'},
            {'lat': 42.32645, 'lon': 1.91407, 'label': 'Set Fonts', 'dx': -8, 'dy': -8, 'anchor': 'end'},
        ],
    },
    {
        'slug': 'penyes-altes-del-moixero', 'name': 'Penyes Altes del Moixeró', 'source': 'icgc', 'zoom': 12,
        'lat': 42.306293, 'lon': 1.842473, 'alt_str': '2.276 m',
        'profile_half_w': 2600.0, 'bearing': 92.0, 'left_label': 'O · Moixeró', 'right_label': 'E · Coll de Jou', 'profile_scale_m': 1000,
        'map_center_lat': 42.305, 'map_center_lon': 1.852, 'span_e': 4600.0, 'span_n': 3250.0, 'step_m': 25.0, 'major_m': 100.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'end',
        'landmarks': [
            {'lat': 42.31264, 'lon': 1.86897, 'label': 'Coll de Jou', 'dx': -8, 'dy': -8, 'anchor': 'end'},
            {'lat': 42.30288, 'lon': 1.84402, 'label': 'Canal de la Serp', 'dx': 10, 'dy': 14, 'anchor': 'start'},
            {'lat': 42.29832, 'lon': 1.87141, 'label': 'Roca-sança', 'dx': -8, 'dy': 16, 'anchor': 'end'},
        ],
    },
    {
        'slug': 'canigo', 'name': 'Canigó', 'source': 'terrarium', 'zoom': 12,
        'lat': 42.518902, 'lon': 2.456560, 'alt_str': '2.784 m',
        'profile_half_w': 3200.0, 'bearing': 90.0, 'left_label': 'O · Conflent', 'right_label': 'E · Vallespir', 'profile_scale_m': 1000,
        'map_center_lat': 42.522, 'map_center_lon': 2.462, 'span_e': 5200.0, 'span_n': 3700.0, 'step_m': 50.0, 'major_m': 200.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'end',
        'landmarks': [
            {'lat': 42.53432, 'lon': 2.46503, 'label': 'Refugi de Cortalets', 'dx': -8, 'dy': -8, 'anchor': 'end'},
        ],
    },
    {
        'slug': 'carlit', 'name': 'Carlit', 'source': 'terrarium', 'zoom': 12,
        'lat': 42.570747, 'lon': 1.931499, 'alt_str': '2.921 m',
        'profile_half_w': 3000.0, 'bearing': 105.0, 'left_label': 'ONO · Cerdanya', 'right_label': 'ESE · Estanys', 'profile_scale_m': 1000,
        'map_center_lat': 42.569, 'map_center_lon': 1.950, 'span_e': 6200.0, 'span_n': 4400.0, 'step_m': 50.0, 'major_m': 200.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'start',
        'landmarks': [
            {'lat': 42.566281, 'lon': 1.948011, 'label': 'Tossal Colomer', 'dx': 8, 'dy': 16, 'anchor': 'start'},
            {'lat': 42.57435, 'lon': 1.95333, 'label': 'Estany Sobirà', 'dx': 8, 'dy': -8, 'anchor': 'start'},
        ],
    },
    {
        'slug': 'pedro-dels-quatre-batlles-port-del-comte', 'name': 'Pedró dels Quatre Batlles', 'source': 'icgc', 'zoom': 12,
        'lat': 42.184753, 'lon': 1.520869, 'alt_str': '2.386 m',
        'profile_half_w': 3000.0, 'bearing': 115.0, 'left_label': 'ONO · Alt Urgell', 'right_label': 'ESE · Port del Comte', 'profile_scale_m': 1000,
        'map_center_lat': 42.181, 'map_center_lon': 1.535, 'span_e': 5000.0, 'span_n': 3550.0, 'step_m': 25.0, 'major_m': 100.0, 'contour_scale_m': 1000,
        'summit_label_anchor': 'start',
        'landmarks': [
            {'lat': 42.17307, 'lon': 1.53805, 'label': 'Prats de Bacies', 'dx': 8, 'dy': 16, 'anchor': 'start'},
            {'lat': 42.18861, 'lon': 1.54837, 'label': 'Estivella', 'dx': -8, 'dy': -8, 'anchor': 'end'},
        ],
    },
]

if __name__ == '__main__':
    os.makedirs('public/topo', exist_ok=True)
    grids = {}
    for cfg in PEAKS:
        print(f'\n=== {cfg["name"]} ({cfg["source"]}) ===')
        gk = (cfg['source'], cfg['zoom'])
        if gk not in grids:
            grids[gk] = DEMGrid(source=cfg['source'], zoom=cfg['zoom'])
        g = grids[gk]
        build_profile_svg(g, cfg)
        build_contours_svg(g, cfg)
    print('\nAll topographic SVGs generated successfully!')
