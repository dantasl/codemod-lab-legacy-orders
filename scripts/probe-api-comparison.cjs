'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {copyRuntime}=require('../support/invoice-scenarios.cjs');
const {observe,launch}=require('../support/api-scenarios.cjs');
const expected=require('../test/fixtures/api-baseline.json');
(async()=>{
 const root=path.join(__dirname,'..'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'api-control-'));
 try {
  copyRuntime(root,dir);fs.copyFileSync(path.join(root,'server.js'),path.join(dir,'server.js'));fs.cpSync(path.join(root,'public'),path.join(dir,'public'),{recursive:true});fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
  const file=path.join(dir,'dist/server.js'),original=fs.readFileSync(file,'utf8');
  const changed=original.replace('send(res, 200, { ok: true','send(res, 201, { ok: true');assert.notEqual(changed,original);fs.writeFileSync(file,changed);
  const observed=await observe(dir,crypto.randomBytes(24).toString('hex'));assert.equal(observed.responses[0].status,201);
  assert.throws(()=>assert.deepStrictEqual(observed,expected.result),assert.AssertionError);
  console.log('Expected control: executing health-status regression rejected by baseline API comparison.');
  fs.writeFileSync(file,original);
  const validation=path.join(dir,'dist/validation.js'),clean=fs.readFileSync(validation,'utf8');
  const permissive=clean.replace('value.trim().length > 0','value.length >= 0');assert.notEqual(permissive,clean);fs.writeFileSync(validation,permissive);
  const s=await launch(dir,{key:crypto.randomBytes(24).toString('hex')});
  try {const response=await s.request('POST','/orders',{customer:' '});assert.equal(response.status,201);assert.throws(()=>assert.equal(response.status,400),assert.AssertionError);}
  finally {await s.close();}
  console.log('Expected control: executing whitespace-validation regression rejected by target-policy assertion.');
 } finally {fs.rmSync(dir,{recursive:true,force:true});}
})().catch(()=>{console.error('API comparison control failed');process.exitCode=1;});
