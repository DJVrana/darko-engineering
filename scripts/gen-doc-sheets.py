#!/usr/bin/env python3
"""Generates the illustrative documentation sheets for the gallery (public/docs/<lang>/<sheet>.svg).

Generic examples only: no real project, no real part numbers. Every sheet is marked as an example
in its title block. Run: python3 scripts/gen-doc-sheets.py
"""
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'docs')
W, H = 1188, 840
INK, GRID, GOLD, PAPER = '#1B2333', '#C9CFD8', '#C98A1B', '#FBFAF7'

T = {
 'hr': dict(
   example='PRIMJER', project='Primjer projekta: razvodni ormar', drawn='Izradio', sheet='List', of='od',
   t_schema='Strujni krug: napajanje i motorski odvodi', t_bom='Popis materijala', t_cable='Popis kabela',
   t_term='Plan stezaljki -X1', t_layout='Raspored opreme: montažna ploča i vrata', t_labels='Oznake opreme, vodiča i kabela',
   bom_h=['Poz.', 'Oznaka', 'Opis', 'Tip / podaci', 'Kol.'],
   bom=[('Ormar, samostojeći', '800 × 2000 × 600 mm', 1), ('Montažna ploča', 'pocinčana', 1), ('Glavna sklopka', '3P 160 A', 1),
        ('Automatski prekidač', 'C16, 1P', 6), ('Zaštitni prekidač motora', '3P, 6,3–10 A', 4), ('Sklopnik', 'AC-3 5,5 kW, 24 V DC', 4),
        ('Napajanje', '230 V AC / 24 V DC, 5 A', 1), ('PLC, procesorska jedinica', '24 V DC', 1), ('Digitalni ulazni modul', '16 DI, 24 V DC', 2),
        ('Digitalni izlazni modul', '16 DO, 24 V DC', 1), ('Signalna lampa', 'zelena, 24 V DC', 4), ('Tipkalo', 'crno, 1 NO', 4),
        ('Redne stezaljke', '2,5 mm², sive', 48), ('Kabelski kanal', '60 × 80 mm', 8), ('Ventilator s filtrom', '230 V AC', 1)],
   cab_h=['Kabel', 'Tip', 'Od', 'Do', 'Duljina'],
   term_h=['Odredište u ormaru', 'Stez.', 'Mosti.', 'Odredište vani', 'Kabel'],
   lay_plate='Montažna ploča', lay_door='Vrata', lay_duct='kabelski kanal', lay_rail='DIN-šina',
   lab_dev='Oznake opreme', lab_wire='Oznake vodiča', lab_cab='Oznake kabela', ctrl='Upravljanje 24 V DC'),
 'de': dict(
   example='BEISPIEL', project='Beispielprojekt: Verteilerschrank', drawn='Bearbeitet', sheet='Blatt', of='von',
   t_schema='Stromlaufplan: Einspeisung und Motorabgänge', t_bom='Stückliste', t_cable='Kabelplan',
   t_term='Klemmenplan -X1', t_layout='Schaltschrankaufbau: Montageplatte und Tür', t_labels='Beschriftung von Geräten, Adern und Kabeln',
   bom_h=['Pos.', 'BMK', 'Bezeichnung', 'Typ / Daten', 'Anz.'],
   bom=[('Standschrank', '800 × 2000 × 600 mm', 1), ('Montageplatte', 'verzinkt', 1), ('Hauptschalter', '3P 160 A', 1),
        ('Leitungsschutzschalter', 'C16, 1P', 6), ('Motorschutzschalter', '3P, 6,3–10 A', 4), ('Schütz', 'AC-3 5,5 kW, 24 V DC', 4),
        ('Netzteil', '230 V AC / 24 V DC, 5 A', 1), ('SPS-CPU', '24 V DC', 1), ('Digitaleingabe', '16 DI, 24 V DC', 2),
        ('Digitalausgabe', '16 DO, 24 V DC', 1), ('Leuchtmelder', 'grün, 24 V DC', 4), ('Drucktaster', 'schwarz, 1 S', 4),
        ('Reihenklemmen', '2,5 mm², grau', 48), ('Verdrahtungskanal', '60 × 80 mm', 8), ('Filterlüfter', '230 V AC', 1)],
   cab_h=['Kabel', 'Typ', 'Von', 'Nach', 'Länge'],
   term_h=['Ziel intern', 'Klemme', 'Brücke', 'Ziel extern', 'Kabel'],
   lay_plate='Montageplatte', lay_door='Tür', lay_duct='Verdrahtungskanal', lay_rail='Hutschiene',
   lab_dev='Gerätebeschriftung', lab_wire='Aderkennzeichnung', lab_cab='Kabelbeschriftung', ctrl='Steuerung 24 V DC'),
 'en': dict(
   example='EXAMPLE', project='Example project: distribution cabinet', drawn='Drawn', sheet='Sheet', of='of',
   t_schema='Schematic: supply and motor feeders', t_bom='Bill of materials', t_cable='Cable list',
   t_term='Terminal diagram -X1', t_layout='Cabinet layout: mounting plate and door', t_labels='Equipment, wire and cable labels',
   bom_h=['Item', 'Tag', 'Description', 'Type / data', 'Qty'],
   bom=[('Floor-standing enclosure', '800 × 2000 × 600 mm', 1), ('Mounting plate', 'galvanised', 1), ('Main switch', '3P 160 A', 1),
        ('Circuit breaker', 'C16, 1P', 6), ('Motor protection breaker', '3P, 6.3–10 A', 4), ('Contactor', 'AC-3 5.5 kW, 24 V DC', 4),
        ('Power supply', '230 V AC / 24 V DC, 5 A', 1), ('PLC CPU', '24 V DC', 1), ('Digital input module', '16 DI, 24 V DC', 2),
        ('Digital output module', '16 DO, 24 V DC', 1), ('Indicator light', 'green, 24 V DC', 4), ('Push button', 'black, 1 NO', 4),
        ('Terminal blocks', '2.5 mm², grey', 48), ('Wiring duct', '60 × 80 mm', 8), ('Filter fan', '230 V AC', 1)],
   cab_h=['Cable', 'Type', 'From', 'To', 'Length'],
   term_h=['Internal destination', 'Term.', 'Jumper', 'External destination', 'Cable'],
   lay_plate='Mounting plate', lay_door='Door', lay_duct='wiring duct', lay_rail='DIN rail',
   lab_dev='Equipment labels', lab_wire='Wire markers', lab_cab='Cable tags', ctrl='Control 24 V DC'),
}
TAGS = ['=GRO+EA1', '+EA1', '-Q0', '-1F1', '-1Q1', '-1K1', '-1T1', '-1A1', '-1A2', '-1A3', '-1H1', '-1S1', '-X1', '+EA1', '-E1']


