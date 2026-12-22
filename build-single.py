"""Bundle the Terra Nova site into one self-contained HTML file: dist/terra-nova.html
Run:  python3 build-single.py"""
import base64, json, pathlib, re

d = pathlib.Path(__file__).parent
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
jpg = lambda p: "data:image/jpeg;base64," + b64(p)
html = (d / "index.html").read_text()

css = re.sub(r"url\(\.\./fonts/([^)]+)\)", lambda m: "url(data:font/woff2;base64," + b64(d / "fonts" / m.group(1)) + ")", (d / "css/style.css").read_text())
html = re.sub(r'<link rel="stylesheet" href="css/style\.css[^"]*">', lambda m: "<style>\n" + css + "\n</style>", html)
html = re.sub(r'\s*<meta property="og:image"[^>]*>|\s*<link rel="preload"[^>]*>', "", html)
html = html.replace('href="img/favicon.svg"', 'href="data:image/svg+xml;base64,' + b64(d / "img/favicon.svg") + '"')
html = re.sub(r'(src|srcset)="(img/hero/[\w-]+\.jpg)"', lambda m: f'{m.group(1)}="{jpg(d / m.group(2))}"', html)
html = re.sub(r'src="img/photos/([\w-]+)\.jpg"', r'data-photo="\1"', html)

js = (d / "js/main.js").read_text()
for line, new in (("const photo = (k) => `img/photos/${k}.jpg`;", "const photo = (k) => window.__PHOTOS[k];"),
                  ("const thumb = (k) => `img/thumbs/${k}.jpg`;", "const thumb = photo; // one size of each photo is enough here")):
    assert line in js, line
    js = js.replace(line, new)
photos = {p.stem: jpg(p) for p in sorted((d / "img/photos").glob("*.jpg"))}
fill = "document.querySelectorAll('[data-photo]').forEach(function(e){e.src=__PHOTOS[e.dataset.photo]});"
html = re.sub(r'<script src="js/main\.js[^"]*"></script>', lambda m: "<script>window.__PHOTOS=" + json.dumps(photos) + ";\n" + fill + "\n" + js.replace("</script", "<\\/script") + "\n</script>", html)
for leftover in ('"img/', 'href="css', 'src="js', "../fonts"):
    assert leftover not in html, leftover
out = d / "dist" / "terra-nova.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html)
print(out, round(out.stat().st_size / 1e6, 1), "MB")
