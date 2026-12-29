#!/usr/bin/env node
import { copyFileSync, constants, lstatSync, mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { libraryCommand } from './library.mjs';

const sourceRoot = fileURLToPath(new URL('../', import.meta.url));
const pkg = JSON.parse(readFileSync(join(sourceRoot, 'package.json'), 'utf8'));
const skillName = 'agenty-buddy';
const agents = Object.freeze({
  agents: { project: '.agents/skills', user: '.agents/skills' },
  codex: { project: '.agents/skills', user: '.agents/skills' },
  claude: { project: '.claude/skills', user: '.claude/skills' },
  grok: { project: '.grok/skills', user: '.grok/skills' },
  'grok-window': { project: '.agents/skills', user: '.agents/skills' },
  'grok-bot': { project: 'bot/skills' },
  gemini: { project: '.gemini/skills', user: '.gemini/skills' },
  copilot: { project: '.github/skills', user: '.agents/skills' },
  cursor: { project: '.cursor/skills', user: '.cursor/skills' },
});
const skillFiles = [
  'SKILL.md', 'LICENSE', 'COMPATIBILITY.md', 'PORTABLE-PROMPT.md', 'LIBRARY.md', 'library/catalog.json',
  'agents/openai.yaml', 'references/application.md', 'references/web-design.md',
  'references/model-routing.md', 'examples/scenarios.md', 'scripts/export_prompt.py',
];

function usage() {
  return `Agenty Buddy v${pkg.version}
Usage:
  agenty-buddy list
  agenty-buddy prompt
  agenty-buddy install --agent <name> [--scope project|user] [--dry-run]
  agenty-buddy --version
  agenty-buddy library help

Agents: ${Object.keys(agents).join(', ')}
Defaults: project scope; --agent is required. Install only copies the
bundled skill files. Existing skills are never overwritten. No model
calls, credentials, extra dependencies, or network requests are made
by this CLI. Use the host's skill discovery/invocation mechanism.
Use "prompt" for plain-chat or custom agents without native skill support.`;
}

function exists(path) {
  try { return lstatSync(path); }
  catch (err) { if (err.code === 'ENOENT') return null; throw err; }
}

function inside(base, target) {
  const rel = relative(base, target);
  return rel !== '' && rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel);
}

function targetPath(agent, scope, name = skillName) {
  if (!Object.hasOwn(agents, agent)) throw new Error('Unknown agent: ' + agent);
  const path = agents[agent][scope];
  if (!path) throw new Error(`Scope ${scope} is not supported for ${agent}`);
  const base = realpathSync(scope === 'user' ? homedir() : process.cwd());
  const segments = path.split('/');
  const target = resolve(base, ...segments, name);
  if (!inside(base, target)) throw new Error('Installation target escaped scope');
  return { base, segments, target };
}

// Refuse links in existing path components; only create directories
// beneath the verified project/home root. Dry runs never create anything.
function verifyParents(base, segments, create) {
  let current = base;
  for (const segment of segments) {
    current = join(current, segment);
    if (!inside(base, current)) throw new Error('Target escaped installation scope');
    const stat = exists(current);
    if (stat) {
      if (stat.isSymbolicLink() || !stat.isDirectory())
        throw new Error('Expected an ordinary directory: ' + current);
      if (!inside(base, realpathSync(current)))
        throw new Error('Directory resolves outside installation scope: ' + current);
    } else if (create) {
      mkdirSync(current);
    } else {
      break;
    }
  }
}