def esc(s):
    return str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def txt(x, y, s, size=13, anchor='start', weight=400, fill=INK, mono=True):
    fam = "'IBM Plex Mono',monospace" if mono else "'IBM Plex Sans',sans-serif"
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{esc(s)}</text>'


def frame(L, title, no, total):
    o = [f'<rect width="{W}" height="{H}" fill="{PAPER}"/>',
         f'<rect x="14" y="14" width="{W-28}" height="{H-28}" fill="none" stroke="{INK}" stroke-width="2"/>']
    cols = 10
    cw = (W - 28) / cols
    for i in range(cols):
        x = 14 + i * cw
        o.append(f'<line x1="{x:.1f}" y1="14" x2="{x:.1f}" y2="30" stroke="{INK}" stroke-width="1"/>')
        o.append(txt(x + cw / 2, 26, i, 11, 'middle'))
    o.append(f'<line x1="14" y1="30" x2="{W-14}" y2="30" stroke="{INK}"/>')
    # title block
    y0 = H - 92
    o.append(f'<line x1="14" y1="{y0}" x2="{W-14}" y2="{y0}" stroke="{INK}" stroke-width="1.5"/>')
    xs = [14, 250, 640, 880, 1040, W - 14]
    for x in xs[1:-1]:
        o.append(f'<line x1="{x}" y1="{y0}" x2="{x}" y2="{H-14}" stroke="{INK}"/>')
    o.append(txt(34, y0 + 40, 'DARKO', 22, weight=700, mono=False))
    o.append(txt(34, y0 + 62, 'ENGINEERING', 13, weight=600, fill=GOLD, mono=False))
    o.append(txt(266, y0 + 26, L['project'], 12))
    o.append(txt(266, y0 + 56, title, 17, weight=600, mono=False))
    o.append(txt(656, y0 + 26, '=GRO +EA1', 13))
    o.append(txt(656, y0 + 50, 'EPLAN Electric P8', 12))
    o.append(txt(656, y0 + 72, f"{L['drawn']}: D.", 11))
    o.append(f'<rect x="896" y="{y0+18}" width="128" height="40" fill="none" stroke="{GOLD}" stroke-width="2"/>')
    o.append(txt(960, y0 + 44, L['example'], 15, 'middle', 700, GOLD))
    o.append(txt(1056, y0 + 32, L['sheet'], 11))
    o.append(txt(1056, y0 + 62, f"{no} {L['of']} {total}", 18, weight=600))
    return o


