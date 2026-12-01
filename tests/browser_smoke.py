"""Optional local browser verification. Requires Python Playwright + Chromium.
Run from repository root: python tests/browser_smoke.py
No packages are required to run the app or Node engine tests.
"""
import os, subprocess, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
port='18081'
proc=subprocess.Popen(['node','serve.mjs'],cwd=root,env={**os.environ,'PORT':port},stdout=subprocess.DEVNULL)
url=f'http://127.0.0.1:{port}'
try:
    for _ in range(50):
        try: urllib.request.urlopen(url,timeout=.2).close(); break
        except Exception: time.sleep(.1)
    else: raise RuntimeError('server did not start')
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
        page=browser.new_page(viewport={'width':1440,'height':1000}); errors=[]; requests=[]
        def handle_dialog(dialog):
            if dialog.type != 'confirm' or dialog.message != 'Discard unsaved changes?':
                raise AssertionError('Unexpected dialog: ' + dialog.message)
            dialog.accept()
        page.on('dialog', handle_dialog)
        page.on('pageerror',lambda err:errors.append(str(err)));page.on('request',lambda req:requests.append(req.url))
        page.goto(url);page.locator('#results').get_by_text('INR 99550.00',exact=True).first.wait_for()
        assert 'INR 141523.87' in page.locator('#results').inner_text(); print('PASS desktop: default machine quote, landed cost')
        assert 'INR 895.00 / piece' in page.locator('#results').inner_text();print('PASS desktop: reverse supplier ceiling')
        page.locator('#demo').select_option('agri');page.locator('#load').click();assert 'INR 20.90 / kg' in page.locator('#results').inner_text();print('PASS fixture: agri cap')
        page.locator('#lang').click();assert page.locator('html').get_attribute('lang')=='mr';assert 'अंदाज निकाल' in page.locator('#results').inner_text();page.locator('#lang').click();print('PASS language toggle')
        page.get_by_label('Incoterm',exact=True).select_option('CIF');assert page.locator('#print').is_disabled();page.get_by_label('Named delivery point').fill('Fictional UAE port');page.get_by_role('button',name='Apply suggested cost allocation').click();page.locator('#calc').click();assert 'Unsupported corridor' not in page.locator('#results').inner_text();print('PASS CIF supported and stale results invalidated')
        page.locator('#demo').select_option('textile');page.locator('#load').click();assert 'INR 168300.00' in page.locator('#results').inner_text();print('PASS textile example')
        page.locator('#demo').select_option('reverse');page.locator('#load').click();assert 'INR 19980.00' in page.locator('#results').inner_text();assert 'INR 1000.00' in page.locator('#results').inner_text();print('PASS UAE → India customs')
        page.get_by_label('Payment method',exact=True).select_option('split');page.get_by_label('Balance days after shipment').fill('60');page.get_by_label('Financing assessment').select_option('none');page.locator('#calc').click();assert 'Advance payment' in page.locator('#results').inner_text();print('PASS payment split')
        page.get_by_label('Dispatch country',exact=True).select_option('IN');page.locator('#calc').click();assert 'Partial estimate' in page.locator('#results').inner_text();print('PASS corridor change invalidates customs and charge evidence')
        page.locator('#demo').select_option('blank');page.locator('#load').click();assert 'Partial estimate' in page.locator('#results').inner_text();print('PASS blank input partial')
        page.locator('#demo').select_option('machine');page.locator('#load').click();page.get_by_label('Amount / rate',exact=True).first.fill('');page.locator('#calc').click();assert 'Partial estimate' in page.locator('#results').inner_text();print('PASS missing charge partial')
        page.locator('#demo').select_option('machine');page.locator('#load').click();page.get_by_role('button',name='Add item',exact=True).click();assert page.get_by_label('Description',exact=True).count()==2;print('PASS multi-line UI')
        page.locator('#load').click();page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');print('PASS mobile 390px: no horizontal overflow')
        page.emulate_media(media='print');assert page.locator('#editor').is_hidden();assert page.locator('#results').is_visible();assert page.locator('#print').is_hidden();print('PASS print CSS: estimate visible, controls hidden')
        assert not errors,errors;assert all(r.startswith(url) for r in requests),requests;print('PASS no JS exceptions or non-local resource requests')
        browser.close()
finally:
    proc.terminate();proc.wait(timeout=5)
