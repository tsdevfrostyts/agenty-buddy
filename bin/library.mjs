import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const normalize = value => String(value).toLocaleLowerCase('en-US')
  .normalize('NFKD').replace(/\p{M}/gu, '').replace(/ı/g, 'i')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const split = value => normalize(value).split(' ').filter(Boolean);
const phrase = (text, part) => (' ' + text + ' ').includes(' ' + part + ' ');
const stop = new Set(['a','an','the','and','or','for','with','to','of','in','my','i','ve','bir','icin','ile','benim','bu']);

export function readCatalog(root) {
  const catalog = JSON.parse(readFileSync(join(root, 'library/catalog.json'), 'utf8'));
  if (catalog.schemaVersion !== 1 || !Array.isArray(catalog.entries) || !Array.isArray(catalog.categories))
    throw new Error('Invalid skill catalog');
  return catalog;
}

function filters(args, keys) {
  const options = {};
  for (let i = 0; i < args.length; i++) {
    const flag = args[i];
    if (!keys.includes(flag) || Object.hasOwn(options, flag)) throw new Error('Invalid or repeated option: ' + flag);
    if (flag === '--ready') { options[flag] = true; continue; }
    const value = args[++i];
    if (!value || value.startsWith('--')) throw new Error('Missing value for ' + flag);
    options[flag] = value;
  }
  return options;
}

function selected(catalog, options, statusMode = false) {
  const category = options['--category'], kind = options['--kind'];
  if (category && !catalog.categories.includes(category)) throw new Error('Unknown category: ' + category);
  if (kind && !['bundled', 'upstream'].includes(kind)) throw new Error('Unknown kind: ' + kind);
  return catalog.entries.filter(x=>(!category || x.categories.includes(category)) && (!kind || x.kind === kind) && (statusMode || !options['--ready'] || x.availability==='prompt-ready'));
}

function lines(entry) {
  return `${entry.id} [${entry.kind}] [${entry.availability}] — ${entry.title}: ${entry.description}`;
}