// Read only the known skill manifest at the selected host path. Do not follow
// symlinked directories or claim activation from filesystem presence.
function probeInstalled(entry, agent, scope) {
  if (!Object.hasOwn(agents,agent)) throw new Error('Unknown agent: '+agent);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.skillName)) throw new Error('Invalid catalog skill name');
  const scopes=scope==='both'?['project','user'].filter(s=>Object.hasOwn(agents[agent],s)):[scope];
  return scopes.map(s=>{
    if(!Object.hasOwn(agents[agent],s)) throw new Error('Scope '+s+' is not supported for '+agent);
    try {
      const {base,segments,target}=targetPath(agent,s,entry.skillName);
      verifyParents(base,segments,false);
      const dir=exists(target);
      if(!dir) return {scope:s,state:'absent'};
      if(dir.isSymbolicLink() || !dir.isDirectory() || !inside(base,realpathSync(target))) return {scope:s,state:'unknown'};
      const f=join(target,'SKILL.md'), st=exists(f);
      if(!st || !st.isFile() || st.isSymbolicLink() || st.size>1024*1024) return {scope:s,state:'unknown'};
      const txt=readFileSync(f,'utf8');
      const front=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(txt);
      const name=front?.[1].match(/^name:\s*["']?([a-z0-9-]+)["']?\s*$/m)?.[1];
      return {scope:s,state:name===entry.skillName?'present':'unknown'};
    } catch { return {scope:s,state:'unknown'}; }
  });
}

function parseInstall(args) {
  const options = { scope: 'project', dryRun: false };
  const seen = new Set();
  for (let i = 0; i < args.length; i++) {
    const key = args[i];
    if (seen.has(key)) throw new Error('Repeated option: ' + key);
    seen.add(key);
    if (key === '--dry-run') options.dryRun = true;
    else if (key === '--agent' || key === '--scope') {
      const value = args[++i];
      if (!value || value.startsWith('--')) throw new Error('Missing value for ' + key);
      options[key.slice(2)] = value;
    } else throw new Error('Unknown option: ' + key);
  }
  if (!options.agent) throw new Error('Use --agent <name>');
  if (!['project', 'user'].includes(options.scope)) throw new Error('Invalid scope: ' + options.scope);
  return options;
}

function install(args, name = skillName, source = sourceRoot, files = skillFiles) {
  const { agent, scope, dryRun } = parseInstall(args);
  const { base, segments, target } = targetPath(agent, scope, name);
  verifyParents(base, segments, false);
  if (exists(target)) throw new Error('Skill already exists; no files changed: ' + target);
  for (const name of files) {
    const stat = lstatSync(join(source, name));
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('Invalid bundled file: ' + name);
  }
  if (dryRun) {
    console.log('Would install ' + name + ' to ' + target);
    console.log('No files written.');
    return;
  }
  verifyParents(base, segments, true);
  // Exclusive directory creation prevents replacing an existing skill.
  mkdirSync(target);
  try {
    for (const name of files) {
      const out = join(target, name);
      if (!inside(target, out)) throw new Error('Invalid bundled destination');
      const parent = name.split('/').slice(0, -1);
      verifyParents(target, parent, true);
      copyFileSync(join(source, name), out, constants.COPYFILE_EXCL);
    }
  } catch (err) {
    throw new Error(`Installation incomplete at ${target}; inspect the new folder before retrying. ${err.message}`);
  }
  console.log('Installed ' + name + ' at ' + target);
  console.log('Use your agent host to discover and invoke the skill.');
}

try {
  const [command, ...args] = process.argv.slice(2);
  if (!command || command === '--help' || command === '-h' || command === 'help') {
    if (args.length) throw new Error('Unexpected arguments for help');
    console.log(usage());
  } else if (command === '--version' || command === '-v') {
    if (args.length) throw new Error('Unexpected arguments for version');
    console.log(pkg.version);
  } else if (command === 'list') {
    if (args.length) throw new Error('Unexpected arguments for list');
    for (const [name, scopes] of Object.entries(agents)) console.log(`${name}: ${scopes.project}/${skillName}${scopes.user ? ' | user: ~/' + scopes.user + '/' + skillName : ''}`);
  } else if (command === 'prompt') {
    if (args.length) throw new Error('Unexpected arguments for prompt');
    process.stdout.write(readFileSync(join(sourceRoot, 'PORTABLE-PROMPT.md'), 'utf8'));
  } else if (command === 'install') install(args);
  else if (command === 'library') libraryCommand(args, sourceRoot, (entry, installArgs)=>{
    if (!/^agenty-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) || entry.skillName!==entry.id ||
        entry.path!=='library/bundled/'+entry.id) throw new Error('Invalid bundled skill');
    install(installArgs, entry.id, join(sourceRoot, entry.path), ['SKILL.md','LICENSE']);
  }, probeInstalled, agents);
  else throw new Error('Unknown command: ' + command);
} catch (err) {
  console.error('Agenty Buddy: ' + err.message);
  process.exitCode = 1;
}
