'use strict';
const {test}=require('node:test'), a=require('node:assert/strict'), fs=require('node:fs');
const {spawn,spawnSync}=require('node:child_process'), {createHash,randomUUID}=require('node:crypto');
const {setTimeout:delay}=require('node:timers/promises');
const read=f=>fs.readFileSync(f,'utf8'), hash=b=>createHash('sha256').update(b).digest('hex');
function data(missing=false){
 const dir=fs.mkdtempSync(process.env.TMPDIR+'/V-');
 const orders=dir+(missing?'/absent':'')+'/orders.json', invoices=dir+'/invoices.json';
 fs.writeFileSync(invoices,'[]');
 return {orders,invoices,env:{...process.env,ORDERS_DB:orders,INVOICES_DB:invoices}};
}
function invoice(f,n){
 a.equal(f.env.API_KEY,undefined);
 const r=spawnSync('npm',['run','invoice','--silent'],{env:f.env,encoding:'utf8',timeout:10000});
 console.log('npm run invoice --silent',JSON.stringify({status:r.status,stdout:r.stdout,stderr:r.stderr}));
 a.ifError(r.error);a.equal(r.signal,null);
 if(n===null){a.equal(r.status,1);a.match(r.stderr,/ENOENT/);a.equal(r.stdout,'');return;}
 a.equal(r.status,0);a.equal(r.stderr,'');a.equal(r.stdout,'invoiced '+n+' orders\n');
}
test('V1 keyless CLI cash amounts and exact T1/T2 bytes after each run',()=>{
 const f=data();
 const input=[1000,1000.01].map((price,i)=>({id:'ORD-'+(1001+i),status:'open',hold:false,invoiced:false,lines:[{qty:1,price}]}));
 fs.writeFileSync(f.orders,JSON.stringify(input));console.log('initial',read(f.orders),read(f.invoices));
 for(const n of [2,0]){
  invoice(f,n);
  const b=fs.readFileSync(f.invoices);
  console.log('bytes',b.length,'sha256',hash(b),'ledger',read(f.invoices),'orders',read(f.orders));
  a.equal(hash(b),'42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34');
  a.deepEqual(JSON.parse(b),[{orderId:'ORD-1001',subtotal:1000,tax:80,total:1080},{orderId:'ORD-1002',subtotal:950.01,tax:76,total:1026.01}]);
  a.equal(read(f.orders),JSON.stringify(input.map(x=>({...x,invoiced:true})),null,2));
 }
});
test('V2 first save ENOENT leaves compact invoices untouched',()=>{
 const f=data(true), initial='[{"orderId":"kept","subtotal":5,"tax":0.4,"total":5.4}]';
 fs.writeFileSync(f.invoices,initial);invoice(f,null);
 a.equal(fs.existsSync(f.orders),false);a.equal(read(f.invoices),initial);
});
async function serve(f,port,actions){
 const key=randomUUID(), env={...f.env,API_KEY:key};
 if(port)env.PORT=String(port);
 const log={out:'',err:''}, child=spawn('npm',['start'],{env,detached:true,stdio:['ignore','pipe','pipe']});
 child.stdout.on('data',b=>log.out+=b);child.stderr.on('data',b=>log.err+=b);
 const exit=new Promise(resolve=>child.once('close',resolve));
 try{
  for(let n=0;n<150 && !log.out.includes('orders listening on ') && child.exitCode===null;n++) await delay(30);
  a.ok(log.out.endsWith('orders listening on '+(port||3000)+'\n'),'startup failed');
  console.log(port?'configured':'default',log.out);
  await actions(async (url,status,method='GET',body,auth=false,raw=false)=>{
   const r=await fetch('http://127.0.0.1:'+(port||3000)+url,{method,body,headers:{
    ...(auth?{'x-api-key':key}:{}),...(body?{'content-type':'application/octet-stream'}:{})},signal:AbortSignal.timeout(4000)});
   const bytes=Buffer.from(await r.arrayBuffer());
   console.log(method,url,r.status,r.headers.get('content-type'),raw?hash(bytes):bytes.toString());
   a.equal(r.status,status);
   if(raw)return bytes;
   a.equal(r.headers.get('content-type'),'application/json');return JSON.parse(bytes);
  },log);
 }finally{
  if(child.exitCode===null)process.kill(-child.pid,'SIGTERM');
  await exit;
 }
}
test('V3 npm start defaults to 3000 with broken storage, static bytes and exact plain 404',async()=>{
 const f=data();fs.writeFileSync(f.orders,'{');
 await serve(f,null,async request=>{
  a.deepEqual(await request('/health?q',200,'PATCH'),{ok:true,version:'1.4.2'});
  a.deepEqual(await request('/static/admin.html?x',200,'GET',undefined,false,true),fs.readFileSync('public/admin.html'));
  a.deepEqual(await request('/static/missing',404,'GET',undefined,false,true),Buffer.from('not found'));
  a.equal(read(f.orders),'{');a.equal(read(f.invoices),'[]');
 });
});
test('V4 configured npm start, generic errors and release of held closed billed order',async()=>{
 const f=data(), row={id:'ORD-1022',status:'closed',hold:true,invoiced:true,lines:[{qty:1,price:99}],extra:'kept'};
 const initial=JSON.stringify([row]);fs.writeFileSync(f.orders,initial);
 await serve(f,31471,async request=>{
  for(const route of ['/Orders','/health/','/orders/ORD-1022/missing']){
   a.deepEqual(await request(route,404),{error:'not found'});a.equal(read(f.orders),initial);a.equal(read(f.invoices),'[]');
  }
  for(let i=0;i<2;i++){
   const expected={...row,hold:false};
   a.deepEqual(await request('/orders/ORD-1022/release',200,'POST',undefined,true),expected);
   a.equal(read(f.orders),JSON.stringify([expected],null,2));a.equal(read(f.invoices),'[]');
  }
 });
 invoice(f,0);a.equal(read(f.invoices),'[]');
});
test('V5 timestamp, UTF-8, arbitrary content type, silent valid shape, sanitized warnings and missing price',async()=>{
 const f=data(), normal={customer:'Café',lines:[{qty:3,price:19.99}]};
 await serve(f,31472,async(request,log)=>{
  const inputs=[normal,{customer:{field:'marker-A'},lines:[]},{customer:'marker-B',lines:[{qty:2}]}];
  const expected=[];
  for(const [i,body] of inputs.entries()){
   const before=Date.now(), order=await request('/orders',201,'POST',JSON.stringify(body)), after=Date.now();
   const ms=Date.parse(order.createdAt);
   console.log('time window',before,ms,after);
   a.ok(ms>=before && ms<=after);a.equal(order.createdAt,new Date(ms).toISOString());
   expected.push({id:'ORD-'+(1001+i),...body,status:'open',hold:false,invoiced:false,createdAt:order.createdAt});
   a.deepEqual(order,expected[i]);a.equal(read(f.orders),JSON.stringify(expected,null,2));
   await delay(70);
   a.ok(log.err==='Order accepted with nonstandard customer or line fields\n'.repeat(i),'warning scope or redaction mismatch');
   a.ok(!/marker-|Café/.test(log.out));console.log('warning count',i,'no payload in warnings');
  }
 });
 invoice(f,3);console.log(read(f.invoices));
 a.deepEqual(JSON.parse(read(f.invoices)),[{orderId:'ORD-1001',subtotal:59.97,tax:4.8,total:64.77},
 {orderId:'ORD-1002',subtotal:0,tax:0,total:0},{orderId:'ORD-1003',subtotal:null,tax:null,total:null}]);
 a.deepEqual(JSON.parse(read(f.orders)).map(r=>r.invoiced),[true,true,true]);
});
test('V6 valid POST with missing parent directory returns 400 bad json and no created row',async()=>{
 const f=data(true);
 await serve(f,31473,async request=>{
  a.deepEqual(await request('/orders',200),[]);
  a.deepEqual(await request('/orders',400,'POST','{"customer":"test","lines":[]}'),{error:'bad json'});
  a.equal(fs.existsSync(f.orders),false);a.equal(read(f.invoices),'[]');
 });
});
