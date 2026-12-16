'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {createHash}=require('node:crypto'), {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'), app=path.join(root,'app'), fixtures=path.join(root,'fixtures');
const read=f=>fs.readFileSync(path.join(app,f));
const hash=b=>createHash('sha256').update(b).digest('hex');
const now=()=>new Date().toISOString();
const stage=process.argv[2];
const env={PATH:process.env.PATH,HOME:process.env.HOME,npm_config_offline:'true',npm_config_update_notifier:'false',
  npm_config_logs_dir:path.join(fixtures,'logs'),TAX_RATE:'0.08',SERVER_CMD:'node dist/server.js',JOB_CMD:'node dist/jobs/invoice.js',
  TMPDIR:fs.mkdtempSync(path.join(fixtures,stage+'-'))};
const manifest=fs.readFileSync(path.join(__dirname,'candidate.txt'),'utf8').trimEnd().split('\n');
function identity(){
 for (const line of manifest){
  const [metadata,f]=line.split('\t'), bytes=read(f);
  const id=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.equal(id,metadata.split(' ')[2],f);
 }
 console.log(now(),'All',manifest.length,'tracked files match git blobs at 5092765ee7abbe62d8c9677ad6e5a6bb85546e7f');
}
function exec(cmd,args,status=0){
 const start=Date.now();
 console.log(now(),cmd,...args);
 const r=spawnSync(cmd,args,{cwd:app,env,timeout:90000,encoding:'utf8'});
 process.stdout.write(r.stdout||''); process.stdout.write(r.stderr||'');
 console.log(now(),'exit',r.status,'signal',r.signal,'elapsed_ms',Date.now()-start);
 assert.ifError(r.error); assert.equal(r.signal,null); assert.equal(r.status,status);
 return r.stdout;
}
function npm(cmd,status){return exec('npm',cmd.split(' '),status)}
function suites(){
 for(const [cmd,n] of [['run test:pilot',9],['run test:api',7],['test',5]]){
  const log=npm(cmd);
  assert.ok(log.includes('# tests '+n+'\n') && log.includes('# pass '+n+'\n') && log.includes('# fail 0\n') && log.includes('# skipped 0\n') && log.includes('# todo 0\n'));
 }
 const [d]=fs.readdirSync(env.TMPDIR).filter(d=>/^orders-/.test(d));
 const o=fs.readFileSync(path.join(env.TMPDIR,d,'orders.json'),'utf8');
 const b=fs.readFileSync(path.join(env.TMPDIR,d,'invoices.json'));
 console.log('H post-state',o,'\nH invoices bytes',b.length,'sha256',hash(b),'\n'+b);
 assert.equal(b.length,191);assert.equal(hash(b),'16a8d6c6f773ddf14ce5565ccc415e50d47c5e3291e48978569e1afb93289ee1');
 assert.deepEqual(JSON.parse(o).map(r=>[r.id,r.status,r.hold,r.invoiced]),[['ORD-1001','open',false,true],['ORD-1002','open',false,true]]);
}
function dist(){
 const files=['config.js','jobs/invoice.js','lib/store.js','server.js'];
 const out=files.map(f=>[f,hash(read('dist/'+f))]);
 console.log('compiled sha256',out);
 return out;
}
console.log(now(),stage,app,process.execPath,process.version,process.platform,process.arch,require('node:os').release(),env.TMPDIR);
identity();
assert.equal(process.version,'v22.23.2'); assert.equal(npm('--version').trim(),'10.9.8');
if(stage==='clean'){
 assert.ok(!fs.existsSync(path.join(app,'dist')) && !fs.existsSync(path.join(app,'node_modules')));
 npm('ci --ignore-scripts');
 npm('ls --depth=0');
 for(const [name,version] of Object.entries({'express':'5.3.0','typescript':'5.9.3','@types/express':'5.0.6','@types/node':'22.20.7'})){
  assert.equal(JSON.parse(read('node_modules/'+name+'/package.json')).version,version);
 }
 assert.equal(JSON.parse(read('tsconfig.json')).compilerOptions.strict,true);
 const workflow=JSON.parse(exec('/usr/bin/ruby',['-ryaml','-rjson','-e','puts JSON.generate(YAML.safe_load(File.read(".github/workflows/orders.yml")))']));
 assert.deepEqual(workflow.on,['push','pull_request']);
 assert.deepEqual(workflow.permissions,{contents:'read'});
 assert.deepEqual(Object.keys(workflow.jobs),['check']);
 assert.deepEqual(workflow.jobs.check,{'runs-on':'ubuntu-latest','timeout-minutes':10,
  env:{SERVER_CMD:env.SERVER_CMD,JOB_CMD:env.JOB_CMD,TAX_RATE:'0.08'},
  steps:[{uses:'actions/checkout@v4',with:{'persist-credentials':false}},{uses:'actions/setup-node@v4',with:{'node-version':'22'}},
   ...['npm ci --ignore-scripts','npm run build','npm run test:pilot','npm run test:api','npm test'].map(run=>({run}))]});
 npm('run build');dist();suites();
}else if(stage==='control'){
 const file='src/jobs/invoice.ts', before=read(file), compiled=dist(), text=before.toString();
 assert.equal(text.split('subtotal > 1000').length,2);
 try{
  fs.writeFileSync(path.join(app,file),text.replace('subtotal > 1000','subtotal >= 1000'));
  console.log('strict to inclusive sha256',hash(before),hash(read(file)));
  npm('run build');assert.notDeepEqual(dist(),compiled);
  const log=npm('run test:pilot',1);
  assert.match(log,/not ok 1 - T1\/T2/); assert.match(log,/T1: no discount/);
  assert.match(log,/actual: 1026/);assert.match(log,/expected: 1080/);
  assert.match(log,/# fail 1\n/);
 }finally{
  fs.writeFileSync(path.join(app,file),before);identity();
  fs.renameSync(path.join(app,'dist'),path.join(env.TMPDIR,'mutant-dist'));
  npm('run build'); assert.deepEqual(dist(),compiled);
 }
 suites();
}else if(stage==='supplement'){
 const out=exec(process.execPath,['--test',path.join(__dirname,'additional.cjs')]);assert.match(out,/# fail 0\n/);
}else throw new Error('invalid stage');
identity(); console.log(now(),stage,'complete');
