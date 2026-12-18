import pathlib, sys

p = pathlib.Path("worker.js")
s = p.read_text(encoding="utf-8")

old = "Content-Signal: ai-train=no, search=yes, ai-input=no"
new = "Content-Signal: ai-train=no, search=yes, ai-input=yes"

if new in s:
    sys.exit("Zaten uygulanmis, degisiklik yapilmadi.")
if old not in s:
    sys.exit("HATA: hedef metin bulunamadi.")

p.write_text(s.replace(old, new, 1), encoding="utf-8")
print("OK - robots.txt guncellendi")
