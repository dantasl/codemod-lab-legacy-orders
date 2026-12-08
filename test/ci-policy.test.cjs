'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {runChecks,stages}=require('../scripts/ci-check.cjs');
const {inspectText}=require('../scripts/check-repository-policy.cjs');
test('CI pipeline stops on each failed stage instead of masking failures',()=>{
 for(let fail=0;fail<stages.length;fail++) {
  let calls=0;
  const result=runChecks({write:()=>{},run:()=>({status:calls++===fail?7:0})});
  assert.equal(result,1);assert.equal(calls,fail+1);
 }
});
test('CI pipeline fails closed on spawn error, signal and missing result',()=>{
 for(const result of [{status:null,error:new Error('synthetic spawn failure')},{status:0,signal:'SIGTERM'},undefined]) {
  let calls=0;assert.equal(runChecks({write:()=>{},run:()=>{calls++;return result;}}),1);assert.equal(calls,1);
 }
 assert.equal(runChecks({write:()=>{},run:()=>{throw new Error('synthetic')}}),1);
});
test('CI uses compiled commands and an unlogged ephemeral key rather than an inherited service key',()=>{
 let calls=0;const messages=[];let first;
 const result=runChecks({env:{API_KEY:require('node:crypto').randomBytes(24).toString('hex')},write:s=>messages.push(s),run:(command,args,options)=>{
  calls++;assert.equal(options.shell,false);assert.equal(options.env.API_KEY,undefined);assert.equal(options.env.SERVER_CMD,'node dist/server.js');assert.equal(options.env.JOB_CMD,'node dist/jobs/invoice.js');
  assert.match(options.env.API_KEY_UNDER_TEST,/^[a-f0-9]{64}$/);first=options.env.API_KEY_UNDER_TEST;return{status:0};
 }});
 assert.equal(result,0);assert.equal(calls,stages.length);assert.equal(messages.join('\n').includes(first),false);
});
test('bounded policy detects injected credential shapes, local paths and tracked env files',()=>{
 const cases=[['sample.cjs','const k="gh'+'p_'+'a'.repeat(30)+'";'],['sample.cjs','const api'+'Key="synthetic-for-control";'],['note.md','/'+'Users'+'/synthetic/private'],['.env','API'+'_KEY=']];
 for(const [name,text] of cases)assert.ok(inspectText(name,text).length>0);
 assert.deepStrictEqual(inspectText('.env.example','API'+'_KEY=\n'),[]);
 assert.deepStrictEqual(inspectText('src/example.ts','const api'+'Key = process.env.API_KEY;'),[]);
});
