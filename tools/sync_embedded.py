from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
css='\n'.join((root/'assets/css'/n).read_text() for n in ['styles.css','redesign.css','akaora-v26.css','akaora-v27.css'])
js=(root/'assets/js/app.js').read_text()
for page in root.rglob('*.html'):
    text=page.read_text()
    text=re.sub(r'(<style id="akaora-v27-bundled">).*?(</style>)',lambda m:m[1]+'\n'+css+'\n'+m[2],text,flags=re.S)
    text=re.sub(r'(<script id="akaora-v27-router">).*?(</script>)',lambda m:m[1]+'\n'+js+'\n'+m[2],text,flags=re.S)
    page.write_text(text)
