'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),crypto=require('node:crypto');
const {launch,observe}=require('../support/api-scenarios.cjs');
const {copyRuntime}=require('../support/invoice-scenarios.cjs');
const baseline=require('./fixtures/api-baseline.json');
const root=path.join(__dirname,'..');
const freshKey=()=>crypto.randomBytes(24).toString('hex');
for(const entry of ['server.js','dist/server.js']) {
  test('preserved baseline HTTP sequence via '+entry,async()=>{
    const result=await observe(root,freshKey(),entry);assert.deepStrictEqual(result,baseline.result);
  });
}
test('validation, exact boundary, no-write rejection and extra fields',async()=>{
 const s=await launch(root,{key:freshKey(),entry:'dist/server.js'});
 try {
  const before=fs.readFileSync(s.orders,'utf8');
  const invalid=[null,[],false,{}, {customer:' '},{customer:5},{customer:'X',lines:null},{customer:'X',lines:false},{customer:'X',lines:{}},
   {customer:'X',lines:[null]}, {customer:'X',lines:[{sku:' ',qty:1,price:1}]}, {customer:'X',lines:[{sku:'A',qty:'1',price:1}]},
   {customer:'X',lines:[{sku:'A',qty:0,price:1}]},{customer:'X',lines:[{sku:'A',qty:-1,price:1}]},{customer:'X',lines:[{sku:'A',qty:1,price:-1}]},
   {customer:'X',lines:[{sku:'A',qty:1,price:'1'}]}, {customer:'X',lines:[{sku:'A',qty:1e308,price:1e308}]}];
  for(const value of invalid) {
   const r=await s.request('POST','/orders',JSON.stringify(value));assert.deepStrictEqual(r,{status:400,type:'application/json',text:'{"error":"invalid order"}'});
   assert.equal(fs.readFileSync(s.orders,'utf8'),before);
  }
  let r=await s.request('POST','/orders','');assert.equal(r.status,400);assert.equal(r.text,'{"error":"invalid order"}');
  r=await s.request('POST','/orders','{bad');assert.equal(r.status,400);assert.equal(r.text,'{"error":"bad json"}');
  assert.equal(fs.readFileSync(s.orders,'utf8'),before);
  const ordinary={customer:' Keep ',lines:[{sku:' A ',qty:0.5,price:0,extra:{kept:true}}],ignored:'discard'};
  const requestedAt=Date.now();r=await s.request('POST','/orders',JSON.stringify(ordinary),'', 'text/plain');const completedAt=Date.now();assert.equal(r.status,201);
  const created=JSON.parse(r.text);assert.ok(Date.parse(created.createdAt)>=requestedAt&&Date.parse(created.createdAt)<=completedAt);assert.equal(created.customer,ordinary.customer);assert.deepStrictEqual(created.lines,ordinary.lines);assert.equal('ignored' in created,false);
  r=await s.request('POST','/orders',{customer:'No lines'});assert.equal(r.status,201);assert.deepStrictEqual(JSON.parse(r.text).lines,[]);
  const boundary=JSON.stringify({customer:'B',padding:''});const exact=boundary.replace('"padding":""','"padding":"'+'x'.repeat(1048576-Buffer.byteLength(boundary))+'"');
  assert.equal(Buffer.byteLength(exact),1048576);r=await s.request('POST','/orders',exact);assert.equal(r.status,201);
  const state=fs.readFileSync(s.orders,'utf8');r=await s.request('POST','/orders',exact+' ');assert.deepStrictEqual(r,{status:413,type:'application/json',text:'{"error":"payload too large"}'});assert.equal(fs.readFileSync(s.orders,'utf8'),state);
  r=await s.request('GET','/health');assert.equal(r.status,200);assert.equal(s.getStderr(),'');
 } finally {await s.close();}
});
test('custom-key precedence, repeated actions, invoiced release and response state',async()=>{
 const key=freshKey();const s=await launch(root,{key,ordersText:JSON.stringify([{id:'ORD-1001',status:'closed',hold:false,invoiced:true,lines:[]}])});
 try {
  let r=await s.request('POST','/orders/missing/hold',undefined,freshKey());assert.equal(r.status,404);assert.equal(r.text,'{"error":"order not found"}');
  r=await s.request('POST','/orders/ORD-1001/hold',undefined,freshKey());assert.equal(r.status,401);
  r=await s.request('POST','/orders/ORD-1001/hold',undefined,key);assert.equal(r.status,409);
  for(let i=0;i<2;i++){r=await s.request('POST','/orders/ORD-1001/release/tail',undefined,key);assert.equal(r.status,200);assert.equal(JSON.parse(r.text).hold,false);}
  r=await s.request('POST','/orders/ORD-1001/release');assert.equal(r.status,401);
 } finally {await s.close();}
});
test('static asset bytes retained; other paths never expose files',async()=>{
 const s=await launch(root,{key:freshKey()});
 try {
  for(const method of ['GET','POST','HEAD']) {const r=await s.request(method,'/static/admin.html');assert.equal(r.status,200);assert.equal(r.type,null);assert.equal(r.text,method==='HEAD'?'':fs.readFileSync(path.join(root,'public/admin.html'),'utf8'));}
  for(const p of ['/static/nope','/static/../config.js','/static/%2e%2e/config.js','/static/%ZZ','/static/admin.html/extra','/static/%2fetc/passwd']) {
   const r=await s.request('GET',p);assert.deepStrictEqual(r,{status:404,type:null,text:'not found'});
  }
  assert.equal((await s.request('GET','/health')).status,200);
 } finally {await s.close();}
});
for(const entry of ['server.js','dist/server.js']) {
 for(const mode of ['defaultPaths','relativeOverrides']) test(entry+' '+mode+' uses isolated configured data',async()=>{
  const s=await launch(root,{key:freshKey(),entry,[mode]:true});
  try {const r=await s.request('POST','/orders',{customer:'X'});assert.equal(r.status,201);assert.equal(JSON.parse(fs.readFileSync(s.orders,'utf8'))[0].id,'ORD-1001');assert.equal(fs.existsSync(path.join(s.app,'dist/data')),false);} finally {await s.close();}
 });
 test(entry+' missing/empty key exits before listening; import remains silent',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'api-start-'));
  try {
   copyRuntime(root,dir);fs.copyFileSync(path.join(root,'server.js'),path.join(dir,'server.js'));fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
   for(const key of [undefined,'']) {
    const env={...process.env,PORT:'0'};if(key===undefined)delete env.API_KEY;else env.API_KEY=key;
    let r=cp.spawnSync(process.execPath,[path.join(dir,entry)],{cwd:dir,env,encoding:'utf8',timeout:3000});assert.equal(r.status,1);assert.equal(r.stdout,'');assert.equal(r.stderr,'configuration error: API_KEY is required\n');
    r=cp.spawnSync(process.execPath,['-e','require('+JSON.stringify(path.join(dir,entry))+')'],{cwd:dir,env,encoding:'utf8',timeout:3000});assert.equal(r.status,0);assert.equal(r.stdout,'');assert.equal(r.stderr,'');assert.equal(fs.existsSync(path.join(dir,'data')),false);
    const guarded='const s=require('+JSON.stringify(path.join(dir,entry))+');s.listen(0,()=>console.log("unexpected listening"))';
    r=cp.spawnSync(process.execPath,['-e',guarded],{cwd:dir,env,encoding:'utf8',timeout:3000});assert.equal(r.status,1);assert.equal(r.stdout,'');assert.equal(r.stderr,'configuration error: API_KEY is required\n');
   }
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
 });
}
test('store failures become bounded JSON500 without a path or accidental write',async()=>{
 const s=await launch(root,{key:freshKey(),ordersText:'{corrupt'});
 try {let r=await s.request('GET','/orders');assert.deepStrictEqual(r,{status:500,type:'application/json',text:'{"error":"internal error"}'});
  fs.writeFileSync(s.orders,'[]');fs.rmSync(s.orders);fs.mkdirSync(s.orders);
  r=await s.request('POST','/orders',{customer:'X'});assert.equal(r.status,500);assert.equal(r.text,'{"error":"internal error"}');assert.equal(s.getStderr(),'');
 } finally {await s.close();}
});

