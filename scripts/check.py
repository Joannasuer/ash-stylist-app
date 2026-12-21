from playwright.sync_api import sync_playwright
import os,struct
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    page=b.new_page(reduced_motion='reduce')
    page.set_default_timeout(3000)
    problems=[]
    page.on('pageerror',lambda e:problems.append(str(e)))
    page.on('dialog',lambda d:(problems.append(d.message),d.dismiss()))
    page.route('https://**',lambda r:r.abort())
    page.route('**/api/chat',lambda r:r.fulfill(json={'local':True}))
    def loc(s):return page.locator(s).first
    def btn(name):page.get_by_role('button',name=name,exact=True).first.click()
    def click(s):loc(s).click()
    def go(path):
        page.goto('http://127.0.0.1:4297'+path)
        page.wait_for_selector('header')
    def widths():
        for w in [320,375,520,521,640,641,768,1024,1440]:
            page.set_viewport_size({'width':w,'height':780})
            page.wait_for_timeout(80)
            assert page.evaluate('document.documentElement.scrollWidth')==w,(page.url,w)
            assert page.evaluate('document.querySelector("header").scrollWidth')<=w,(page.url,w,'header')
            badge=loc("header .ash-lockup img")
            assert badge.evaluate("el=>el.complete && el.naturalWidth>0")
            assert loc('.ash-lockup button span').inner_text()=='ASH'
            box=badge.bounding_box()
            assert (box["width"],box["height"])==(32,32), (w,box)
            assert loc("header .ash-credit").is_visible()
            assert loc(".ash-lockup").evaluate("""el => {
                const a = el.getBoundingClientRect();
                const b = document.querySelector(".ash-icons").getBoundingClientRect();
                return a.right <= b.left && a.top >= 0 && a.bottom <= 64;
            }"""),w
            if w==375:page.screenshot(path='/tmp/test'+page.url.split('/')[-1]+'.jpg')
    go('/')
    assert page.request.get("http://127.0.0.1:4297/favicon.svg?v=ash-mark-restored-20261219").body()==open("public/favicon.svg","rb").read()
    assert loc('link[rel="icon"]').get_attribute('href')=='/favicon.svg?v=ash-mark-restored-20261219'
    assert loc('link[rel="apple-touch-icon"]').get_attribute('href')=='/apple-touch-icon.png?v=ash-mark-restored-20261219'
    manifest=page.request.get("http://127.0.0.1:4297/manifest.webmanifest?v=ash-mark-restored-20261219").json()
    assert [i['src'] for i in manifest['icons']]==['/icon-192.png?v=ash-mark-restored-20261219','/icon-512.png?v=ash-mark-restored-20261219']
    widths()
    click('summary')
    assert page.locator('details a').count()==6
    page.keyboard.press('Escape')
    btn('Search')
    loc('input[type=search]').fill('silk')
    click('dialog button:has-text("Midnight")')
    btn('Add to bag')
    btn('Remove')
    btn('Close')
    btn('Save Midnight Silk Dress')
    btn('Closet')
    btn('Remove')
    btn('Close')
    btn('Virtual Try-On')
    loc('dialog input').set_input_files('src/assets/ash-logo.png')
    page.wait_for_selector('input[type=range]')
    btn('Remove photo')
    btn('Close')
    btn('Shop Now')
    btn('Close')
    btn('Fit ID')
    for k,v in [('name','Guest'),('height','170'),('weight','65')]:loc('[name='+k+']').fill(v)
    click('form button[type=submit]')
    btn('Save Fit ID')
    page.wait_for_selector('text=Fit ID saved')
    btn('Close fit profile')
    print('Home, profile, search, bag, photo, closet passed')
    page.set_viewport_size({'width':375,'height':700})
    btn('Navigation')
    btn('Ash AI')
    page.wait_for_selector('.chat-frame')
    widths()
    for i in range(6):
        page.locator('.chat-pills button').nth(i).click()
        if i==2:
            page.wait_for_selector('img[alt="Generated Sketch"]')
            page.go_back()
        page.wait_for_selector('text=Sketch This Look')
        if i<5:click('[aria-label=History]+button')
    btn('Regenerate')
    assert page.locator('.a-hov').count()==3
    click('button:has-text("View Look")')
    click('.a-pc')
    btn('Close')
    btn('Shop')
    click('.a-sc [aria-label=Close]')
    btn('History')
    click('[aria-label=Rename]')
    loc('.a-ci input').fill('My edit')
    page.keyboard.press('Enter')
    click('[aria-label=Delete]')
    assert not page.get_by_text('My edit').count()
    btn('History')
    click('.chat-history [aria-label=Close]')
    click('button[title="Night mode"]')
    click('button[title="Day mode"]')
    loc('input[type=file]').set_input_files('src/assets/ash-logo.png')
    btn('Remove photo')
    loc('input[placeholder^=Ask]').fill('emerald silk mermaid gown')
    btn('Send')
    page.wait_for_selector('text=Sketch This Look')
    page.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    click('[aria-label=Copy]')
    page.wait_for_selector('textarea')
    page.route('**/api/chat',lambda r:r.fulfill(status=503,body='offline'),times=1)
    loc('input[placeholder^=Ask]').fill('change to red silk')
    page.keyboard.press('Enter')
    btn('Retry')
    print('Chat, history, themes, attachment, copy, regenerate, retry passed')
    page.locator('button:has-text("Sketch This Look")').last.click()
    page.wait_for_selector('img[alt="Generated Sketch"]')
    widths()
    for i in range(4):
        for field in page.locator('select').all():field.select_option(index=i)
        loc('textarea').fill('black with beading')
        btn('Generate Sketch')
        page.wait_for_selector('img[alt="Generated Sketch"]')
    btn('Save')
    page.reload()
    click('main summary')
    click('main details button')
    with page.expect_download(timeout=12000) as dl:btn('Download PNG')
    assert struct.unpack('>II',open(dl.value.path(),'rb').read(24)[16:])==(2800,3600)
    btn('Send to Tailor')
    page.wait_for_selector('dialog input[type=email]')
    btn('Close')
    btn('Render with Pollinations')
    page.wait_for_selector('text=Retry')
    assert loc('img[alt="Generated Sketch"]').is_visible()
    print('Studio, selectors, save, restore, PNG, tailor form, failed rendering passed')
    for label in ['MINIMAL','GLAM','STREET','AVANT']:
        go('/')
        click('button:has-text("'+label+'")')
        if i==2:
            page.wait_for_selector('img[alt="Generated Sketch"]')
            page.go_back()
        page.wait_for_selector('text=Sketch This Look')
    go('/')
    btn('Start Styling')
    btn('My style')
    page.get_by_label('Save chats on this device').check()
    btn('Apply preferences')
    page.route('**/api/chat',lambda r:r.fulfill(json={'text':'An ivory wool jacket, matte silk shell and tailored navy trousers. Finish with a single sculptural cuff.'}),times=1)
    loc('input[placeholder^=Ask]').fill('meeting')
    btn('Send')
    page.wait_for_selector('text=An ivory wool jacket')
    btn('Sketch This Look')
    page.wait_for_selector('img[alt="Generated Sketch"]')
    page.go_back()
    page.wait_for_selector('text=An ivory wool jacket')
    print('All category tiles, start styling, saved history, model response and chat return passed')
    assert not problems,problems
    page.goto('http://127.0.0.1:4297/embed')
    page.wait_for_selector('.chat-frame')
    assert not page.locator('header').count()
    click('button[title="Night mode"]')
    page.reload()
    page.wait_for_selector('button[title="Day mode"]')
    assert loc('.chat-frame').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(18, 20, 23)'
    page.goto('http://127.0.0.1:4297/embed#title=Light+Hooded+Tracksuit&brief=grey+track+jersey+long+sleeves')
    loc('input[placeholder^=Ask]').fill('Power meeting tomorrow')
    btn('Send')
    page.wait_for_selector('text=The boardroom can handle')
    page.locator('button:has-text("Sketch This Look")').last.click()
    page.wait_for_selector('img[alt="Generated Sketch"]')
    assert loc('select[aria-label=Fabric]').input_value()=='Jersey'
    assert loc('select[aria-label=Silhouette]').input_value()=='Track set'
    go('/sketch')
    click('button[title="Day mode"]')
    go('/')
    assert page.locator('html').get_attribute('data-mode')=='day'
    assert not problems,problems
    print('Standalone embed and shared persistent palette passed')
    b.close()

