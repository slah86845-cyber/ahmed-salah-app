from pathlib import Path
import re

page = Path('cinematic-preview.html').read_text()
page = re.sub(r'<script src="./([\w-]+.js)"></script>',
              lambda m: '<script>'+Path(m[1]).read_text()+'</script>', page)
Path('cinematic-standalone.html').write_text(page)