def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">' + ''.join(body) + '</svg>'


def line(x1, y1, x2, y2, w=1.5, c=INK, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"{d}/>'


def dot(x, y, r=3.2):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}"/>'


def sheet_schema(L):
    o = frame(L, L['t_schema'], 3, 24)
    names = ['L1', 'L2', 'L3', 'N', 'PE']
    ys = [70, 86, 102, 118, 134]
    for n, y in zip(names, ys):
        o.append(line(70, y, 1120, y, 1.6 if n != 'PE' else 1.2, INK, '8 4' if n == 'PE' else None))
        o.append(txt(36, y + 4, n, 12))
    for i, x0 in enumerate([180, 380, 580, 780]):
        xs = [x0, x0 + 22, x0 + 44]
        for k, x in enumerate(xs):
            o.append(dot(x, ys[k]))
            o.append(line(x, ys[k], x, 200))
        # motor protection breaker -1Q(i)
        o.append(f'<rect x="{x0-14}" y="200" width="72" height="70" fill="none" stroke="{INK}" stroke-width="1.2" stroke-dasharray="4 3"/>')
        for x in xs:
            o.append(line(x, 200, x, 214))
            o.append(line(x, 214, x + 10, 236))
            o.append(line(x, 246, x, 270))
            o.append(f'<rect x="{x-4}" y="250" width="8" height="12" fill="none" stroke="{INK}" stroke-width="1.2"/>')
        o.append(txt(x0 + 66, 222, f'-{i+1}Q1', 13, weight=600))
        o.append(txt(x0 + 66, 240, '6,3–10 A', 11, fill='#5A6577'))
        for x in xs:
            o.append(line(x, 270, x, 320))
        # contactor
        for x in xs:
            o.append(line(x, 320, x, 334))
            o.append(line(x, 334, x + 10, 354))
            o.append(line(x, 362, x, 410))
        o.append(line(x0 - 6, 344, x0 + 54, 344, 1, INK, '3 3'))
        o.append(txt(x0 + 66, 346, f'-{i+1}K1', 13, weight=600))
        o.append(txt(x0 + 66, 364, f'/{i+5}.{i+2}', 11, fill=GOLD))
        # terminals
        for k, x in enumerate(xs):
            o.append(f'<circle cx="{x}" cy="428" r="6" fill="{PAPER}" stroke="{INK}" stroke-width="1.4"/>')
            o.append(txt(x, 452, 3 * i + k + 1, 10, 'middle'))
            o.append(line(x, 434, x, 500))
        o.append(txt(x0 - 30, 432, '-X1', 12, weight=600))
        # motor
        cx = x0 + 22
        for x in xs:
            o.append(line(x, 500, cx + (x - cx) * 0.4, 540))
        o.append(f'<circle cx="{cx}" cy="575" r="38" fill="{PAPER}" stroke="{INK}" stroke-width="1.8"/>')
        o.append(txt(cx, 572, 'M', 20, 'middle', 600, mono=False))
        o.append(txt(cx, 592, '3~', 13, 'middle'))
        o.append(txt(cx, 636, f'-{i+1}M1', 13, 'middle', 600))
        o.append(txt(cx, 654, '4 kW', 11, 'middle', fill='#5A6577'))
    # control part
    o.append(f'<rect x="960" y="170" width="190" height="490" fill="none" stroke="{GRID}" stroke-width="1"/>')
    o.append(txt(972, 192, L['ctrl'], 11, fill='#5A6577'))
    o.append(line(1000, 210, 1000, 620)); o.append(line(1110, 210, 1110, 620))
    o.append(txt(992, 206, '+24V', 10, 'end')); o.append(txt(1118, 206, '0V', 10))
    for j, y in enumerate([260, 380, 500]):
        o.append(line(1000, y, 1030, y)); o.append(line(1030, y, 1046, y - 12)); o.append(line(1050, y, 1066, y))
        o.append(f'<rect x="1066" y="{y-12}" width="26" height="24" fill="none" stroke="{INK}" stroke-width="1.4"/>')
        o.append(line(1092, y, 1110, y))
        o.append(txt(1034, y + 24, f'-{j+1}S1', 10)); o.append(txt(1079, y - 18, f'-{j+1}K1', 10, 'middle'))
        o.append(dot(1000, y)); o.append(dot(1110, y))
    return svg(o)


