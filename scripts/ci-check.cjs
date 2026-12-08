'use strict';
const cp=require('node:child_process'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const stages=[
 ['typecheck','npm',['run','typecheck']],
 ['build','npm',['run','build']],
 ['repository policy','npm',['run','check:policy']],
 ['target tests','npm',['test']],
 ['API assertion controls',process.execPath,['scripts/probe-api-comparison.cjs']],
 ['invoice assertion controls',process.execPath,['scripts/probe-invoice-comparison.cjs']]
];
function runChecks({run=(command,args,options)=>cp.spawnSync(command,args,options),env=process.env,write=console.log}={}) {
 if(Number(process.versions.node.split('.')[0])!==22){write('Node22 is required for this check pipeline');return 1;}
 const childEnv={...env,SERVER_CMD:'node dist/server.js',JOB_CMD:'node dist/jobs/invoice.js',API_KEY_UNDER_TEST:crypto.randomBytes(32).toString('hex')};
 delete childEnv.API_KEY;
 for(const [label,command,args] of stages) {
  write('[check] '+label);
  if(label==='target tests')write('SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test (ephemeral fixture key supplied without logging)');
  let result;
  try {result=run(command,args,{cwd:root,env:childEnv,stdio:'inherit',shell:false});}catch {write('[failed] '+label);return 1;}
  if(!result||result.error||result.signal||result.status!==0){write('[failed] '+label);return 1;}
 }
 write('All required check stages passed. No deployment performed.');return 0;
}
if(require.main===module)process.exitCode=runChecks();
module.exports={runChecks,stages};
