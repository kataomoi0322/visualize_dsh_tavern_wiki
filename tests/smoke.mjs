import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../docs/'+p,import.meta.url),'utf8');
const sandbox={window:{}};vm.runInNewContext(read('content.js'),sandbox);const D=sandbox.window.KNOWLEDGE;
const ids=new Set(D.articles.map(a=>a.id));assert.equal(ids.size,D.articles.length);
for(const a of D.articles){assert.ok(a.quick&&a.deep&&a.sections?.length&&a.practice);assert.ok(Number.isInteger(a.tier)&&D.tiers[a.tier]);for(const id of a.related)assert.ok(ids.has(id),a.id+' -> '+id);for(const k of a.refs)assert.ok(D.sources[k],a.id+' -> '+k);}
for(const g of D.goals)for(const id of g[2])assert.ok(ids.has(id));
for(const x of D.glossary)assert.ok(ids.has(x[2]));
for(const x of D.faq)assert.ok(ids.has(x[1]));
for(const rows of Object.values(D.facts))for(const row of rows)assert.ok(D.sources[row[2]]);
new vm.Script(read('app.js'));
const html=read('index.html');for(const file of ['content.js','app.js','style.css']){assert.ok(html.includes(file));assert.ok(read(file).length);}
console.log('PASS: '+ids.size+' articles; linked IDs, evidence IDs, FAQ, glossary and static asset references; app.js syntax.');
console.log('Scope: static check only. Browser layout and interaction must be tested separately.');
