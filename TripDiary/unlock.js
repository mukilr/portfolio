'use strict';
const form=document.getElementById('unlock-form'), input=document.getElementById('key'), button=document.getElementById('unlock'), status=document.getElementById('status'), frame=document.getElementById('animation');
function decodeKey(s){
 const key=s.trim().replace(/^#(?:key=)?/,'');
 if(!/^[A-Za-z0-9_-]{43}$/.test(key))throw new Error('invalid key');
 return Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='), c=>c.charCodeAt(0));
}
async function unlock(raw){
 button.disabled=true;status.textContent='Unlocking…';
 try{
  const bytes=decodeKey(raw);
  const secret=await crypto.subtle.importKey('raw',bytes,{name:'AES-GCM'},false,['decrypt']);
  const response=await fetch('trip.enc',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw new Error('payload unavailable');
  const payload=new Uint8Array(await response.arrayBuffer());
  if(payload.length<30)throw new Error('payload invalid');
  const html=await crypto.subtle.decrypt({name:'AES-GCM',iv:payload.slice(0,12)},secret,payload.slice(12));
  frame.srcdoc=new TextDecoder('utf-8',{fatal:true}).decode(html);
  input.value='';status.textContent='';
  document.getElementById('lock').hidden=true;frame.hidden=false;
  if(!location.hash) history.replaceState(null,'','#key='+raw.trim().replace(/^#(?:key=)?/,''));
 }catch(error){
  status.textContent='Unable to unlock. Check the key or reopen your invitation link.';
 }finally{button.disabled=false;}
}
form.addEventListener('submit',e=>{e.preventDefault();unlock(input.value)});
const fragment=location.hash.replace(/^#(?:key=)?/,'');
if(fragment)unlock(fragment);
