'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process');
const {observe}=require('../support/api-scenarios.cjs');
const baseline='6068ea38722178b7ddae5ccffa89602c06ec437a';
(async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'api-source-'));
  try {
    for(const name of ['server.js','config.js','lib/store.js','jobs/invoice.js','public/admin.html']) {
      fs.mkdirSync(path.dirname(path.join(dir,name)),{recursive:true});fs.writeFileSync(path.join(dir,name),cp.execFileSync('git',['show',baseline+':'+name]));
    }
    const key=require(path.join(dir,'config.js')).apiKey;
    const result=await observe(dir,key);
    fs.writeFileSync(path.join(__dirname,'../test/fixtures/api-baseline.json'),JSON.stringify({baseline,runtime:process.version,result},null,2)+'\n');
    console.log('Captured '+result.responses.length+' baseline HTTP steps; only generated timestamps normalized.');
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
})().catch(()=>{console.error('Baseline API capture failed');process.exitCode=1;});