def table(o, x, y, widths, head, rows, rh=34):
    tw = sum(widths)
    o.append(f'<rect x="{x}" y="{y}" width="{tw}" height="{rh}" fill="#ECEEF2" stroke="{INK}" stroke-width="1.2"/>')
    cx = x
    for wdt, h in zip(widths, head):
        o.append(txt(cx + 10, y + 22, h, 12, weight=600))
        cx += wdt
    for r, row in enumerate(rows):
        yy = y + rh * (r + 1)
        o.append(f'<rect x="{x}" y="{yy}" width="{tw}" height="{rh}" fill="{"#FFFFFF" if r % 2 else PAPER}" stroke="{GRID}" stroke-width="1"/>')
        cx = x
        for c, (wdt, val) in enumerate(zip(widths, row)):
            o.append(txt(cx + 10, yy + 22, val, 12, fill=GOLD if c == 1 else INK))
            cx += wdt
    cx = x
    for wdt in widths[:-1]:
        cx += wdt
        o.append(line(cx, y, cx, y + rh * (len(rows) + 1), 1, GRID))


def sheet_bom(L):
    o = frame(L, L['t_bom'], 21, 24)
    rows = [(str(i + 1), TAGS[i], d, ty, str(q)) for i, (d, ty, q) in enumerate(L['bom'])]
    o.append(txt(40, 62, L['t_bom'], 18, weight=600, mono=False))
    table(o, 40, 78, [70, 170, 380, 380, 108], L['bom_h'], rows[:15], 40)
    return svg(o)


def sheet_cable(L):
    o = frame(L, L['t_cable'], 22, 24)
    rows = [
        ('-W0', 'NYY-J 5×50', '=TS-X0', '=GRO-Q0', '42 m'), ('-W1', 'NYY-J 5×16', '=GRO-X1', '=RO1-X0', '35 m'),
        ('-W11', 'H05VV5-F 4G2,5', '=GRO-X1:1', '-1M1', '18 m'), ('-W12', 'H05VV5-F 4G2,5', '=GRO-X1:4', '-2M1', '22 m'),
        ('-W13', 'H05VV5-F 4G2,5', '=GRO-X1:7', '-3M1', '16 m'), ('-W14', 'H05VV5-F 4G2,5', '=GRO-X1:10', '-4M1', '27 m'),
        ('-W21', 'LiYCY 4×0,75', '=GRO-X2:1', '-B1', '30 m'), ('-W22', 'LiYCY 4×0,75', '=GRO-X2:5', '-B2', '24 m'),
        ('-W31', 'J-Y(St)Y 2×2×0,8', '=GRO-X3:1', '=BMS-A1', '55 m'), ('-W32', 'KNX J-Y(St)Y 2×2×0,8', '=GRO-X3:5', '=UV2-X3', '48 m'),
        ('-W41', 'NYM-J 3×1,5', '=GRO-X4:1', '-E1', '6 m'), ('-W42', 'NYM-J 3×1,5', '=GRO-X4:4', '-E2', '9 m'),
        ('-W51', 'H07V-K 1×16', '=GRO-PE', '=PA-X1', '12 m'), ('-W52', 'H07V-K 1×6', '=GRO-PE', '=RO1-PE', '8 m'),
    ]
    rows = [r[:1] + r[1:] for r in rows]
    o.append(txt(40, 62, L['t_cable'], 18, weight=600, mono=False))
    table(o, 40, 78, [150, 330, 230, 230, 168], L['cab_h'], rows, 43)
    return svg(o)


