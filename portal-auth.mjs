/* V1.46 WEB: password sign-in only; MFA UI removed for demo. */
import { restoreSession, signInWithPassword, signOut, getLastEmail, getAccessToken, EWP_AUTH_STORAGE_KEY } from './forecast/auth.mjs?v=1.46';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './forecast/config.mjs';
import { portalViewFromUrl, setWorkspaceView } from './portal-views.mjs?v=1.24';
const $=id=>document.getElementById(id);
let authenticated=false, connectionAttempt=0;
function safeNext(){const wanted=new URLSearchParams(location.search).get('next')||'';return /^(?:tracker|forecast|sales|orders|sales-tracking|ewp-tools|ewp-tools\/consolidate-material-list)\/(?:\?[^#]*)?$/.test(wanted)?wanted:'';}
function showError(text){$('portalLoginError').textContent=text||'';$('portalLoginError').hidden=!text;}
function setStatus(state,label){const el=$('portalCloudPill');el.className=`cloud-pill ${state}`;el.textContent=label;el.title=label;}
async function verifyConnection(){if(!authenticated||$('portalWorkspace').hidden)return;const attempt=++connectionAttempt;setStatus('connecting','Connecting to shared data…');try{
 const token=await getAccessToken();if(!token)throw new Error('Authentication unavailable');
 const response=await fetch(`${SUPABASE_URL.replace(/\/$/,'')}/rest/v1/tracker_settings?select=id&id=eq.global&limit=1`,{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:`Bearer ${token}`,Accept:'application/json'},cache:'no-store'});
 if(!response.ok)throw new Error(`Supabase responded ${response.status}`);
 if(attempt===connectionAttempt&&authenticated)setStatus('connected','Shared data connected');
}catch(error){if(attempt===connectionAttempt&&authenticated){setStatus('error','Shared data connection issue');$('portalCloudPill').title=error.message;}}}
async function setSession(session){
 authenticated=!!session?.user;
 $('portalAuthLoading').hidden=true;
 $('portalLogin').hidden=authenticated;
 $('portalWorkspace').hidden=!authenticated;
 $('portalHeaderActions').hidden=!authenticated;
 $('portalCurrentEmail').textContent=authenticated?(session.user.email||'Signed-in employee'):'';
 const navAccount=$('ewpNavAccount');if(navAccount)navAccount.textContent=authenticated?(session.user.email||'Signed in'):'';
 if(!authenticated){connectionAttempt++;setStatus('connecting','Connecting to shared data…');return;}
 const next=safeNext();if(next){location.replace(new URL(next,location.href).href);return;}
 verifyConnection();
}
async function init(){
 for(const button of document.querySelectorAll('[data-workspace-view]'))button.addEventListener('click',()=>setWorkspaceView(button.dataset.workspaceView,{updateUrl:true}));
 window.addEventListener('popstate',()=>setWorkspaceView(portalViewFromUrl()));setWorkspaceView(portalViewFromUrl());
 $('portalLoginEmail').value=getLastEmail();
 $('portalLoginForm').addEventListener('submit',async ev=>{ev.preventDefault();const btn=$('portalLoginButton');btn.disabled=true;btn.textContent='Signing in…';showError('');try{
  const session=await signInWithPassword($('portalLoginEmail').value,$('portalLoginPassword').value);$('portalLoginPassword').value='';await setSession(session);
 }catch(e){showError(e?.message||'Sign-in failed.');}finally{btn.disabled=false;btn.textContent='Sign in';}});
 $('portalSignOut').addEventListener('click',async()=>{if(!confirm('Sign out of EWP Management on this browser?'))return;await signOut();await setSession(null);});
 $('portalRefresh').addEventListener('click',verifyConnection);
 window.addEventListener('storage',async ev=>{if(ev.key!==EWP_AUTH_STORAGE_KEY)return;try{await setSession(await restoreSession());}catch{await setSession(null);}});
 try{await setSession(await restoreSession());}catch{await setSession(null);showError('Could not restore your session. Sign in again.');}
}
init();
