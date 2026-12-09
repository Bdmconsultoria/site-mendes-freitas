(function(){
var WA='5511965120098'; /* CONFIRMAR com o cliente */
var SHOT=/[?&]shot/.test(location.search);
var RM=SHOT||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
if(SHOT){var sx=document.createElement('style');var only=(location.search.match(/shot=([\w-]+)/)||[])[1];sx.textContent=(only?'main>*:not(#'+only+'){display:none!important}':'')+'*,*:before,*:after{animation:none!important;transition:none!important}.js .rv{opacity:1!important;transform:none!important}.hb rect,#rfc .bar{transform:none!important}.hl{stroke-dashoffset:0!important}';document.head.appendChild(sx)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var b=document.querySelector('.menu'),n=document.getElementById('nav');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}})}

/* ---- aparecer ao rolar + contadores ---- */
function count(el){var to=+el.dataset.count,plain=el.dataset.plain,t0=null,from=plain?to-60:0;
 if(RM){el.textContent=to;return}
 function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1300,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(from+(to-from)*e);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var rv=[].slice.call(document.querySelectorAll('.rv,.hero,.chartbox'));
rv.forEach(function(el,i){if(el.classList.contains('rv')&&!el.style.getPropertyValue('--d')){el.style.setProperty('--d',((i%4)*0.08)+'s')}});
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(count);if(e.target.matches('[data-count]'))count(e.target);io.unobserve(e.target)}})},{threshold:.15});
 rv.forEach(function(el){io.observe(el)});
}else{rv.forEach(function(el){el.classList.add('in')})}
document.querySelector('.hero')&&setTimeout(function(){document.querySelector('.hero').classList.add('in')},150);

