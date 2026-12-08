from pathlib import Path
import hashlib,subprocess,json,datetime,shutil,sys
root=Path(sys.argv[1]);repo=Path(sys.argv[2]);sha='840ce044c0fda0b171820d13c7c27fa76859158f'
print('STATIC/MANIFEST START',datetime.datetime.now(datetime.timezone.utc).isoformat())
rows=[]
for line in subprocess.check_output(['git','ls-tree','-r',sha],cwd=repo,text=True).splitlines():
 meta,name=line.split('\t');expected=subprocess.check_output(['git','show',sha+':'+name],cwd=repo);actual=(root/name).read_bytes();assert expected==actual,name;rows.append({'file':name,'gitBlob':meta.split()[-1],'sha256':hashlib.sha256(actual).hexdigest()})
print('S1 all',len(rows),'tracked files exactly match accepted candidate Git objects')
for name in ['test/parity.test.js','public/admin.html','data/orders.json','data/invoices.json']:
 expected=subprocess.check_output(['git','show','6068ea38722178b7ddae5ccffa89602c06ec437a:'+name],cwd=repo);assert expected==(root/name).read_bytes();print('S1 unchanged baseline bytes',name)
for name,target in [('server.js','./dist/server'),('jobs/invoice.js','../dist/jobs/invoice'),('lib/store.js','../dist/lib/store'),('config.js','./dist/config')]:
 text=(root/name).read_text();assert target in text;assert len(text.splitlines())<=5;print('S1 thin wrapper',name)
config=(root/'src/config.ts').read_text();assert 'process.env.API_KEY' in config;assert 'taxRate: 0.08' in config
job=(root/'src/jobs/invoice.ts').read_text();assert 'validation' not in job and 'apiKey' not in job and 'API_KEY' not in job;print('S1 invoice has no API validation/key dependency')
example=(root/'.env.example').read_text();assert all(not line.split('=',1)[1] for line in example.splitlines() if '=' in line and not line.startswith('#'));print('S1 empty environment placeholders')
w=(root/'.github/workflows/ci.yml').read_text();assert not (root/'Jenkinsfile').exists();assert 'contents: read' in w and 'persist-credentials: false' in w and 'package-manager-cache: false' in w;assert 'npm ci --ignore-scripts' in w and 'npm run ci:check' in w;assert "branches: [main, 'codemod/**']" in w;assert 'node-version-file: .nvmrc' in w
for forbidden in ['continue-on-error','|| true','secrets.','pull_request_target','scp','ssh','pm2','schedule:','permissions: write']:assert forbidden not in w
for pinned in ['actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1','actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce']:assert pinned in w
assert (root/'.nvmrc').read_text().strip()=='22';print('S2 actual check-only minimal-permission immutable workflow inspected; no bypass/deploy/schedule')
for f in ['README.md','docs/HANDOVER.md']:
 text=(root/f).read_text();assert 'npm run ci:check' in text;assert 'API_KEY' in text;assert 'finance' in text.lower();assert 'concurrency' in text or 'concurrent-writer' in text;print('S2 handover commands/config/operational limits',f)
manifest={'candidate':sha,'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'tracked':rows,'compiled':{str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted((root/'dist').rglob('*.js'))}}
Path(sys.argv[3]).write_text(json.dumps(manifest,indent=2)+'\n')
print('TRACKED AND COMPILED MANIFEST\n'+json.dumps(manifest,indent=2))
print('RESOLVED PACKAGES')
for name in ['typescript','express','@types/node','@types/express']:
 package=json.loads((root/'node_modules'/name/'package.json').read_text());print(name,package['version'])
print('STATIC/MANIFEST END',datetime.datetime.now(datetime.timezone.utc).isoformat())