function rank(entries, query='') {
  const q = normalize(query), words = split(query).filter(w=>!stop.has(w));
  return entries.map(entry=>{
    const keywords = entry.keywords.map(normalize).filter(Boolean);
    const title = normalize(entry.title+' '+entry.skillName);
    let score = words.length ? 0 : 1;
    for (const kw of keywords) {
      if (phrase(q,kw)) score += (kw.includes(' ') ? 12 : 6);
    }
    const searchable = new Set(split(entry.title+' '+entry.skillName+' '+entry.categories.join(' ')+' '+entry.keywords.join(' ')));
    for (const word of new Set(words)) {
      if (searchable.has(word)) score += 2;
      if (phrase(title,word)) score += 3;
    }
    return {entry,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score || Number(b.entry.kind==='bundled')-Number(a.entry.kind==='bundled') || a.entry.id.localeCompare(b.entry.id));
}

export function libraryCommand(args, root, installBundled, probeInstalled, agentScopes) {
  const catalog = readCatalog(root);
  const [command, ...rest] = args;
  if (!command || ['help','--help','-h'].includes(command)) {
    console.log(`Skill library (offline catalog)
  agenty-buddy library list [--category <category>] [--kind bundled|upstream] [--ready]
  agenty-buddy library recommend [--category <category>] [--query "task"] [--kind bundled|upstream] [--limit 1-20] [--ready]
  agenty-buddy library status --agent <name> [--scope project|user|both] [--category <category>] [--ready]
  agenty-buddy library show <id>
  agenty-buddy library prompt <bundled-id>
  agenty-buddy library install <bundled-id> --agent <name> [--scope project|user] [--dry-run]
Categories: ${catalog.categories.join(', ')}
Prompt-ready bundled skills can be used as text without skill installation. Status checks known local paths only; host activation must be confirmed. Third-party entries provide source references, not bundled content.`);
    return;
  }
  if (command === 'list') {
    const options = filters(rest, ['--category','--kind','--ready']);
    const entries = selected(catalog,options);
    console.log(`${entries.length} skill(s)`);
    for (const entry of entries) console.log(lines(entry));
    return;
  }
  if (command === 'recommend') {
    const options = filters(rest, ['--category','--query','--kind','--limit','--ready']);
    if (!options['--category'] && !options['--query']) throw new Error('Provide --category or --query');
    if (options['--query'] && !split(options['--query']).some(word=>!stop.has(word))) throw new Error('Query must contain a meaningful task word');
    const limit = Number(options['--limit'] ?? 6);
    if (!Number.isInteger(limit) || limit<1 || limit>20) throw new Error('Limit must be 1-20');
    const ranked = rank(selected(catalog,options), options['--query']);
    console.log('Keyword/category suggestions, not proof of installation or compatibility:');
    if (!ranked.length) console.log('No matching skill. Try a narrower query or category-only list.');
    for (const {entry} of ranked.slice(0,limit)) console.log(lines(entry)+'\n  '+entry.note);
    return;
  }
  if (command === 'status') {
    const options=filters(rest,['--agent','--scope','--category','--kind','--ready']);
    if (!options['--agent']) throw new Error('Use --agent <name>');
    const agent=options['--agent'];
    if (!Object.hasOwn(agentScopes,agent)) throw new Error('Unknown agent: '+agent);
    const scope=options['--scope']??'both';
    if (!['project','user','both'].includes(scope)) throw new Error('Invalid scope: '+scope);
    if(scope!=='both' && !Object.hasOwn(agentScopes[agent],scope)) throw new Error('Scope '+scope+' is not supported for '+agent);
    console.log('Known local paths only. Present does not confirm native activation or upstream version; check your host.');
    for(const entry of selected(catalog,options,true)) {
      const state=probeInstalled(entry,options['--agent'],scope);
      const present=state.some(x=>x.state==='present');
      const unknown=state.some(x=>x.state==='unknown');
      if(options['--ready'] && !present && entry.availability!=='prompt-ready') continue;
      const label=present?'present-on-disk (confirm host)':entry.availability==='prompt-ready'?'prompt-ready (no skill installation)':unknown?'local availability unknown':'check host / review for optional install';
      console.log(entry.id+' — '+label+' | '+state.map(x=>x.scope+': '+x.state).join(', '));
    }
    return;
  }
  if (!['show','prompt','install'].includes(command)) throw new Error('Unknown library command: '+command);
  const [id,...remaining] = rest;
  const entry = catalog.entries.find(x=>x.id===id);
  if (!entry) throw new Error('Unknown skill id: '+(id??'(missing)'));
  if (command === 'show') {
    if (remaining.length) throw new Error('Unexpected arguments for show');
    console.log(lines(entry));
    console.log('Categories: '+entry.categories.join(', '));
    console.log('Readiness: '+(entry.availability==='prompt-ready'?'Bundled prompt usable without skill installation':'Check host availability first; if absent, inspect upstream before optional install'));
    console.log('License: '+entry.license);
    console.log('Source: '+entry.source);
    if (entry.licenseUrl) console.log('License source: '+entry.licenseUrl);
    console.log(entry.note);
    if (entry.kind==='bundled') {
      console.log('Install: agenty-buddy library install '+entry.id+' --agent <agent>');
      console.log('Prompt: agenty-buddy library prompt '+entry.id);
    } else {
      console.log('Reviewed upstream reference: '+entry.repo+'@'+entry.ref+' / '+entry.path);
      console.log('After you inspect the upstream skill, license and installer, optional interactive command (requires supported Vercel Skills CLI version):');
      console.log('npx skills add '+entry.repo+'@'+entry.ref+' --skill '+entry.skillName);
      console.log('Select your actual agent and scope; Agenty Buddy does not execute this command.');
    }
    return;
  }
  if (entry.kind!=='bundled') throw new Error('Upstream skill is not bundled. Review its source and install instructions using library show '+entry.id);
  if (command==='prompt') {
    if (remaining.length) throw new Error('Unexpected arguments for prompt');
    if (!/^agenty-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) || entry.path!=='library/bundled/'+entry.id) throw new Error('Invalid bundled path');
    process.stdout.write(readFileSync(join(root,entry.path,'SKILL.md'),'utf8'));
    return;
  }
  installBundled(entry, remaining);
}