# Exercise the public frame contract without contacting the live store.
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
    page=b.new_page()
    page.set_default_timeout(5000)
    requests=[]
    def reply(route):
        requests.append(route.request.post_data_json)
        route.fulfill(json={'text':'Which shoes do you own?'})
    page.route('https://**',lambda route:route.abort())
    page.route('**/api/chat',reply)
    from http.server import HTTPServer, BaseHTTPRequestHandler
    from threading import Thread
    host_html="""
    <script>
    addEventListener('message',e=>{
      if(e.data==='ash:ready' && e.origin==='http://127.0.0.1:4297'){
        e.source.postMessage({type:'tfh:outfit',title:'Seoul Coat',image:'/coat.webp'},e.origin)
      }
    })
    </script>
    <iframe width="375" height="700" referrerpolicy="origin" src="http://127.0.0.1:4297/embed#title=Seoul+Coat&brief=long+wool+coat&styling=Tie+the+belt"></iframe>
    """
    class Host(BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_response(200)
            self.send_header('Content-type','text/html')
            self.end_headers()
            self.wfile.write(host_html.encode())
    host=HTTPServer(('127.0.0.1',0),Host)
    Thread(target=host.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{host.server_port}'
    page.route(origin+'/coat.webp',lambda r:r.fulfill(path='public/ash-logo.png',content_type='image/png'))
    page.goto(origin+'/')
    host.shutdown()
    host.server_close()
    frame=page.frame_locator('iframe')
    frame.locator('img.ash-outfit').wait_for()
    frame.get_by_label('Ask ASH',exact=True).fill('What shoes?')
    frame.get_by_role('button',name='Send',exact=True).click()
    frame.locator('.a-hov').get_by_text('Which shoes do you own?').wait_for(state='visible')
    assert requests[0]['userProfile']['piece']['styling']=='Tie the belt'
    assert 'coat.webp' not in str(requests)
    page.goto('http://127.0.0.1:4297/chat')
    page.get_by_text('My style',exact=True).click()
    page.get_by_label('Use only on-device styling').check()
    page.get_by_label('Flat shoes').check()
    page.get_by_text('Apply preferences').click()
    page.get_by_label('Ask ASH',exact=True).fill('Dinner tonight')
    page.get_by_role('button',name='Send',exact=True).click()
    page.locator('.a-hov').last.get_by_text('Finish with pointed',exact=False).wait_for()
    assert len(requests)==1
    assert not page.evaluate("localStorage.getItem('ash_convos_v5')")
    print('Frame handshake, public context, short AI question, local mode and history consent passed')
    b.close()
