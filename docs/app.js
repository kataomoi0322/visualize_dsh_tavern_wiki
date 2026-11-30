"use strict";
const D=window.KNOWLEDGE,main=document.getElementById("main"),tree=document.getElementById("tree"),search=document.getElementById("search");
const byId=id=>D.articles.find(a=>a.id===id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link=id=>{const a=byId(id);return a?'<a href="#article/'+a.id+'">'+esc(a.title)+'</a>':""};
const chips=ids=>'<div class="chips">'+[...new Set(ids)].map(link).join("")+'</div>';
const sourceLink=k=>{const s=D.sources[k];return s?'<a href="'+esc(s.url)+'">'+esc(s.title)+' ↗</a>':""};
function legacySide(active){
  const q=search.value.trim().toLowerCase();
  tree.innerHTML=D.tiers.map((t,i)=>{
    const items=D.articles.filter(a=>a.tier===i&&(!q||[a.title,a.quick,a.deep,a.example,...(a.sections||[]).map(s=>s.heading+" "+s.text)].join(" ").toLowerCase().includes(q)));
    return items.length?'<details '+(q||items.some(a=>a.id===active)||i===0?'open':'')+'><summary>'+esc(i?"T"+i+" · "+t:t)+' · '+items.length+'</summary>'+items.map(a=>'<a '+(a.id===active?'class="active" aria-current="page"':'')+' href="#article/'+a.id+'">'+esc(a.title)+'</a>').join("")+'</details>':"";
  }).join("")||'<p class="muted">没有匹配内容</p>';
}
search.addEventListener("input",()=>side(location.hash.split("/")[1]));
const mobileNav=document.getElementById("mobileNav"), navPanel=document.getElementById("navPanel");
function setMobileNav(open){mobileNav.setAttribute("aria-expanded",String(open));navPanel.classList.toggle("is-open",open)}
mobileNav.addEventListener("click",()=>setMobileNav(mobileNav.getAttribute("aria-expanded")!=="true"));
navPanel.addEventListener("click",event=>{if(event.target.closest("a"))setMobileNav(false)});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&mobileNav.getAttribute("aria-expanded")==="true"){setMobileNav(false);mobileNav.focus()}});
document.getElementById("skip").addEventListener("click",event=>{event.preventDefault();main.focus();main.scrollIntoView({block:"start"})});
function home(){
  main.innerHTML='<section class="hero"><div><div class="eyebrow">Independent knowledge project / 0.6</div><h1>从玩酒馆，<br>到理解酒馆。</h1><p class="lead">从第一张人物卡，到理解模型真正收到的 Context。按你的问题探索，也可以从零系统学习。</p><div class="hero-actions"><a class="primary" href="#article/start">开始第一次游玩</a><a class="secondary" href="#article/token">从 Context 开始</a></div></div><div class="hero-model"><div class="eyebrow">Inside the context window</div><div class="context-stack"><div><strong>人物卡 · Worldbook</strong>角色与世界设定</div><div><strong>System Prompt · Preset</strong>生成规则</div><div class="dynamic"><strong>Guide · MVU · Tool Result</strong>按需提供的动态内容</div><div><strong>History</strong>此前的对话</div><div class="player"><strong>User</strong>我走向图书馆的地下室。</div></div><p class="muted">内容职责示意，非固定注入顺序。</p><a href="#article/assembly/deep">深入 Context Assembly ↗</a></div></section><section class="featured-lessons"><div class="eyebrow">开始一节 · V0.6 教学样板</div><h2>先用 3 个实验理解酒馆</h2><div class="grid"><a class="tile" href="#chapter/1.2"><strong>01 · 模型接收了什么？</strong><span>Context Window · 从空白开始</span></a><a class="tile" href="#chapter/2.2"><strong>02 · 世界书如何选择资料？</strong><span>6 个子章节 · BM25 实验</span></a><a class="tile" href="#chapter/6.3"><strong>03 · 压缩值得吗？</strong><span>保留原文 · 费用推演</span></a><a class="tile" href="#chapter/3.7.6"><strong>真实请求 · 拆开来看</strong><span>45 条匿名消息的结构</span></a></div></section><div class="section-head"><h2>你想做什么？</h2><a href="#tree">系统知识树 →</a></div><div class="grid goal-grid">'+D.goals.map((g,i)=>'<a class="tile" href="#goal/'+i+'"><span class="index">0'+(i+1)+'</span><strong>'+esc(g[0])+'</strong><span>'+esc(g[1])+'</span><span class="arrow">→</span></a>').join("")+'</div><h2>从一个问题开始</h2><div class="faq">'+D.faq.map(([q,id])=>'<a href="#article/'+id+'">'+esc(q)+' →</a>').join("")+'</div><div class="section-head"><h2>完整学习路线</h2><a href="#tree">全部 '+O.nodes.length+' 个章节 →</a></div><p class="muted">Tier 是推荐顺序，Quick / Deep 切换决定阅读深度。每篇文章都可以直接打开。</p><div class="grid">'+D.tiers.slice(1).map((t,i)=>'<a class="tile" href="#tier/'+(i+1)+'"><span class="index">TIER 0'+(i+1)+'</span><strong>'+esc(t)+'</strong><span>'+O.nodes.filter(a=>a.id.split(".")[0]===String(i+1)).length+' 个编号章节</span></a>').join("")+'</div><p class="note">研究基准为固定 upstream commit。源码与项目文档已分级记录；没有连接真实 Tavern 对局或付费模型进行实验。<a href="#sources">查看证据与局限</a>。</p>';
}
function tile(a){return '<a class="tile" href="#article/'+a.id+'"><strong>'+esc(a.title)+'</strong><span>'+esc(a.quick)+'</span></a>'}
function renderTree(tier){
 const all=tier===undefined?D.tiers.map((t,i)=>[t,i]):[[D.tiers[tier],tier]];
 if(!all[0][0])return home();
 main.innerHTML='<div class="eyebrow">Knowledge map</div><h1>'+(tier===undefined?'知识树':esc("Tier "+tier+" · "+D.tiers[tier]))+'</h1><p class="lead">推荐学习顺序可以跳过，文章之间通过链接关联。</p>'+all.map(([t,i])=>'<section class="tier-block"><h2>'+esc(i?"Tier "+i+" · "+t:t)+'</h2><div class="grid">'+D.articles.filter(a=>a.tier===i).map(tile).join("")+'</div></section>').join("");
}
function glossary(){
 main.innerHTML='<div class="eyebrow">Glossary</div><h1>术语表</h1><p class="lead">保留有用的英文词汇，直接解释它们的职责。项目专有术语仅在需要时出现。</p><label class="sr" for="termSearch">搜索术语</label><input id="termSearch" type="search" placeholder="搜索 Token、Frame、PHI…"><div id="terms" class="term-list"></div>';
 const input=document.getElementById("termSearch"),list=document.getElementById("terms");
 function update(){const q=input.value.trim().toLowerCase();list.innerHTML=D.glossary.filter(x=>x.join(" ").toLowerCase().includes(q)).map(([term,desc,id])=>'<div class="term"><strong>'+esc(term)+'</strong><p>'+esc(desc)+'</p>'+link(id)+'</div>').join("")||'<div class="term">没有匹配术语</div>'}
 input.addEventListener("input",update);update();
}
function sources(){
 main.innerHTML='<div class="eyebrow">Evidence & scope</div><h1>研究依据</h1><p class="lead">固定源码是实现研究的基准，官方 Wiki 用于操作补充，历史资料不直接视作当前事实。</p><p class="note">Upstream commit：<a href="https://github.com/flizzywine/dsh-tavern/commit/'+D.commit+'">'+D.commit+'</a><br>本项目进行了源码及文档阅读，尚未在真实 Tavern 环境中完成运行实验。来源列表并非每个结论都已经完整追踪所有运行路径。</p><h2>源码、架构与官方资料</h2><ul class="sources">'+Object.keys(D.sources).map(k=>'<li>'+sourceLink(k)+'</li>').join("")+'</ul><h2>研究记录</h2><p><a href="https://github.com/kataomoi0322/visualize_dsh_tavern_wiki/blob/main/research/EVIDENCE.md">技术核查、风险与待验证清单 ↗</a></p><p><a href="https://github.com/kataomoi0322/visualize_dsh_tavern_wiki/blob/main/PROJECT.md">项目蓝图与 P01–P18 ↗</a></p>';
}
function goal(i){const g=D.goals[i];if(!g)return home();main.innerHTML='<a class="crumb" href="#home">首页 / 需求导航</a><div class="eyebrow">Goal-driven learning</div><h1>'+esc(g[0])+'</h1><p class="lead">'+esc(g[1])+'</p><div class="grid">'+g[2].map(id=>tile(byId(id))).join("")+'</div><p class="muted" style="margin-top:24px">你也可以直接浏览 <a href="#tree">完整知识树</a>。</p>'}
function factTable(id){
 const rows=D.facts[id];if(!rows)return "";
 return '<section><h2>版本相关事实</h2><p class="muted">基于固定 commit；此表只描述已阅读的源码或文档，不等于实机验证。</p><div class="table-wrap"><table><thead><tr><th>项目</th><th>源码中的值或行为</th><th>来源</th></tr></thead><tbody>'+rows.map(([k,v,s])=>'<tr><td data-label="项目">'+esc(k)+'</td><td data-label="值或行为">'+esc(v)+'</td><td data-label="来源">'+sourceLink(s)+'</td></tr>').join("")+'</tbody></table></div></section>';
}
function pluginTable(){return '<div class="table-wrap"><table><thead><tr><th>项目</th><th>用途</th><th>生态</th><th>核实状态</th></tr></thead><tbody>'+D.plugins.map(p=>'<tr><td data-label="项目"><a href="'+esc(p.url)+'">'+esc(p.title)+' ↗</a></td><td data-label="用途">'+esc(p.purpose)+'</td><td data-label="生态">'+esc(p.ecosystem)+'</td><td data-label="核实状态">'+esc(p.status)+'</td></tr>').join("")+'</tbody></table></div>'}
function numeric(id,caption,value,step="1"){return '<label for="'+id+'">'+esc(caption)+'<input id="'+id+'" type="number" min="0" step="'+step+'" value="'+value+'"></label>'}
function num(id){const v=Number(document.getElementById(id).value);return Number.isFinite(v)?Math.max(0,v):0}
function contextDemo(d,a){
 d.innerHTML='<h3>逐步填入 Context</h3><p class="muted">教学模拟：仅展示信息来源，非实际消息顺序或真实模型响应。</p><div id="controls"></div><div id="messages"></div>';
 const options=[["card","人物卡","艾琳是银月图书馆管理员。"],["world","世界书","地下室收藏禁书。"],["preset","预设","使用第三人称叙事。"],["guide","Guide","逐渐揭露地下室的秘密。"],["history","对话历史","艾琳合上书，望向门口。"],["tool","Tool Result","检索结果：地下室只有管理员持有钥匙。"],["user","本轮输入","我走向地下室。"]];
 document.getElementById("controls").innerHTML=options.map((o,i)=>'<label><input type="checkbox" value="'+o[0]+'" '+(a.id==="token"||a.id==="message"?"":i<3||i===6?'checked':'')+'> '+o[1]+'</label>').join("");
 function update(){const checked=[...d.querySelectorAll("input:checked")].map(x=>x.value);document.getElementById("messages").innerHTML=options.filter(o=>checked.includes(o[0])).map(o=>'<div class="msg"><small>'+esc(o[1])+'</small>'+esc(o[2])+'</div>').join("")||'<div class="msg dim">空白的应用层 Context</div>'}
 d.addEventListener("change",update);update();
}
function worldDemo(d){
 const entries=[["银月图书馆",["图书馆","银月"],"王城北部的图书馆。"],["禁书地下室",["地下室","禁书"],"地下室只有管理员持有钥匙。"],["赤龙帝国",["赤龙","帝国"],"七大家族共同治理帝国。"]];
 d.innerHTML='<h3>世界书关键词匹配</h3><p class="muted">简化关键词示例；真实策略还涉及扫描范围、条件、排名、冷却、预算与主动检索。</p><label for="worldInput">玩家本轮消息</label><input id="worldInput" type="text" value="我走进了图书馆的地下室。"><div id="worldMatches"></div>';
 function update(){const q=document.getElementById("worldInput").value;document.getElementById("worldMatches").innerHTML=entries.map(([t,ks,b])=>{const hit=ks.some(k=>q.includes(k));return '<div class="msg '+(!hit?'dim':'')+'"><small>'+esc(t)+' · '+(hit?'命中':'未命中')+'</small>'+esc(hit?b:ks.join(" / "))+'</div>'}).join("")}
 document.getElementById("worldInput").addEventListener("input",update);update();
}
function compactDemo(d){
 d.innerHTML='<h3>Context 增长与压缩</h3><p class="muted">假设固定背景 20k、每轮新增 2k Token、窗口 128k；压缩比例为教学假设。</p><label for="turns">剧情回合 <strong id="turnlabel">30</strong></label><input id="turns" type="range" min="1" max="50" value="30"><label><input id="comp" type="checkbox"> 模拟历史压缩至原来的 25%</label><div class="bar" aria-label="上下文占用"><span style="background:var(--accent);width:15.625%"></span><span id="hist" style="background:var(--blue)"></span></div><p class="demo-result" id="usage"></p><p class="muted">黄色为固定背景，蓝色为历史内容。实际压缩需要额外模型请求，原文保留数量与预算由实现决定。</p>';
 function update(){const n=+document.getElementById("turns").value,c=document.getElementById("comp").checked,h=n*2*(c?0.25:1);document.getElementById("turnlabel").textContent=n;document.getElementById("hist").style.width=h/128*100+"%";document.getElementById("usage").textContent=(20+h)+"k / 128k Tokens · 剩余 "+(128-20-h)+"k"}
 d.addEventListener("input",update);update();
}
function costDemo(d){
 d.innerHTML='<h3>计算一次模型请求的费用</h3><p class="muted">示例使用互不重叠的 Token 类别与虚构单价。按供应商真实账单填写，单位由你决定。</p><div class="demo-grid">'+numeric("uncached","未缓存输入 Token",10000)+numeric("pin","未缓存输入 / 百万 Token",1,"0.01")+numeric("cached","缓存读取 Token",50000)+numeric("pcache","缓存读取 / 百万 Token",0.1,"0.01")+numeric("written","缓存写入 Token",0)+numeric("pwrite","缓存写入 / 百万 Token",1.25,"0.01")+numeric("out","输出 Token",2000)+numeric("pout","输出 / 百万 Token",4,"0.01")+'</div><output id="total" class="demo-output" aria-live="polite"></output><p class="muted">计算结果仅适用于该请求；一轮游玩的费用需要汇总全部前后台、工具与压缩请求。不同供应商的缓存写入计价可能进一步区分 TTL。</p>';
 function update(){const value=(num("uncached")*num("pin")+num("cached")*num("pcache")+num("written")*num("pwrite")+num("out")*num("pout"))/1000000;document.getElementById("total").textContent="本次请求费用 ≈ "+value.toFixed(6)+" 个价格单位"}
 d.addEventListener("input",update);update();
}
function frequencyDemo(d){
 d.innerHTML='<h3>一次压缩要多少轮才能回本？</h3><p class="muted">假设未来每轮费用保持不变。真实费用随长度、缓存和检索变化。</p><div class="demo-grid">'+numeric("compactcost","本次压缩费用",1,"0.01")+numeric("beforecost","不压缩：后续每轮费用",0.5,"0.01")+numeric("aftercost","压缩后：后续每轮费用",0.3,"0.01")+numeric("future","预计还会游玩多少轮",10)+'</div><output id="breakeven" class="demo-output" aria-live="polite"></output>';
 function update(){const c=num("compactcost"),b=num("beforecost"),a=num("aftercost"),n=num("future"),saving=b-a;const net=n*saving-c;document.getElementById("breakeven").textContent=(saving>0?"至少 "+Math.ceil(c/saving)+" 轮抵消压缩费用":"按当前假设无法通过每轮费用节省回本")+"；预计净节省 "+net.toFixed(3)}
 d.addEventListener("input",update);update();
}
function mvuDemo(d){
 d.innerHTML='<h3>变量驱动界面</h3><p>艾琳的好感度：<strong id="aff">30</strong></p><div class="bar"><span id="affbar" style="background:var(--green);width:30%"></span></div><p style="margin-top:14px"><button id="gift">赠送书籍 +5</button> <button id="intrude">擅闯禁区 −10</button></p><pre id="state"></pre><p class="muted">这里用固定按钮模拟状态更新，并未调用模型。</p>';
 let n=30;function update(){document.getElementById("aff").textContent=n;document.getElementById("affbar").style.width=n+"%";document.getElementById("state").textContent=JSON.stringify({affection:n},null,2)}
 document.getElementById("gift").onclick=()=>{n=Math.min(100,n+5);update()};document.getElementById("intrude").onclick=()=>{n=Math.max(0,n-10);update()};update();
}
function toolDemo(d){
 d.innerHTML='<h3>一次 Tool Call</h3><div class="msg"><small>User</small>图书馆地下室有什么？</div><button id="callTool">模拟模型请求检索</button><div id="toolOutput"></div><p class="muted">固定示例，不是真实模型生成。</p>';
 document.getElementById("callTool").onclick=()=>{document.getElementById("toolOutput").innerHTML='<div class="msg"><small>Assistant · Tool Call</small>查阅：地下室</div><div class="msg"><small>Tool Result</small>地下室存放禁书，只有管理员持有钥匙。</div><div class="msg"><small>Assistant · 正文</small>艾琳压低声音：「那里收藏着禁书，钥匙由我保管。」</div>'};
}
function demo(a){const d=document.getElementById("demo");if(!d)return;
 if(["worldbook","world-strategy"].includes(a.id))worldDemo(d);
 else if(["token","message","injection","assembly","card","preset","prefix","lifecycle"].includes(a.id))contextDemo(d,a);
 else if(["compact","pressure","cache"].includes(a.id))compactDemo(d);
 else if(a.id==="frequency")frequencyDemo(d);
 else if(a.id==="cost")costDemo(d);
 else if(["mvu","ui"].includes(a.id))mvuDemo(d);
 else if(a.id==="tool")toolDemo(d);
 else d.remove();
}
function article(id,deep=false){
 const a=byId(id);if(!a){main.innerHTML='<h1>未找到文章</h1><p><a href="#tree">返回知识树</a></p>';return}
 document.title=a.title+" · Tavern Knowledge";
 const sections=deep?(a.sections||[]).map(s=>'<section><h2>'+esc(s.heading)+'</h2><p>'+esc(s.text)+'</p></section>').join(""):"";
 const facts=deep?factTable(a.id):"";
 main.innerHTML='<a class="crumb" href="#tree">知识树 / '+esc(D.tiers[a.tier])+'</a><div class="eyebrow">'+(a.tier?"Tier "+a.tier:"实用指南")+' · '+(deep?"Deep dive":"Quick version")+'</div><h1>'+esc(a.title)+'</h1><div class="tabs" role="group" aria-label="阅读深度"><button id="quick" aria-selected="'+!deep+'">快速理解</button><button id="deep" aria-selected="'+deep+'">深入研究</button></div><div class="article"><p class="opening">'+esc(a.quick)+'</p>'+(a.example?'<div class="example"><div class="eyebrow">Example / 例子</div><p>'+esc(a.example)+'</p></div>':'')+'<section class="demo" id="demo"></section>'+(deep?'<section><h2>机制概览</h2><p>'+esc(a.deep)+'</p></section>'+sections+facts:'')+(a.id==="registry"?'<h2>初始插件目录</h2>'+pluginTable():'')+(a.practice?'<div class="note"><strong>试着验证</strong><br>'+esc(a.practice)+'</div>':'')+(deep?'<div class="note">'+(a.refs.length?'本节引用已阅读的固定源码或项目资料，部分实现和实机效果仍待核实。':'本节解释通用原理；供应商与版本细节需另行核实。')+' <a href="#sources">证据边界</a></div>':'')+'<h2>继续探索</h2>'+chips(a.related)+(deep&&a.refs.length?'<h2>参考资料</h2><ul class="sources">'+a.refs.map(k=>'<li>'+sourceLink(k)+'</li>').join("")+'</ul>':'')+(!deep?'<p style="margin-top:24px"><a href="#article/'+a.id+'/deep">查看源码机制与深入解释 →</a></p>':'')+'</div>';
 document.getElementById("quick").onclick=()=>{location.hash="article/"+id};
 document.getElementById("deep").onclick=()=>{location.hash="article/"+id+"/deep"};
 demo(a);
}
function route(){
 setMobileNav(false);
 const [type,id,depth]=location.hash.slice(1).split("/");
 document.title="Tavern Knowledge · 从玩酒馆，到理解酒馆";
 side(type==="article"?id:type==="chapter"?id:"");
 if(type==="chapter")renderChapter(id,depth==="deep");
 else if(type==="article"&&lessonAlias(id))renderChapter(lessonAlias(id),depth==="deep");
 else if(type==="article")article(id,depth==="deep");
 else if(type==="tree")renderCurriculum();
 else if(type==="tier")renderCurriculum(+id);
 else if(type==="trace")renderChapter("3.7.6",true);
 else if(type==="sources")sources();
 else if(type==="glossary")glossary();
 else if(type==="goal")goal(+id);
 else home();
 document.body.classList.toggle("reading",Boolean((type==="chapter"&&L[id])||(type==="article"&&L[lessonAlias(id)])));
 main.classList.remove("page-enter");void main.offsetWidth;main.classList.add("page-enter");
 window.scrollTo({top:0,behavior:"instant"});
}
window.addEventListener("hashchange",route);
document.getElementById("theme").onclick=()=>{document.body.classList.toggle("light");try{localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark")}catch{}};
try{if(localStorage.getItem("theme")==="light")document.body.classList.add("light")}catch{}
route();
