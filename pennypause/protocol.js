// Shared by the real browser and headless protocol integration tests.
const enc=new TextEncoder();
export const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
export const random=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
export async function identity(){const keys=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);const key=await crypto.subtle.exportKey('jwk',keys.publicKey);const fp=hex(await crypto.subtle.digest('SHA-256',enc.encode(key.x+'.'+key.y))).slice(0,12);return {device:random(),privateKey:keys.privateKey,key,fp};}
export async function signCommand(host,cred,op,arg=''){
	const body={device:cred.device,nonce:random(),ts:Date.now(),op,arg};const canonical=JSON.stringify(['PennyPause-v1',host,body.device,body.nonce,body.ts,op,arg]);body.sig=hex(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},cred.key,enc.encode(canonical)));return body;
}
export async function request(config,route,body,token){const r=await fetch(config.relay.replace(/\/$/,'')+'/api/'+config.host+'/'+route,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(6500)});const data=await r.json();if(!r.ok){const e=Error(data.error||'Relay error');e.status=r.status;throw e;}return data;}
export const sleep=ms=>new Promise(r=>setTimeout(r,ms));
export async function waitResult(config,ticket,timeout){const end=Date.now()+timeout;while(Date.now()<end){await sleep(650);const r=await request(config,'result',ticket);if(r.state==='done'){if(!r.data.ok){const e=Error(r.data.error||'Request rejected');e.player=true;throw e;}return r.data;}}throw Error('No confirmation from host. Check playback before retrying.');}