def sheet_term(L):
    o = frame(L, L['t_term'], 18, 24)
    o.append(txt(40, 62, L['t_term'], 18, weight=600, mono=False))
    hx = [40, 360, 470, 590, 910]
    labels = L['term_h']
    o.append(f'<rect x="40" y="78" width="1108" height="34" fill="#ECEEF2" stroke="{INK}" stroke-width="1.2"/>')
    for x, h in zip(hx, labels):
        o.append(txt(x + 10, 100, h, 12, weight=600))
    internal = ['-1Q1:2', '-1Q1:4', '-1Q1:6', '-2Q1:2', '-2Q1:4', '-2Q1:6', '-1T1:+', '-1T1:+', '-1T1:-', '-1T1:-', '-1A2:I0.0', '-1A2:I0.1', '-1A3:Q0.0', '-1A3:Q0.1']
    external = ['-1M1:U', '-1M1:V', '-1M1:W', '-2M1:U', '-2M1:V', '-2M1:W', '-B1:1', '-B2:1', '-B1:3', '-B2:3', '-S11:13', '-S12:13', '-H11:X1', '-H12:X1']
    cables = ['-W11', '-W11', '-W11', '-W12', '-W12', '-W12', '-W21', '-W22', '-W21', '-W22', '-W31', '-W31', '-W32', '-W32']
    rh = 41
    for i in range(14):
        y = 112 + i * rh
        o.append(f'<rect x="40" y="{y}" width="1108" height="{rh}" fill="{"#FFFFFF" if i % 2 else PAPER}" stroke="{GRID}"/>')
        o.append(txt(50, y + 26, internal[i], 12))
        o.append(line(200, y + 21, 380, y + 21, 1.2))
        o.append(f'<rect x="380" y="{y+6}" width="60" height="{rh-12}" fill="#E4E7EC" stroke="{INK}" stroke-width="1.2"/>')
        o.append(txt(410, y + 26, i + 1, 13, 'middle', 600))
        o.append(line(440, y + 21, 760, y + 21, 1.2))
        o.append(txt(600, y + 26, external[i], 12))
        o.append(txt(920, y + 26, cables[i], 12, fill=GOLD))
    for a, b in [(6, 7), (8, 9)]:
        y1, y2 = 112 + a * rh + 21, 112 + b * rh + 21
        o.append(line(520, y1, 520, y2, 2.4, GOLD)); o.append(dot(520, y1, 4)); o.append(dot(520, y2, 4))
    return svg(o)


