import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const cli = join(root, 'bin/agenty-buddy.mjs');
const run = (cwd, args) => spawnSync(process.execPath, [cli, ...args], {cwd, encoding:'utf8'});
const fixture = (t) => {
  const p=mkdtempSync(join(tmpdir(),'agenty-library-test-'));
  t.after(()=>rmSync(p,{recursive:true,force:true}));
  return p;
};
test('catalog lists 45 entries; category/kind filtering works', t=>{
  const d=fixture(t);
  const all=run(d,['library','list']);
  assert.equal(all.status,0,all.stderr);assert.match(all.stdout,/45 skill\(s\)/);
  const mobile=run(d,['library','list','--category','mobile','--kind','upstream']);
  assert.match(mobile.stdout,/android-compose-performance \[upstream\]/);
  assert.doesNotMatch(mobile.stdout,/agenty-mobile-lifecycle/);
  assert.equal(existsSync(join(d,'.agents')),false);
});
test('recommend supports Turkish/English task terms and kind/limit',t=>{
  const d=fixture(t);
  const a=run(d,['library','recommend','--category','mobile','--query','android compose performans','--limit','2']);
  assert.equal(a.status,0,a.stderr);assert.match(a.stdout,/android-compose-performance/);
  assert.equal((a.stdout.match(/\[(bundled|upstream)\]/g)||[]).length,2);
  const b=run(d,['library','recommend','--category','web','--query','animasyon galeri','--kind','bundled']);
  assert.match(b.stdout,/agenty-motion-accessibility/); assert.doesNotMatch(b.stdout,/\[upstream\]/);
  const c=run(d,['library','recommend','--query','unmatchedrandomword']);
  assert.match(c.stdout,/No matching skill/);
});
test('show uses pinned upstream source and clear manual review instructions',t=>{
  const d=fixture(t);
  const r=run(d,['library','show','android-compose-performance']);
  assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/android\/skills@[0-9a-f]{40}/);
  assert.match(r.stdout,/npx skills add/);assert.match(r.stdout,/does not execute/);
  assert.equal(existsSync(join(d,'.agents')),false);
});
test('install and prompt work offline for all bundled skills',t=>{
  const d=fixture(t);
  const entries=JSON.parse(readFileSync(join(root,'library/catalog.json'),'utf8')).entries.filter(x=>x.kind==='bundled');
  assert.equal(entries.length,12);
  for (const s of entries) {
    const prompt=run(d,['library','prompt',s.id]);
    assert.equal(prompt.status,0,prompt.stderr);
    assert.equal(prompt.stdout,readFileSync(join(root,s.path,'SKILL.md'),'utf8'));
    const result=run(d,['library','install',s.id,'--agent','claude']);
    assert.equal(result.status,0,result.stderr);
    const dest=join(d,'.claude/skills',s.id);
    assert.deepEqual(readFileSync(join(dest,'SKILL.md')),readFileSync(join(root,s.path,'SKILL.md')));
    assert.ok(existsSync(join(dest,'LICENSE')));
  }
  assert.equal(existsSync(join(d,'.claude/skills/agenty-buddy')),false);
});
test('main install includes catalog but never auto-installs companions',t=>{
  const d=fixture(t);
  const r=run(d,['install','--agent','grok']);assert.equal(r.status,0,r.stderr);
  const base=join(d,'.grok/skills/agenty-buddy');
  assert.ok(existsSync(join(base,'LIBRARY.md')));
  assert.ok(existsSync(join(base,'library/catalog.json')));
  assert.equal(existsSync(join(base,'library/bundled')),false);
  assert.equal(existsSync(join(d,'.grok/skills/agenty-motion-accessibility')),false);
});
test('dry run, existing target and upstream install fail safely',t=>{
  const d=fixture(t);
  const result=run(d,['library','install','agenty-release-readiness','--agent','codex','--dry-run']);
  assert.equal(result.status,0,result.stderr);assert.equal(existsSync(join(d,'.agents')),false);
  const outside=run(d,['library','install','android-compose-performance','--agent','codex']);
  assert.notEqual(outside.status,0);assert.match(outside.stderr,/not bundled/);
  assert.equal(existsSync(join(d,'.agents')),false);
  const dest=join(d,'.agents/skills/agenty-release-readiness');
  mkdirSync(dest,{recursive:true});writeFileSync(join(dest,'SKILL.md'),'user content');
  const duplicate=run(d,['library','install','agenty-release-readiness','--agent','codex']);
  assert.notEqual(duplicate.status,0);assert.equal(readFileSync(join(dest,'SKILL.md'),'utf8'),'user content');
});
test('invalid library input is rejected without writes',t=>{
  const d=fixture(t);
  for(const args of [
    ['library','list','--category','nonexistent'],['library','recommend'],
    ['library','recommend','--query','test','--limit','0'],['library','recommend','--query','the and'],['library','prompt','../outside'],
    ['library','install','agenty-design-system','--agent','../outside'],
    ['library','show','android-adaptive','--unexpected'],['library','status','--agent','invalid','--category','skills','--kind','bundled'],['library','status','--agent','grok-bot','--scope','user'],['library','recommend','--query','test','--query','x']
  ]) assert.notEqual(run(d,args).status,0,args.join(' '));
  assert.equal(existsSync(join(d,'.agents')),false);
});
test('ready list and recommendations are explicitly prompt-ready without installation',t=>{
  const d=fixture(t);
  const list=run(d,['library','list','--ready']);
  assert.equal(list.status,0,list.stderr);assert.match(list.stdout,/12 skill\(s\)/);
  assert.match(list.stdout,/\[prompt-ready\]/);assert.doesNotMatch(list.stdout,/\[upstream\]/);
  const rec=run(d,['library','recommend','--category','web','--query','seo','--ready']);
  assert.match(rec.stdout,/agenty-seo-validation/);assert.doesNotMatch(rec.stdout,/\[upstream\]/);
  assert.equal(existsSync(join(d,'.agents')),false);
});
test('status detects present local manifest, prompt-ready entries and unknown state without writes',t=>{
  const d=fixture(t);
  const upstream=join(d,'.claude/skills/web-design-guidelines');
  mkdirSync(upstream,{recursive:true});
  writeFileSync(join(upstream,'SKILL.md'),'---\nname: web-design-guidelines\ndescription: Fixture\n---\n');
  const wrong=join(d,'.claude/skills/frontend-design');
  mkdirSync(wrong,{recursive:true});writeFileSync(join(wrong,'SKILL.md'),'---\nname: wrong-name\n---\n');
  const all=run(d,['library','status','--agent','claude','--scope','project']);
  assert.equal(all.status,0,all.stderr);
  assert.match(all.stdout,/vercel-web-design-guidelines — present-on-disk \(confirm host\)/);
  assert.match(all.stdout,/anthropic-frontend-design — local availability unknown/);
  assert.match(all.stdout,/agenty-motion-accessibility — prompt-ready \(no skill installation\)/);
  const ready=run(d,['library','status','--agent','claude','--scope','project','--ready']);
  assert.match(ready.stdout,/vercel-web-design-guidelines — present-on-disk/);
  assert.doesNotMatch(ready.stdout,/anthropic-frontend-design —/);
  assert.equal(existsSync(join(d,'.claude/skills/agenty-motion-accessibility')),false);
  assert.equal(readFileSync(join(upstream,'SKILL.md'),'utf8'),'---\nname: web-design-guidelines\ndescription: Fixture\n---\n');
});
