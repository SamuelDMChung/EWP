"""Offline Chromium smoke test: REAL V1.45 portal JS, mocked Supabase HTTP endpoints.
Not an authenticated live Supabase login / not a production server test.
"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
import json
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_address[1]}/'
cases=0
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  for width in [1280,390]:
   context=browser.new_context(viewport={'width':width,'height':850})
   page=context.new_page()
   errors=[];requests=[]
   page.on('pageerror',lambda e: errors.append(str(e)))
   def route_handler(route):
    req=route.request;requests.append((req.method,req.url))
    if '/auth/v1/token?grant_type=password' in req.url:
     body={'access_token':'test-access','refresh_token':'test-refresh','token_type':'bearer','expires_in':3600,'expires_at':4102444800,'user':{'id':'test-user','email':'employee@example.com'}}
     route.fulfill(status=200,content_type='application/json',body=json.dumps(body))
    elif '/auth/v1/logout' in req.url:route.fulfill(status=204,body='')
    elif '/rest/v1/tracker_settings' in req.url:route.fulfill(status=200,content_type='application/json',body='[{"id":"global"}]')
    elif '.supabase.co' in req.url:route.abort()
    else:route.continue_()
   page.route('**/*',route_handler)
   page.goto(url,wait_until='domcontentloaded')
   page.wait_for_selector('#portalLogin:not([hidden])')
   assert page.locator('text=V1.45 WEB · Developed by Samuel Chung').count()>=1
   assert page.locator('#portalMfa').count()==0
   assert page.locator('#portalMfaBanner').count()==0
   assert page.locator('text=2FA Management').count()==0
   page.locator('#portalLoginEmail').fill('employee@example.com')
   page.locator('#portalLoginPassword').fill('correct-horse')
   page.locator('#portalLoginButton').click()
   page.wait_for_selector('#portalWorkspace:not([hidden])')
   assert page.locator('a.workspace-card').count()>=6
   assert page.locator('#portalCloudPill').inner_text()=='Shared data connected'
   assert not any('/rest/v1/rpc/ewp_mfa_' in u or '/auth/v1/factors' in u for _,u in requests)
   assert len([u for _,u in requests if '/auth/v1/token?grant_type=password' in u])==1
   page.locator('#portalSettingsButton').click()
   assert page.locator('#ewpSharedSettingsDialog').is_visible()
   assert page.locator('#ewpMfaManagement').count()==0
   assert page.locator('#ewpSharedSettingsTitle').inner_text()=='Settings'
   page.locator('.ewp-settings-close').click()
   page.on('dialog',lambda dialog:dialog.accept())
   page.locator('#portalSignOut').click()
   page.wait_for_selector('#portalLogin:not([hidden])')
   assert page.locator('#portalWorkspace').is_hidden()
   assert not errors, errors
   context.close(); cases+=1
  browser.close()
finally: srv.shutdown()
print(f'PASS V1.45 demo login browser smoke: {cases} Chromium viewports; real source modules with mocked Supabase responses, MFA absent')
