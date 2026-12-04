import test from 'node:test';
import assert from 'node:assert/strict';

async function client(t){
 t.mock.method(globalThis,'fetch');
 const previous=globalThis.document;
 globalThis.document={baseURI:'https://example.test/home/'};
 t.after(()=>{if(previous===undefined)delete globalThis.document;else globalThis.document=previous;});
 return import('../dist/client.js?test='+crypto.randomUUID());
}
const json=value=>new Response(JSON.stringify(value),{headers:{'Content-Type':'application/json'}});

test('email-only mode does not call the rental API',async t=>{
 const {backendInfo}=await client(t);let calls=0;
 globalThis.fetch.mock.mockImplementation(async()=>{calls++;return json({apiEnabled:false});});
 assert.deepEqual(await backendInfo(),{ready:false,mode:'email'});
 await backendInfo();assert.equal(calls,1);
});

test('explicit retry recovers after an unavailable health check',async t=>{
 const {backendInfo}=await client(t);let healthy=false;
 globalThis.fetch.mock.mockImplementation(async url=>{
  if(String(url).endsWith('runtime.json'))return json({apiEnabled:true});
  if(!healthy)throw new TypeError('Network unavailable');
  return json({ready:true});
 });
 assert.deepEqual(await backendInfo(),{ready:false,mode:'unavailable'});
 healthy=true;
 assert.deepEqual(await backendInfo({refresh:true}),{ready:true,mode:'api'});
});

test('request failures remain actionable and conflict status is preserved',async t=>{
 const {api,apiUrl}=await client(t);
 assert.equal(apiUrl('requests'),'https://example.test/home/api/requests');
 globalThis.fetch.mock.mockImplementation(async(url,options)=>{
  assert.ok(options.signal instanceof AbortSignal);
  assert.equal(options.credentials,'same-origin');
  assert.equal(options.cache,'no-store');
  return new Response(JSON.stringify({error:'Dates are no longer available.'}),{status:409});
 });
 await assert.rejects(api('requests',{method:'POST',body:{requestKey:'same-on-retry'}}),e=>e.status===409&&/Dates/.test(e.message));
 globalThis.fetch.mock.mockImplementation(async()=>{throw new DOMException('Too slow','TimeoutError');});
 await assert.rejects(api('requests'),/Try again with the same details/);
 globalThis.fetch.mock.mockImplementation(async()=>new Response('<html>Error</html>',{status:502}));
 await assert.rejects(api('requests'),/rental service did not respond/);
});
