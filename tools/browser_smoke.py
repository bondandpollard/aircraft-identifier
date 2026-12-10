"""Optional browser checks: pip install playwright; install Chromium as appropriate."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
web=ROOT/'web'
html=(web/'index.html').read_text()
html=html.replace('<link rel="stylesheet" href="css/aircraft.css">','<style>'+(web/'css'/'aircraft.css').read_text()+'</style>')
for f in ['original-data.js','aircraft-data.js','aircraft.js']:
    html=html.replace(f'<script defer src="js/{f}"></script>','')
html=html.replace('</body>',''.join('<script>'+(web/'js'/f).read_text()+'</script>' for f in ['original-data.js','aircraft-data.js','aircraft.js'])+'</body>')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    for w,h in [(1280,900),(390,844),(844,390)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html);page.locator('#continue').click();assert page.locator('.menu-item').count()==22
        page.locator('#page-input').fill('23');page.locator('#page-form button').click();assert '1 to 22' in page.locator('#error').inner_text()
        page.locator('.menu-item').nth(3).click();assert '747' in page.locator('#aircraft-name').inner_text();assert page.locator('#drawing polyline').count()==2
        if w==1280:page.screenshot(path=str(ROOT.parent/'aircraft-identifier-747.png'),full_page=True)
        page.locator('#historical summary').click();assert page.locator('#original-specs dd').count()==7
        page.keyboard.press('Escape');assert page.locator('#menu').is_visible()
        page.locator('.menu-item').nth(20).click();assert 'VC10' in page.locator('#aircraft-name').inner_text();assert page.locator('#historical').is_hidden()
        if w==1280:page.screenshot(path=str(ROOT.parent/'aircraft-identifier-vc10.png'),full_page=True)
        page.locator('#next').click();assert page.locator('#next').is_disabled();page.locator('#prev').click();page.locator('#back').click();page.locator('.menu-item').nth(8).click();page.locator('#a310 summary').click();assert page.locator('#a310-specs dd').count()==7
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'horizontal overflow'
        assert not errors,errors
        print(f'Browser passed: {w}x{h}');page.close()
    browser.close()
