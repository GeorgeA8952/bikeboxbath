let connection;
export const apiUrl=path=>new URL('api/'+path,document.baseURI).href;
async function fetchJson(url,options={}){
 const response=await fetch(url,{...options,signal:AbortSignal.timeout(12000)});
 let value;try{value=await response.json();}catch{throw new Error('The rental service did not respond. Try again or email hello@bikeboxbath.co.uk.');}
 if(!response.ok){const error=new Error(value.error||'Unable to complete the request.');error.status=response.status;throw error;}return value;
}
export function backendInfo({refresh=false}={}){
 if(refresh)connection=undefined;
 return connection??=(async()=>{
  try{
   const config=await fetchJson(new URL('runtime.json',document.baseURI),{cache:'no-store'});
   if(!config.apiEnabled)return {ready:false,mode:'email'};
   const info=await fetchJson(apiUrl('health'),{cache:'no-store'});
   return info.ready?{...info,mode:'api'}:{ready:false,mode:'unavailable'};
  }catch{return {ready:false,mode:'unavailable'};}
 })();
}
export async function api(path,{method='GET',body,csrf}={}){
 try{return await fetchJson(apiUrl(path),{method,credentials:'same-origin',cache:'no-store',headers:{...(body?{'Content-Type':'application/json'}:{}),...(csrf?{'X-CSRF-Token':csrf}:{})},...(body?{body:JSON.stringify(body)}:{})});}
 catch(error){if(error.name==='TimeoutError'||error.name==='AbortError'||error instanceof TypeError)throw new Error('The connection was interrupted. Try again with the same details, or email hello@bikeboxbath.co.uk.');throw error;}
}
