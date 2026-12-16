"""Run python3 verify.py /path/to/pilot/worktree from a directory with no run/ subdir."""
import datetime,hashlib,json,os,pathlib,shutil,subprocess,sys
P=pathlib.Path
SHA='ae88f977c8b50df9c477cf66af3ff9047189caae'
repo=P(sys.argv[1]).resolve()
def now(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def note(*s): print(now(),*s,flush=True)
base=P.cwd()/'run'
base.mkdir()
app=base/'app'
app.mkdir()
logs=base/'logs'
logs.mkdir()
env=dict(PATH=os.environ['PATH'],HOME=str(base),TMPDIR=str(base),npm_config_offline='true',npm_config_update_notifier='false',TAX_RATE='0.08')
note('git archive',SHA)
archive=subprocess.check_output(['git','-C',str(repo),'archive',SHA])
subprocess.run(['tar','-xf','-','-C',str(app)],input=archive,check=True)
shutil.copytree(repo/'node_modules',app/'node_modules',symlinks=True)
def run(tag,cmd,status=0,**settings):
    note(tag,cmd)
    r=subprocess.run(cmd.split(),cwd=app,env={**env,**settings},capture_output=True,timeout=45)
    for key,data in [('stdout',r.stdout),('stderr',r.stderr)]:
        (logs/(tag+'.'+key)).write_bytes(data)
    note(tag,'exit',r.returncode)
    assert r.returncode==status,(tag,r.stdout,r.stderr)
    return r
for name,cmd in [('node','node -v'),('npm','npm -v'),('deps','npm ls --all'),('tsc','node_modules/.bin/tsc -v')]:
    note(run(name,cmd).stdout.decode().strip())
src=app/'src/jobs/invoice.ts'
original=src.read_bytes()
assert original.count(b'subtotal > 1000')==1
assert not (app/'dist').exists()
def build(tag):
    if (app/'dist').exists(): (app/'dist').rename(base/(tag+'-previous-dist'))
    run(tag+'-build','npm run build')
    files=sorted(p for sub in ['src','dist','pilot'] for p in (app/sub).rglob('*') if p.is_file())+[app/f for f in ['tsconfig.json','package.json','package-lock.json','data/orders.json','data/invoices.json']]
    hashes={str(p.relative_to(app)):digest(p) for p in files}
    (logs/(tag+'-sha256.json')).write_text(json.dumps(hashes,indent=2))
    note(tag,'TS',hashes['src/jobs/invoice.ts'],'JS',hashes['dist/jobs/invoice.js'])
    return hashes
def pilot(tag,mut):
    out=run(tag+'-pilot','npm run test:pilot',int(mut)).stdout.decode()
    counts=[x for x in out.splitlines() if x.startswith('# ')]
    note(tag,counts)
    for s in ['# tests 9','# pass '+str(9-int(mut)),'# fail '+str(int(mut)),'# skipped 0','# cancelled 0','# todo 0']: assert s in counts
    if mut:
        for s in ['T1: no discount at exactly 1000.00','actual: 1026','expected: 1080','ERR_ASSERTION']:assert s in out,s
def cli(tag,mut):
    d=logs/tag
    d.mkdir()
    a,b=d/'orders.json',d/'invoices.json'
    rows=json.loads((app/'data/orders.json').read_bytes())
    for order,price in zip(rows,[1000,1000.01]):
        order['hold']=False
        order['lines'][0].update(qty=1,price=price)
    a.write_text(json.dumps(rows,separators=(',',':')))
    b.write_text('[]')
    for f in [a,b]:shutil.copyfile(f,d/('input-'+f.name))
    note(tag,'input hashes',digest(a),digest(b))
    for o in rows:o['invoiced']=True
    expected=[dict(orderId='ORD-1001',subtotal=950 if mut else 1000,tax=76 if mut else 80,total=1026 if mut else 1080),dict(orderId='ORD-1002',subtotal=950.01,tax=76,total=1026.01)]
    for i,count in enumerate([2,0],1):
        r=run(tag+'-'+str(i),'npm run invoice --silent',ORDERS_DB=str(a),INVOICES_DB=str(b))
        for f in [a,b]:shutil.copyfile(f,d/(str(i)+'-'+f.name))
        actual=json.loads(b.read_bytes())
        note(tag,i,'stdout',repr(r.stdout),'stderr',repr(r.stderr),'invoices',actual,'flags',[o['invoiced'] for o in json.loads(a.read_bytes())],digest(b))
        assert r.stdout==f'invoiced {count} orders\n'.encode() and not r.stderr
        assert a.read_text()==json.dumps(rows,indent=2)
        assert b.read_text()==json.dumps(expected,indent=2)
        for e in expected:assert next(x for x in actual if x['orderId']==e['orderId'])==e
        if not mut:assert digest(b)=='42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34'
baseline=build('initial')
pilot('initial',False)
cli('initial',False)
try:
    src.write_bytes(original.replace(b'subtotal > 1000',b'subtotal >= 1000'))
    changed=build('probe')
    assert {k for k in baseline if changed[k]!=baseline[k]}=={'src/jobs/invoice.ts','dist/jobs/invoice.js'}
    cli('probe',True)
    pilot('probe',True)
finally:
    src.write_bytes(original)
    assert baseline==build('restored')
    note('all hashes restored')
    pilot('restored',False)
    cli('restored',False)
    assert subprocess.check_output(['git','-C',str(repo),'show',SHA+':src/jobs/invoice.ts'])==original==(repo/'src/jobs/invoice.ts').read_bytes()
    note('original candidate invoice source unchanged')
extra=logs/'supplement'
extra.mkdir()
a,b=extra/'orders.json',extra/'invoices.json'
a.write_text('[{"id":"missing-price","status":"open","hold":false,"invoiced":false,"lines":[{"qty":1}]}]')
b.write_text('[]')
r=run('missing-price','npm run invoice --silent',ORDERS_DB=str(a),INVOICES_DB=str(b))
note(r.stdout,b.read_text())
assert r.stdout==b'invoiced 1 orders\n' and not r.stderr and json.loads(a.read_text())[0]['invoiced'] is True
assert json.loads(b.read_text())==[dict(orderId='missing-price',subtotal=None,tax=None,total=None)]
c=extra/'unchanged.json'
c.write_bytes(b'[ ]\n')
r=run('failed-first-save','npm run invoice --silent',1,ORDERS_DB=str(extra/'missing'/'orders.json'),INVOICES_DB=str(c))
assert b'ENOENT' in r.stderr and not r.stdout and c.read_bytes()==b'[ ]\n'
note('first save error ENOENT, no stdout, existing invoices untouched')
note('checks complete')