def sheet_layout(L):
    o = frame(L, L['t_layout'], 12, 24)
    # mounting plate
    x0, y0, pw, ph = 70, 60, 640, 640
    o.append(txt(x0, 52, L['lay_plate'], 14, weight=600, mono=False))
    o.append(f'<rect x="{x0}" y="{y0}" width="{pw}" height="{ph}" fill="#F1F2F4" stroke="{INK}" stroke-width="2"/>')
    def duct(x, y, w, h):
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#DADDE3" stroke="{INK}" stroke-width="1"/>')
        step = 14
        if w > h:
            for k in range(int(x) + 6, int(x + w) - 4, step):
                o.append(line(k, y + 3, k, y + h - 3, 0.8, '#9AA2AF'))
        else:
            for k in range(int(y) + 6, int(y + h) - 4, step):
                o.append(line(x + 3, k, x + w - 3, k, 0.8, '#9AA2AF'))
    rows_y = [96, 250, 404, 558]
    for ry in rows_y:
        duct(x0 + 20, ry - 34, pw - 40, 22)
    duct(x0 + 20, y0 + ph - 50, pw - 40, 22)
    duct(x0 + 20, y0 + 20, 22, ph - 48); duct(x0 + pw - 42, y0 + 20, 22, ph - 48)
    modules = [
        [('-Q0', 120, 110), ('-1F1', 22, 80), ('-1F2', 22, 80), ('-1F3', 22, 80), ('-2F1', 22, 80), ('-2F2', 22, 80), ('-1T1', 90, 90)],
        [('-1Q1', 45, 90), ('-2Q1', 45, 90), ('-3Q1', 45, 90), ('-4Q1', 45, 90), ('-1K1', 45, 80), ('-2K1', 45, 80), ('-3K1', 45, 80), ('-4K1', 45, 80)],
        [('-1A1', 120, 100), ('-1A2', 60, 100), ('-1A3', 60, 100), ('-1A4', 60, 100), ('-1K10', 20, 70), ('-1K11', 20, 70), ('-1K12', 20, 70)],
    ]
    for r, mods in enumerate(modules):
        ry = rows_y[r]
        o.append(line(x0 + 50, ry + 40, x0 + pw - 50, ry + 40, 3, '#8A93A1'))
        cx = x0 + 62
        for tag, w, h in mods:
            o.append(f'<rect x="{cx}" y="{ry+40-h/2}" width="{w}" height="{h}" rx="3" fill="#FFFFFF" stroke="{INK}" stroke-width="1.3"/>')
            o.append(txt(cx + w / 2, ry + 40 - h / 2 - 6, tag, 10, 'middle', 600, GOLD))
            cx += w + 8
    # terminal row
    ry = rows_y[3]
    o.append(line(x0 + 50, ry + 40, x0 + pw - 50, ry + 40, 3, '#8A93A1'))
    for k in range(48):
        x = x0 + 64 + k * 10.6
        o.append(f'<rect x="{x:.1f}" y="{ry+16}" width="8" height="48" fill="#E4E7EC" stroke="{INK}" stroke-width=".8"/>')
    o.append(txt(x0 + 64, ry + 10, '-X1', 10, weight=600, fill=GOLD))
    o.append(txt(x0 + 54, rows_y[0] + 96, L['lay_rail'], 10, fill='#5A6577'))
    # dimension
    o.append(line(x0, y0 + ph + 20, x0 + pw, y0 + ph + 20, 1)); o.append(txt(x0 + pw / 2, y0 + ph + 16, '750', 11, 'middle'))
    o.append(line(x0 - 24, y0, x0 - 24, y0 + ph, 1)); o.append(txt(x0 - 30, y0 + ph / 2, '1850', 11, 'end'))
    # door
    dx, dy, dw, dh = 800, 60, 320, 640
    o.append(txt(dx, 52, L['lay_door'], 14, weight=600, mono=False))
    o.append(f'<rect x="{dx}" y="{dy}" width="{dw}" height="{dh}" rx="4" fill="#F1F2F4" stroke="{INK}" stroke-width="2"/>')
    o.append(f'<rect x="{dx+dw-26}" y="{dy+dh/2-50}" width="10" height="100" rx="4" fill="#C3C8D0" stroke="{INK}"/>')
    o.append(f'<rect x="{dx+60}" y="{dy+60}" width="200" height="120" fill="#FFFFFF" stroke="{INK}" stroke-width="1.3"/>')
    o.append(txt(dx + 160, dy + 126, 'HMI', 16, 'middle', 600))
    o.append(txt(dx + 160, dy + 52, '-1P1', 10, 'middle', 600, GOLD))
    for k in range(4):
        y = dy + 250 + k * 64
        o.append(f'<circle cx="{dx+110}" cy="{y}" r="18" fill="#FFFFFF" stroke="{INK}" stroke-width="1.4"/>')
        o.append(f'<circle cx="{dx+110}" cy="{y}" r="9" fill="{GOLD if k == 0 else "#BFC5CE"}"/>')
        o.append(txt(dx + 110, y - 24, f'-{k+1}H1', 10, 'middle', 600, GOLD))
        o.append(f'<circle cx="{dx+210}" cy="{y}" r="18" fill="#FFFFFF" stroke="{INK}" stroke-width="1.4"/>')
        o.append(f'<circle cx="{dx+210}" cy="{y}" r="11" fill="#3B4556"/>')
        o.append(txt(dx + 210, y - 24, f'-{k+1}S1', 10, 'middle', 600, GOLD))
    o.append(f'<rect x="{dx+70}" y="{dy+dh-120}" width="180" height="70" fill="#E4E7EC" stroke="{INK}" stroke-width="1.2"/>')
    for k in range(5):
        o.append(line(dx + 80, dy + dh - 108 + k * 12, dx + 240, dy + dh - 108 + k * 12, 1, '#8A93A1'))
    o.append(txt(dx + 160, dy + dh - 128, '-E1', 10, 'middle', 600, GOLD))
    return svg(o)


