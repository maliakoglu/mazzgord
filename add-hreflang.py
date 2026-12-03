"""Prerender edilmis HTML dosyalarina hreflang + dil meta verisi ekler.

Kural:
  - Her sayfaya hreflang="tr" (kendine referans) + hreflang="x-default"
  - Ingilizce karsiligi varsa hreflang="en"
  - <html lang> dogru dile ayarlanir
  - /en sayfalarina Ingilizce title/description/og yazilir
"""
import pathlib
import re

DIST = pathlib.Path("dist/public")
BASE = "https://mazzgord.com"

EN_TITLE = "Sworn Translation | English–Turkish Certified Documents | Mazzgord"
EN_DESC = (
    "Certified English–Turkish translation of official documents by a sworn translator "
    "based in Denizli, Türkiye. Notarization and apostille tracking handled personally. "
    "Same-day fixed quote."
)

def url_for(index_file: pathlib.Path) -> str:
    rel = index_file.parent.relative_to(DIST).as_posix()
    return "/" if rel == "." else "/" + rel

def has_en(path: str) -> bool:
    if path.startswith("/en"):
        return True
    target = DIST / "en" / path.lstrip("/") / "index.html" if path != "/" else DIST / "en" / "index.html"
    return target.exists()

def strip_en(path: str) -> str:
    return path[3:] or "/" if path.startswith("/en") else path

def apply_lang_meta(html: str, lang: str) -> str:
    html = re.sub(r"<html[^>]*>", f'<html lang="{lang}">', html, count=1)
    if lang != "en":
        return html
    html = re.sub(r"<title>[^<]*</title>", f"<title>{EN_TITLE}</title>", html, count=1)
    html = re.sub(r'<meta name="description" content="[^"]*"[^>]*>',
                  f'<meta name="description" content="{EN_DESC}">', html, count=1)
    html = re.sub(r'<meta property="og:title" content="[^"]*"[^>]*>',
                  f'<meta property="og:title" content="{EN_TITLE}">', html, count=1)
    html = re.sub(r'<meta property="og:description" content="[^"]*"[^>]*>',
                  f'<meta property="og:description" content="{EN_DESC}">', html, count=1)
    html = re.sub(r'<meta property="og:locale" content="[^"]*"[^>]*>',
                  '<meta property="og:locale" content="en_US">', html, count=1)
    return html

count = 0
for index_file in DIST.rglob("index.html"):
    path = url_for(index_file)
    tr_path = strip_en(path)
    en_path = "/en" if tr_path == "/" else "/en" + tr_path

    links = [f'<link rel="alternate" hreflang="tr" href="{BASE}{tr_path}" />']
    if has_en(tr_path):
        links.append(f'<link rel="alternate" hreflang="en" href="{BASE}{en_path}" />')
    links.append(f'<link rel="alternate" hreflang="x-default" href="{BASE}{tr_path}" />')

    html = index_file.read_text(encoding="utf-8")
    html = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', "", html)
    html = apply_lang_meta(html, "en" if path.startswith("/en") else "tr")

    if "</head>" not in html:
        print(f"ATLANDI (head yok): {path}")
        continue

    html = html.replace("</head>", "\n    " + "\n    ".join(links) + "\n  </head>", 1)
    index_file.write_text(html, encoding="utf-8")
    count += 1

print(f"OK — {count} HTML dosyasina hreflang + dil meta eklendi")
