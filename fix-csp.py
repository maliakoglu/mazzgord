import pathlib, sys

p = pathlib.Path("lib/seoProcessor.js")
s = p.read_text(encoding="utf-8")

a = "https://ep1.adtrafficquality.google https://www.google-analytics.com"
b = "https://ep1.adtrafficquality.google https://stats.g.doubleclick.net https://www.google-analytics.com"
c = "frame-src https://fundingchoicesmessages.google.com"
d = "frame-src https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com"

if "stats.g.doubleclick.net" in s:
    sys.exit("Zaten uygulanmis, degisiklik yapilmadi.")
if a not in s or c not in s:
    sys.exit("HATA: hedef metin bulunamadi. Dosya elle kontrol edilmeli.")

s = s.replace(a, b, 1).replace(c, d, 1)
p.write_text(s, encoding="utf-8")
print("OK - CSP guncellendi")
