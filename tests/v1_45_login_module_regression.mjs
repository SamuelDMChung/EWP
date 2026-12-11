/** V1.45: real portal-auth implementation evaluated in deterministic DOM/Auth harness.
 * This is NOT an actual network login or rendered Chromium test.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../portal-auth.mjs',import.meta.url),'utf8');
assert(!/\bmfaStatus\b|portalMfa|mfa-client|ewp:mfa-status/.test(source));
let checks=0; const ok=(a,msg)=>{assert.ok(a,msg);checks++};
const elems=new Map(), events=new Map();
const el=id=>{if(!elems.has(id))elems.set(id,{id,hidden:true,textContent:'',value:'',className:'',title:'',disabled:false,dataset:{},handlers:{},addEventListener(type,fn){this.handlers[type]=fn;}});return elems.get(id)};
for(const id of ['portalAuthLoading','portalLogin','portalWorkspace','portalHeaderActions','portalCurrentEmail','ewpNavAccount','portalCloudPill','portalLoginError','portalLoginEmail','portalLoginPassword','portalLoginButton','portalLoginForm','portalSignOut','portalRefresh'])el(id);
const btns=['all','sales','ewp'].map(x=>{const e=el('view-'+x);e.dataset.workspaceView=x;return e});
let session=null,loginCalls=0,logouts=0,fetches=0;
const ctx={
 document:{getElementById:el,querySelectorAll:()=>btns},window:{addEventListener:(event,fn)=>events.set(event,fn)},
 location:{search:'',href:'https://example.test/'},URLSearchParams,URL,
 console,confirm:()=>true,
 getLastEmail:()=>'',EWP_AUTH_STORAGE_KEY:'mock-session-key',
 portalViewFromUrl:()=> 'all',setWorkspaceView:()=>{},
 restoreSession:async()=>session,
 signInWithPassword:async(email,password)=>{loginCalls++;if(password==='wrong')throw new Error('Invalid login credentials');session={user:{email},access_token:'fake-access'};return session},
 getAccessToken:async()=>session?'fake-access':'',signOut:async()=>{logouts++;session=null},
 SUPABASE_URL:'https://example.supabase.co',SUPABASE_PUBLISHABLE_KEY:'dummy-publishable',
 fetch:async()=>{fetches++;return {ok:true,status:200}},
};
vm.createContext(ctx);
const stripped=source.replace(/^import .*?;\s*$/gm,'');
vm.runInContext(stripped,ctx,{filename:'portal-auth.mjs'});
await new Promise(resolve=>setTimeout(resolve,0));
ok(el('portalLogin').hidden===false,'initial login visible');ok(el('portalWorkspace').hidden===true,'workspace hidden before password login');
el('portalLoginEmail').value='employee@example.com';el('portalLoginPassword').value='wrong';
await el('portalLoginForm').handlers.submit({preventDefault(){}});
ok(el('portalLoginError').textContent==='Invalid login credentials','invalid password is handled');
el('portalLoginPassword').value='good';await el('portalLoginForm').handlers.submit({preventDefault(){}});
ok(el('portalLogin').hidden===true && el('portalWorkspace').hidden===false,'password login opens portal without MFA');
ok(el('portalCurrentEmail').textContent==='employee@example.com','email shown');
ok(el('portalLoginPassword').value==='','password cleared');
ok(loginCalls===2 && fetches>=1,'only standard auth and shared-data requests');
await el('portalSignOut').handlers.click();
ok(logouts===1,'sign out invoked');ok(el('portalWorkspace').hidden===true && el('portalLogin').hidden===false,'sign out hides workspace');
ok(!source.includes('ewp_mfa_') && !source.includes('/factors'),'no 2FA endpoints');
console.log(`PASS V1.45 login module: ${checks} assertions (mocked Auth/DOM, no live or Chromium tests)`);
