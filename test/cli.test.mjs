import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const cli = join(root, 'bin/agenty-buddy.mjs');
const run = (cwd, args, env = process.env) => spawnSync(process.execPath, [cli, ...args], {cwd, env, encoding: 'utf8'});
const fixture = (t) => {
  const path = mkdtempSync(join(tmpdir(), 'agenty-cli-test-'));
  // Only test-created directories, never a user's existing skill.
  t.after(() => rmSync(path, {recursive: true, force: true}));
  return path;
};
test('version, list, help, and portable prompt work without installation', t => {
  const dir = fixture(t);
  assert.equal(run(dir, ['--version']).stdout.trim(), '1.1.0');
  assert.match(run(dir, ['list']).stdout, /grok-bot: bot\/skills\/agenty-buddy/);
  assert.match(run(dir, ['--help']).stdout, /--dry-run/);
  assert.equal(run(dir, ['prompt']).stdout, readFileSync(join(root, 'PORTABLE-PROMPT.md'), 'utf8'));
  assert.equal(existsSync(join(dir, '.agents')), false);
});
for (const [agent, base] of Object.entries({
  agents: '.agents/skills', codex: '.agents/skills', claude: '.claude/skills',
  grok: '.grok/skills', 'grok-window': '.agents/skills', 'grok-bot':'bot/skills',
  gemini: '.gemini/skills', copilot: '.github/skills', cursor: '.cursor/skills'
})) {
  test(`correct installation for ${agent}`, t => {
    const dir = fixture(t);
    const r = run(dir, ['install', '--agent', agent]);
    assert.equal(r.status, 0, r.stderr);
    const installed = join(dir, base, 'agenty-buddy');
    for (const name of ['SKILL.md','PORTABLE-PROMPT.md','references/application.md',
      'agents/openai.yaml','examples/scenarios.md','scripts/export_prompt.py','LIBRARY.md','library/catalog.json']) {
      assert.deepEqual(readFileSync(join(installed,name)), readFileSync(join(root,name)));
    }
  });
}
test('dry run leaves project unchanged; invalid arguments fail', t => {
  const dir = fixture(t);
  assert.equal(run(dir,['install','--agent','claude','--dry-run']).status,0);
  assert.equal(existsSync(join(dir,'.claude')),false);
  for(const args of [
    ['install'], ['install','--agent','../outside'], ['install','--agent','codex','--scope','bad'],
    ['install','--agent','grok-bot','--scope','user'], ['install','--agent','codex','--agent','claude'],
    ['install','--agent','codex','--force'], ['prompt','unexpected']
  ]) assert.notEqual(run(dir,args).status,0,args.join(' '));
  assert.equal(existsSync(join(dir,'.agents')),false);
});
test('never overwrite a preexisting skill', t => {
  const dir=fixture(t), skill=join(dir,'.agents/skills/agenty-buddy');
  mkdirSync(skill,{recursive:true});
  writeFileSync(join(skill,'SKILL.md'),'owner file');
  const r=run(dir,['install','--agent','codex']);
  assert.notEqual(r.status,0);
  assert.equal(readFileSync(join(skill,'SKILL.md'),'utf8'),'owner file');
});
test('user scope uses only fixture home', t => {
  const dir=fixture(t), home=join(dir,'home'), project=join(dir,'project');
  mkdirSync(home);mkdirSync(project);
  const r=run(project,['install','--agent','claude','--scope','user'],{...process.env,HOME:home,USERPROFILE:home});
  assert.equal(r.status,0,r.stderr);
  assert.ok(existsSync(join(home,'.claude/skills/agenty-buddy/SKILL.md')));
  assert.equal(existsSync(join(project,'.claude')),false);
});
test('reject symlinked skill-parent directories', t => {
  const dir=fixture(t), outside=join(dir,'elsewhere'), project=join(dir,'project');
  mkdirSync(outside);mkdirSync(project);
  try { symlinkSync(outside,join(project,'.agents'),process.platform==='win32'?'junction':'dir'); }
  catch (err) { t.skip('Symlinks unavailable on this test system'); return; }
  assert.notEqual(run(project,['install','--agent','codex']).status,0);
  assert.equal(existsSync(join(outside,'skills')),false);
});
