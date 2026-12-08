'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.join(__dirname,'..');
const demo=['DEMO','ONLY','NOT','A','REAL','SECRET'].join('-');
function inspectText(name,text) {
 const findings=[];
 const rules=[
  ['private-key material',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['provider token',/\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}/],
  ['cloud access identifier',/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ['local user path',/\/(?:Users|home)\/[^\s"'`<>]+/],
  ['local tooling installation',/\.codex\/(?:plugins|worktrees)\//],
  ['literal API credential',/\b(?:API_KEY|apiKey)\s*[:=]\s*(['"])(?!\$\()[^'"\n]+\1/]
 ];
 for(const [label,pattern] of rules)if(pattern.test(text))findings.push(name+': '+label);
 if(text.includes(demo)&&name!=='test/parity.test.js')findings.push(name+': demo key outside unchanged harness');
 if(/(?:^|\/)\.env(?:\.|$)/.test(name)&&name!=='.env.example')findings.push(name+': populated environment file may not be tracked');
 return findings;
}
function checkRepository() {
 const names=cp.execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
 const findings=[];
 for(const name of names) {
  if(!fs.existsSync(path.join(root,name)))continue;
  const data=fs.readFileSync(path.join(root,name));
  if(!data.includes(0))findings.push(...inspectText(name,data.toString('utf8')));
 }
 if(fs.existsSync(path.join(root,'Jenkinsfile')))findings.push('Jenkinsfile must be replaced');
 const workflow=fs.readFileSync(path.join(root,'.github/workflows/ci.yml'),'utf8');
 for(const forbidden of [/continue-on-error\s*:\s*true/,/\|\|\s*true/,/secrets\./,/pull_request_target/,/\b(?:scp|ssh|pm2)\b/])if(forbidden.test(workflow))findings.push('workflow has forbidden bypass/secret/deployment capability');
 const uses=[...workflow.matchAll(/uses:\s*([^\s#]+)/g)].map(m=>m[1]);
 if(uses.length!==2||!uses.every(x=>/^actions\/(?:checkout|setup-node)@[a-f0-9]{40}$/.test(x)))findings.push('workflow actions must use two immutable official refs');
 if(!/permissions:\s*\n\s+contents: read/.test(workflow)||!/persist-credentials: false/.test(workflow)||!/package-manager-cache: false/.test(workflow))findings.push('workflow must keep read-only/credential/cache settings');
 if(!/node-version-file: \.nvmrc/.test(workflow)||!/npm ci --ignore-scripts/.test(workflow)||!/npm run ci:check/.test(workflow))findings.push('workflow must run required locked Node22 checks');
 if(fs.readFileSync(path.join(root,'.nvmrc'),'utf8').trim()!=='22')findings.push('runtime must target Node22');
 const parity=cp.execFileSync('git',['hash-object','test/parity.test.js'],{cwd:root,encoding:'utf8'}).trim();
 if(parity!=='1f4e173783fbf14745723450e2a71a24f48bea95')findings.push('original parity harness changed');
 return findings;
}
if(require.main===module) {
 try {const findings=checkRepository();if(findings.length){for(const f of findings)console.error(f);process.exitCode=1;}else console.log('Bounded tracked-file policy checks passed; not an exhaustive secret/security audit.');}
 catch {console.error('Repository policy check could not complete');process.exitCode=1;}
}
module.exports={inspectText,checkRepository};
