from playwright.sync_api import sync_playwright
import base64,subprocess
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page()
 t.set_content('<canvas width="1080" height="1080" id="look"></canvas><select id="product"></select><button id="rotate"></button><script>const $=id=>document.getElementById(id)</script>')
 t.add_script_tag(path='cinematic-3d.js')
 for g,name in enumerate(['hoodie','green']):
  f=subprocess.Popen(('ffmpeg -loglevel error -y -f image2pipe -framerate 24 -i - -c:v libx264 -threads 3 -pix_fmt yuv420p -movflags +faststart '+name+'.mp4').split(),stdin=subprocess.PIPE)
  for i in range(144):
   f.stdin.write(base64.b64decode(t.evaluate(f'()=>{{frame({i}*Math.PI/72,{g});return look.toDataURL("image/jpeg",.94).split(",")[1]}}')))
  f.stdin.close();assert f.wait()==0