test('validation is pure on frozen input and rejects finite-value overflow',()=>{
 const {validateOrder}=require('../dist/validation');
 const line=Object.freeze({sku:'A',qty:1.5,price:1000.33,extra:'keep'});const lines=Object.freeze([line]);const input=Object.freeze({customer:' Exact ',lines});
 const before=JSON.stringify(input);assert.ok(validateOrder(input));assert.equal(JSON.stringify(input),before);
 assert.equal(validateOrder({customer:'X',lines:[{sku:'A',qty:1,price:1e306},{sku:'B',qty:1,price:1e306}]}),null);
});
test('save error is JSON500, not bad JSON, and performs no write',async()=>{
 const s=await launch(root,{key:freshKey(),failSave:true});
 try {const before=fs.readFileSync(s.orders,'utf8');const r=await s.request('POST','/orders',{customer:'X'});
  assert.deepStrictEqual(r,{status:500,type:'application/json',text:'{"error":"internal error"}'});assert.equal(fs.readFileSync(s.orders,'utf8'),before);assert.equal(s.getStderr(),'');
 } finally {await s.close();}
});
test('aborted body leaves state unchanged and server responsive',async()=>{
 const http=require('node:http');const s=await launch(root,{key:freshKey()});
 try {const before=fs.readFileSync(s.orders,'utf8');await new Promise(resolve=>{
  const req=http.request({host:'127.0.0.1',port:s.port,path:'/orders',method:'POST',headers:{'content-length':'10000'}},()=>{});
  req.on('error',()=>{});req.on('close',resolve);req.flushHeaders();req.write('{"customer":"partial');setTimeout(()=>req.destroy(),30);
 });assert.equal((await s.request('GET','/health')).status,200);assert.equal(fs.readFileSync(s.orders,'utf8'),before);assert.equal(s.getStderr(),'');
 } finally {await s.close();}
});

test('static file and directory symlinks cannot expose outside bytes',async()=>{
 const s=await launch(root,{key:freshKey()});
 try {
  const asset=path.join(s.app,'public/admin.html');const retained=path.join(s.app,'public/retained.html');const outside=path.join(s.cwd,'outside.txt');fs.writeFileSync(outside,'outside sentinel');
  fs.renameSync(asset,retained);fs.symlinkSync(outside,asset);
  let r=await s.request('GET','/static/admin.html');assert.deepStrictEqual(r,{status:404,type:null,text:'not found'});
  fs.unlinkSync(asset);fs.renameSync(retained,asset);
  const original=path.join(s.cwd,'outside-public');fs.renameSync(path.join(s.app,'public'),original);fs.symlinkSync(original,path.join(s.app,'public'),'dir');
  r=await s.request('GET','/static/admin.html');assert.deepStrictEqual(r,{status:404,type:null,text:'not found'});
  assert.equal((await s.request('GET','/health')).status,200);assert.equal(s.getStderr(),'');
 } finally {await s.close();}
});