def sheet_labels(L):
    o = frame(L, L['t_labels'], 23, 24)
    def lab(x, y, w, h, s, size=13):
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="#FFFFFF" stroke="{INK}" stroke-width="1.2"/>')
        o.append(txt(x + w / 2, y + h / 2 + size * 0.35, s, size, 'middle', 600))
    o.append(txt(40, 70, L['lab_dev'], 16, weight=600, mono=False))
    devs = ['=GRO+EA1-Q0', '-1F1', '-1F2', '-1F3', '-1T1', '-1Q1', '-2Q1', '-3Q1', '-4Q1', '-1K1', '-2K1', '-3K1', '-4K1', '-1A1', '-1A2', '-1A3', '-1H1', '-2H1', '-1S1', '-2S1']
    for i, d in enumerate(devs):
        w = 210 if i == 0 else 100
        x = 40 + (0 if i == 0 else 230 + ((i - 1) % 8) * 112)
        y = 86 + (0 if i == 0 else ((i - 1) // 8) * 52)
        lab(x, y, w, 40, d)
    o.append(txt(40, 290, L['lab_wire'], 16, weight=600, mono=False))
    wires = ['L1', 'L2', 'L3', 'N', 'PE', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '+24V', '0V', '13', '14', '15', '16', '17']
    for i, wv in enumerate(wires):
        x = 40 + (i % 12) * 92
        y = 306 + (i // 12) * 70
        o.append(f'<rect x="{x}" y="{y}" width="76" height="54" rx="8" fill="#FFFFFF" stroke="{INK}" stroke-width="1.2"/>')
        o.append(line(x + 10, y + 27, x + 66, y + 27, 6, '#E4E7EC'))
        o.append(txt(x + 38, y + 32, wv, 14, 'middle', 600))
    o.append(txt(40, 486, L['lab_cab'], 16, weight=600, mono=False))
    cabs = [('-W0', 'NYY-J 5×50'), ('-W1', 'NYY-J 5×16'), ('-W11', 'H05VV5-F 4G2,5'), ('-W12', 'H05VV5-F 4G2,5'), ('-W21', 'LiYCY 4×0,75'), ('-W31', 'J-Y(St)Y 2×2×0,8')]
    for i, (c, ty) in enumerate(cabs):
        x = 40 + (i % 3) * 370
        y = 502 + (i // 3) * 98
        o.append(f'<rect x="{x}" y="{y}" width="340" height="78" rx="6" fill="#FFFFFF" stroke="{INK}" stroke-width="1.3"/>')
        o.append(f'<rect x="{x}" y="{y}" width="14" height="78" rx="3" fill="{GOLD}"/>')
        o.append(txt(x + 34, y + 34, c, 20, weight=700))
        o.append(txt(x + 34, y + 60, ty, 13, fill='#5A6577'))
    return svg(o)


SHEETS = {'schema': sheet_schema, 'layout': sheet_layout, 'bom': sheet_bom, 'terminals': sheet_term, 'cables': sheet_cable, 'labels': sheet_labels}

if __name__ == '__main__':
    for lang, L in T.items():
        d = os.path.join(OUT, lang)
        os.makedirs(d, exist_ok=True)
        for name, fn in SHEETS.items():
            with open(os.path.join(d, f'{name}.svg'), 'w', encoding='utf-8') as f:
                f.write(fn(L))
    print('ok')