/* ---- Reforma tributária: EC 132/2023 e LC 214/2025. TEXTOS A APROVAR PELO CLIENTE (contrato 5.2) ---- */
var RF=document.getElementById('rf-out'),SV=document.getElementById('rfc');
if(RF&&SV){
 var YRS=[2026,2027,2028,2029,2030,2031,2032,2033];
 var SUB={2026:0,2027:0,2028:0,2029:10,2030:20,2031:30,2032:40,2033:100}; /* % IBS no lugar de ICMS/ISS */
 var T={
 2026:{n:'Ano de teste',c:'CBS de 0,9% e IBS de 0,1% destacados na nota, com dispensa de recolhimento nas condições da lei. PIS, Cofins, ICMS e ISS seguem como hoje.',s:'As alíquotas de teste não se aplicam ao Simples Nacional. Você segue recolhendo como hoje.'},
 2027:{n:'CBS entra, PIS e Cofins saem',c:'A CBS substitui PIS e Cofins, com crédito sobre as compras. O IBS segue em teste (0,1%). ICMS e ISS continuam em 100%.',s:'No Simples, a parte de PIS e Cofins da guia passa a ser CBS. A empresa poderá avaliar a opção pelo regime regular de CBS e IBS, que gera crédito integral para clientes empresas.'},
 2028:{n:'CBS plena, IBS ainda em teste',c:'CBS plena, no lugar de PIS e Cofins. IBS em teste (0,1%). ICMS e ISS continuam em 100%.',s:'Mesma situação de 2027. É um bom momento para comparar, com o contador, ficar no Simples ou optar pelo regime regular.'},
 2029:{n:'Começa a troca de ICMS e ISS pelo IBS',c:'ICMS e ISS caem para 90% e o IBS passa a valer em 10%.',s:'A parte de ICMS e ISS da guia do Simples vai sendo trocada pelo IBS, no mesmo ritmo.'},
 2030:{n:'Troca em 20%',c:'ICMS e ISS em 80%; IBS em 20%.',s:'A parte de ICMS e ISS da guia continua sendo trocada pelo IBS.'},
 2031:{n:'Troca em 30%',c:'ICMS e ISS em 70%; IBS em 30%.',s:'A troca segue em andamento dentro do Simples.'},
 2032:{n:'Troca em 40%',c:'ICMS e ISS em 60%; IBS em 40%.',s:'A troca segue em andamento dentro do Simples.'},
 2033:{n:'Modelo novo completo',c:'ICMS e ISS deixam de existir. Vale só o IBS, junto com a CBS.',s:'O Simples continua, com CBS e IBS dentro da guia, e a opção pelo regime regular permanece.'}};
 var LB={simples:'No Simples Nacional',presumido:'No Lucro Presumido',real:'No Lucro Real'};
 var st={r:'simples',a:2026},H=150,BASE=210,GW=72,X0=40,ns='http://www.w3.org/2000/svg';
 function el(t,a,p){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
 var sel=el('rect',{class:'sel',x:X0,y:20,width:GW,height:210,rx:10},SV);
 var yb=document.querySelector('.years'),labs={};
 function stack(x,old,nw,cOld,cNew,g){ /* barras empilhadas: antigo embaixo, novo em cima */
  var ho=H*old/100,hn=H*nw/100;
  if(old>0){el('rect',{class:'bar '+cOld,x:x,y:BASE-ho,width:24,height:ho,rx:3},g)}
  if(nw>0){el('rect',{class:'bar '+cNew,x:x,y:BASE-ho-hn,width:24,height:hn,rx:3},g)}}
 YRS.forEach(function(y,i){
  var x=X0+i*GW,g=el('g',{class:'col',tabindex:0,role:'button','aria-label':'Ver '+y},SV);
  el('rect',{x:x,y:20,width:GW,height:210,fill:'transparent'},g);
  var fed=y>=2027?[0,100]:[100,0];
  stack(x+10,fed[0],fed[1],'o1','o2',g);
  var s=SUB[y];stack(x+38,100-s,s,'o3','o4',g);
  if(y===2026){el('rect',{class:'bar o2',x:x+10,y:BASE-H-3,width:24,height:3,rx:1.5},g)}
  labs[y]=el('text',{x:x+GW/2,y:BASE+22,'text-anchor':'middle'},g);labs[y].textContent=y;
  g.addEventListener('click',function(){pick(y)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(y)}});
  var bt=document.createElement('button');bt.textContent=y;bt.dataset.ano=y;bt.setAttribute('aria-pressed',y===2026);bt.addEventListener('click',function(){pick(y)});yb.appendChild(bt)});
 function pick(y){st.a=y;draw()}
 function draw(){
  var t=T[st.a],txt=st.r==='simples'?t.s:t.c;
  if(st.r==='presumido'&&st.a>=2027)txt+=' O IRPJ e a CSLL não mudam com a reforma.';
  if(st.r==='real'&&st.a>=2027)txt+=' O IRPJ e a CSLL não mudam com a reforma. No regime não cumulativo, o crédito de CBS e IBS vale como regra geral.';
  sel.setAttribute('x',X0+YRS.indexOf(st.a)*GW);
  YRS.forEach(function(y){labs[y].setAttribute('class',y===st.a?'act':'')});
  [].forEach.call(yb.children,function(x){x.setAttribute('aria-pressed',+x.dataset.ano===st.a)});
  var s=SUB[st.a];
  RF.innerHTML='<span class="pill">'+st.a+'</span><h3>'+esc(t.n)+'</h3><p><b>'+LB[st.r]+':</b> '+esc(txt)+'</p><p class="small">ICMS e ISS: '+(100-s)+'% · IBS: '+s+'% (parte estadual e municipal).</p>';
 }
 document.querySelectorAll('.seg button').forEach(function(x){x.addEventListener('click',function(){
  document.querySelectorAll('.seg button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});st.r=x.dataset.regime;draw()})});
 draw();
}

/* ---- Diagnóstico: 4 perguntas; critérios A APROVAR PELO CLIENTE ---- */
var Q=[
 {k:'rev',q:'Há quanto tempo o regime tributário da sua empresa não é revisado?',o:[['novo','Foi revisado neste ano'],['velho','Há mais de um ano'],['nunca','Nunca foi revisado']]},
 {k:'fat',q:'Qual o faturamento dos últimos 12 meses?',o:[['ate81','Até R$ 81 mil'],['ate360','De R$ 81 mil a R$ 360 mil'],['ate48','De R$ 360 mil a R$ 4,8 milhões'],['acima','Acima de R$ 4,8 milhões']]},
 {k:'func',q:'A empresa tem funcionários registrados?',o:[['sim','Sim'],['nao','Não']]},
 {k:'cli',q:'Quem compra mais de você?',o:[['emp','Outras empresas'],['pf','Consumidor final'],['mix','Os dois']]}];
var FD=document.getElementById('diag');
if(FD){
 var ans={},i=0,box=document.getElementById('d-q'),stp=document.getElementById('d-step'),prev=document.getElementById('d-prev'),out=document.getElementById('diag-out'),bar=document.getElementById('d-bar');
 function show(){var q=Q[i];stp.textContent='Pergunta '+(i+1)+' de '+Q.length;prev.hidden=i===0;bar.style.width=(i/Q.length*100)+'%';
  box.style.animation='none';box.offsetWidth;box.style.animation='';
  box.innerHTML='<h3>'+esc(q.q)+'</h3>'+q.o.map(function(o){return '<button type="button" class="opt" data-v="'+o[0]+'">'+esc(o[1])+'</button>'}).join('');}
 box.addEventListener('click',function(e){var o=e.target.closest('.opt');if(!o)return;ans[Q[i].k]=o.dataset.v;i++;if(i<Q.length)show();else result()});
 prev.addEventListener('click',function(){if(i>0){i--;show()}});
 function result(){
  var p=[],sc=0;
  if(ans.rev==='nunca'){sc+=35;p.push('O regime nunca foi revisado. Uma simulação pode mostrar se há outro mais vantajoso.')}
  if(ans.rev==='velho'){sc+=20;p.push('Faz mais de um ano que o regime não é revisado. O faturamento e a margem podem ter mudado.')}
  if(ans.fat==='ate81'){sc+=5;p.push('Com faturamento até R$ 81 mil, vale conferir se o MEI atende a atividade e o crescimento que você espera.')}
  if(ans.fat==='ate360')sc+=10;
  if(ans.fat==='ate48'){sc+=20;p.push('Nessa faixa, a comparação entre Simples, Presumido e Real costuma fazer diferença.')}
  if(ans.fat==='acima'){sc+=30;p.push('Acima de R$ 4,8 milhões a empresa não pode estar no Simples Nacional. Confirme o enquadramento.')}
  if(ans.func==='sim'){sc+=10;p.push('Com funcionários, manter folha, eSocial e encargos em dia ajuda a evitar multas.')}
  if(ans.cli==='emp'){sc+=15;p.push('Vender para empresas pode ficar mais sensível à reforma tributária, por causa dos créditos de CBS e IBS. Veja a seção da reforma tributária.')}
  if(ans.cli==='mix')sc+=8;
  if(!p.length)p.push('Nenhum ponto crítico apareceu. Mesmo assim, uma revisão anual com o contador é boa prática.');
  var lvl=sc>=50?['Atenção alta','#B3261E']:sc>=25?['Atenção média','#B7791F']:['Atenção baixa','#0F4C45'];
  var ang=-90+Math.min(sc,90)/90*180;
  var L={novo:'revisado neste ano',velho:'revisado há mais de um ano',nunca:'nunca revisado'},F={ate81:'até R$ 81 mil',ate360:'R$ 81 mil a R$ 360 mil',ate48:'R$ 360 mil a R$ 4,8 milhões',acima:'acima de R$ 4,8 milhões'},FU={sim:'tem funcionários',nao:'sem funcionários'},C={emp:'vende para empresas',pf:'vende para consumidor final',mix:'vende para empresas e consumidor final'};
  var msg='Olá! Fiz o diagnóstico no site da Mendes Freitas. Regime '+L[ans.rev]+'; faturamento '+F[ans.fat]+'; '+FU[ans.func]+'; '+C[ans.cli]+'. Nível indicativo: '+lvl[0].toLowerCase()+'. Quero conversar.';
  bar.style.width='100%';FD.hidden=true;out.hidden=false;
  out.innerHTML='<svg class="gauge" viewBox="0 0 220 125" aria-hidden="true"><path d="M20 110A90 90 0 0 1 200 110" fill="none" stroke="#DFE8E6" stroke-width="16" stroke-linecap="round"/><path d="M20 110A90 90 0 0 1 80 26" fill="none" stroke="#0F4C45" stroke-width="16" stroke-linecap="round"/><path d="M80 26A90 90 0 0 1 140 26" fill="none" stroke="#C9A227" stroke-width="16"/><path d="M140 26A90 90 0 0 1 200 110" fill="none" stroke="#B3261E" stroke-width="16" stroke-linecap="round"/><g class="need" id="needle"><path d="M110 110L110 36" stroke="#14302C" stroke-width="4" stroke-linecap="round"/></g><circle cx="110" cy="110" r="9" fill="#14302C"/></svg>'+
   '<div class="gl"><b style="color:'+lvl[1]+'">'+lvl[0]+'</b><span>nível indicativo, não é um diagnóstico contábil</span></div>'+
   '<h3>Pontos de atenção</h3><ul><li>'+p.map(esc).join('</li><li>')+'</li></ul><p class="small"><b>Resultado estimado.</b> Não substitui a análise de um contador.</p><p><a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">Enviar resultado no WhatsApp</a> <button type="button" class="btn ghost sm" id="d-again">Refazer</button></p>';
  var nd=document.getElementById('needle');requestAnimationFrame(function(){requestAnimationFrame(function(){nd.style.transform='rotate('+ang+'deg)'})});
  document.getElementById('d-again').addEventListener('click',function(){ans={};i=0;out.hidden=true;FD.hidden=false;show()});
 }
 show();
}
})();
