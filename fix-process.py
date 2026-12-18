import pathlib, sys

p = pathlib.Path("worker.js")
s = p.read_text(encoding="utf-8")

old = "    return processResponse(response, path);"
new = '''    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;
    return processResponse(response, path);'''

if 'contentType.includes("text/html")' in s:
    sys.exit("Zaten uygulanmis.")
if old not in s:
    sys.exit("HATA: hedef satir bulunamadi.")

p.write_text(s.replace(old, new, 1), encoding="utf-8")
print("OK - processResponse sadece HTML icin calisacak")
