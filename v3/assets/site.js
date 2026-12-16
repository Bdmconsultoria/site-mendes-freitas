(function(){
var WA='5511965120098'; /* CONFIRMAR com o cliente */
var SHOT=/[?&]shot/.test(location.search);
var RM=SHOT||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
if(SHOT){var sx=document.createElement('style');var only=(location.search.match(/shot=([\w-]+)/)||[])[1];sx.textContent=(only?'main>*:not(#'+only+'){display:none!important}':'')+'*,*:before,*:after{animation:none!important;transition:none!important}.js .rv{opacity:1!important;transform:none!important}.hb rect,#rfc .sb{transform:none!important}.hl{stroke-dashoffset:0!important}';document.head.appendChild(sx)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var b=document.querySelector('.menu'),n=document.getElementById('nav'),top=document.querySelector('.top');
if(b&&n){
 var mq=window.matchMedia('(max-width:900px)'),scrim=document.createElement('div'),cl=document.createElement('button'),isOpen=false;
 scrim.className='scrim';scrim.hidden=true;document.body.appendChild(scrim);
 cl.type='button';cl.className='nav-close';cl.setAttribute('aria-label','Fechar menu');cl.innerHTML='&times;';n.insertBefore(cl,n.firstChild);
 var outside=function(){return [].slice.call(document.querySelectorAll('main,footer,.wa,.rev,.top .brand,.skip'))};
 function setOpen(o,back){
  if(o===isOpen)return;isOpen=o;n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);scrim.hidden=!o;
  document.documentElement.classList.toggle('nav-lock',o);
  outside().forEach(function(x){if(o)x.setAttribute('inert','');else x.removeAttribute('inert')});
  if(o){cl.focus()}else if(back!==false){b.focus()}}
 b.setAttribute('aria-expanded','false');
 b.addEventListener('click',function(){setOpen(!isOpen)});
 cl.addEventListener('click',function(){setOpen(false)});
 scrim.addEventListener('click',function(){setOpen(false)});
 n.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false,false)});
 document.addEventListener('click',function(e){if(isOpen&&!n.contains(e.target)&&e.target!==b&&!b.contains(e.target))setOpen(false)});
 document.addEventListener('keydown',function(e){
  if(!isOpen)return;
  if(e.key==='Escape'){e.preventDefault();setOpen(false);return}
  if(e.key==='Tab'){var f=[].slice.call(n.querySelectorAll('a[href],button')).filter(function(x){return x.offsetParent!==null});
   if(!f.length)return;var a=f[0],z=f[f.length-1];
   if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
   else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
   else if(f.indexOf(document.activeElement)<0){e.preventDefault();a.focus()}}});
 var chg=function(){if(!mq.matches&&isOpen)setOpen(false,false)};
 if(mq.addEventListener)mq.addEventListener('change',chg);else mq.addListener(chg);
}
if(top){var ticking=false,comp=false;function onS(){ticking=false;var y=window.pageYOffset;
  if(!comp&&y>80){comp=true;top.classList.add('compact')}else if(comp&&y<10){comp=false;top.classList.remove('compact')}}
 window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onS)}},{passive:true});onS()}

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
 var SUB={2026:0,2027:0,2028:0,2029:10,2030:20,2031:30,2032:40,2033:100}; /* % de IBS no lugar de ICMS/ISS */
 var T={
 2026:{n:'Ano de teste',c:'CBS de 0,9% e IBS de 0,1% destacados na nota, com dispensa de recolhimento nas condições da lei. PIS, Cofins, ICMS e ISS seguem como hoje.',s:'As alíquotas de teste não se aplicam ao Simples Nacional. Você segue recolhendo como hoje.'},
 2027:{n:'CBS e Imposto Seletivo entram',c:'A CBS substitui PIS e Cofins, com crédito sobre as compras, e começa a cobrança do Imposto Seletivo. O IBS segue em teste (0,1%). ICMS e ISS continuam em 100%.',s:'No Simples, a parte de PIS e Cofins da guia passa a ser CBS. A empresa poderá avaliar a opção pelo regime regular de CBS e IBS, que gera crédito integral para clientes empresas.'},
 2028:{n:'CBS plena, IBS ainda em teste',c:'CBS plena, no lugar de PIS e Cofins. IBS em teste (0,1%). ICMS e ISS continuam em 100%.',s:'Mesma situação de 2027. É um bom momento para comparar, com o contador, ficar no Simples ou optar pelo regime regular.'},
 2029:{n:'Começa a troca de ICMS e ISS pelo IBS',c:'ICMS e ISS caem para 90% e o IBS passa a valer em 10%.',s:'A parte de ICMS e ISS da guia do Simples vai sendo trocada pelo IBS, no mesmo ritmo.'},
 2030:{n:'Troca em 20%',c:'ICMS e ISS em 80%; IBS em 20%.',s:'A parte de ICMS e ISS da guia continua sendo trocada pelo IBS.'},
 2031:{n:'Troca em 30%',c:'ICMS e ISS em 70%; IBS em 30%.',s:'A troca segue em andamento dentro do Simples.'},
 2032:{n:'Troca em 40%',c:'ICMS e ISS em 60%; IBS em 40%.',s:'A troca segue em andamento dentro do Simples.'},
 2033:{n:'Modelo novo completo',c:'ICMS e ISS deixam de existir. Vale só o IBS, junto com a CBS.',s:'O Simples continua, com CBS e IBS dentro da guia, e a opção pelo regime regular permanece.'}};
 var LB={simples:'No Simples Nacional',presumido:'No Lucro Presumido',real:'No Lucro Real'};
 var NOTE={simples:'No Simples você continua pagando uma guia única. O que muda é o que existe dentro dela.',presumido:'IRPJ e CSLL não mudam. PIS, Cofins, ICMS e ISS vão sendo trocados por CBS e IBS.',real:'IRPJ e CSLL não mudam. PIS, Cofins, ICMS e ISS vão sendo trocados por CBS e IBS, com crédito no regime não cumulativo.'};
 var LEG={simples:[['k0','Como é hoje'],['k2','CBS (no lugar de PIS e Cofins)'],['k4','IBS (no lugar de ICMS e ISS)'],['k5','Não muda no Simples']],
  other:[['k0','PIS, Cofins'],['k2','CBS'],['k3','ICMS, ISS'],['k4','IBS']]};
 var st={r:'simples',a:2026},H=150,BASE=210,GW=72,X0=40,ns='http://www.w3.org/2000/svg';
 function el(t,a,p){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
 var yb=document.querySelector('.years'),ybox=document.getElementById('rf-yb'),leg=document.getElementById('rf-leg'),note=document.getElementById('rf-note'),labs={},sel;
 function stack(x,old,nw,cOld,cNew,g,test){
  var ho=H*old/100,hn=H*nw/100;
  if(old>0)el('rect',{class:'sb '+cOld,x:x,y:BASE-ho,width:24,height:ho,rx:3},g);
  if(nw>0)el('rect',{class:'sb '+cNew,x:x,y:BASE-ho-hn,width:24,height:hn,rx:3},g);
  if(test)el('rect',{class:'sb '+cNew,x:x,y:BASE-ho-3,width:24,height:3,rx:1.5},g)}
 function txt(g,x,y,s,c){var t=el('text',{x:x,y:y,'text-anchor':'middle',class:'ct '+(c||'')},g);t.textContent=s}
 function cell(g,x,y,w,h,k,label,tc){el('rect',{class:'sb '+k,x:x,y:y,width:w,height:h,rx:6},g);if(label)txt(g,x+w/2,y+h/2+4,label,tc)}
 function build(){
  while(SV.firstChild)SV.removeChild(SV.firstChild);labs={};
  sel=el('rect',{class:'sel',x:X0,y:14,width:GW,height:236,rx:10},SV);
  var sm=st.r==='simples';
  if(sm){
   var rows=[['PIS e Cofins',40],['ICMS e ISS',110],['IRPJ, CSLL, CPP e demais',180]];
   rows.forEach(function(r){var t=el('text',{x:X0+4,y:r[1]-6,class:'rl'},SV);t.textContent=r[0]});
  }
  YRS.forEach(function(y,i){
   var x=X0+i*GW,g=el('g',{class:'col',tabindex:0,role:'button','aria-label':'Ver '+y},SV),s=SUB[y];
   el('rect',{x:x,y:14,width:GW,height:236,fill:'transparent'},g);
   if(sm){
    cell(g,x+4,40,GW-8,34,y>=2027?'k2':'k0',y>=2027?'CBS':'hoje',y>=2027?'dk':'');
    if(s===0)cell(g,x+4,110,GW-8,34,'k0','hoje');
    else{var w=GW-8,wi=w*s/100;cell(g,x+4,110,w-wi,34,'k0','');cell(g,x+4+w-wi,110,wi,34,'k4',s>=100?'IBS':'',s>=100?'lt':'');
     if(s<100)txt(g,x+GW/2,160,'IBS '+s+'%','pc')}
    cell(g,x+4,180,GW-8,34,'k5','igual');
   }else{
    var fed=y>=2027?[0,100]:[100,0];
    stack(x+10,fed[0],fed[1],'k0','k2',g,y===2026);
    stack(x+38,100-s,s,'k3','k4',g,y<=2028);
   }
   labs[y]=el('text',{x:x+GW/2,y:BASE+(sm?40:22),'text-anchor':'middle'},g);labs[y].textContent=y;
   g.addEventListener('click',function(){pick(y)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(y)}});
  });
  if(sm){var t1=el('text',{x:X0+4,y:236,class:'rl'},SV);t1.textContent=''}
  leg.innerHTML=LEG[sm?'simples':'other'].map(function(l){return '<span><i class="'+l[0]+'"></i>'+l[1]+'</span>'}).join('');
  note.textContent=NOTE[st.r];
 }
 YRS.forEach(function(y){var bt=document.createElement('button');bt.textContent=y;bt.dataset.ano=y;bt.type='button';bt.setAttribute('aria-pressed',y===2026);bt.addEventListener('click',function(){pick(y)});yb.appendChild(bt)});
 function pick(y){st.a=y;draw()}
 function bars(y){
  var s=SUB[y],fed=y>=2027?100:0,sm=st.r==='simples';
  function row(l,a,ka,b,kb,tx){return '<div class="yr"><span class="yl">'+l+'</span><span class="yt"><i class="'+ka+'" style="width:'+a+'%"></i><i class="'+kb+'" style="width:'+b+'%"></i></span><span class="yv">'+tx+'</span></div>'}
  var h=row(sm?'PIS e Cofins':'PIS, Cofins e CBS',100-fed,'k0',fed,'k2',fed?'CBS 100%':(y===2026?'como hoje; CBS em teste (0,9%)':'como hoje'));
  var ic=s===0?(y<=2028?'ICMS e ISS 100%; IBS em teste (0,1%)':'ICMS e ISS 100%'):'ICMS e ISS '+(100-s)+'% · IBS '+s+'%';
  h+=row(sm?'ICMS e ISS':'ICMS, ISS e IBS',100-s,'k3',s,'k4',ic);
  if(sm)h+=row('IRPJ, CSLL e CPP',0,'k5',100,'k5','não mudam');
  return h}
 function draw(){
  var t=T[st.a],tx=st.r==='simples'?t.s:t.c;
  if(st.r==='presumido'&&st.a>=2027)tx+=' O IRPJ e a CSLL não mudam com a reforma.';
  if(st.r==='real'&&st.a>=2027)tx+=' O IRPJ e a CSLL não mudam com a reforma. No regime não cumulativo, o crédito de CBS e IBS vale como regra geral.';
  sel.setAttribute('x',X0+YRS.indexOf(st.a)*GW);
  YRS.forEach(function(y){labs[y].setAttribute('class',y===st.a?'act':'')});
  [].forEach.call(yb.children,function(x){var on=+x.dataset.ano===st.a;x.setAttribute('aria-pressed',on);if(on&&yb.scrollWidth>yb.clientWidth){yb.scrollLeft=x.offsetLeft-(yb.clientWidth-x.offsetWidth)/2}});
  var s=SUB[st.a],es=s===0?(st.a<=2028?'ICMS e ISS: 100% · IBS: só em teste (0,1%)':'ICMS e ISS: 100%'):'ICMS e ISS: '+(100-s)+'% · IBS: '+s+'%';
  ybox.innerHTML=bars(st.a);
  RF.innerHTML='<span class="pill">'+st.a+'</span><h3>'+esc(t.n)+'</h3><p class="small"><b>'+LB[st.r]+'</b></p><p>'+esc(tx)+'</p><p class="small">'+es+' (parte estadual e municipal).</p>';
 }
 document.querySelectorAll('.seg button').forEach(function(x){x.addEventListener('click',function(){
  document.querySelectorAll('.seg button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});st.r=x.dataset.regime;build();draw()})});
 build();draw();
}

/* ---- Diagnóstico: 4 perguntas; critérios A APROVAR PELO CLIENTE ---- */
var Q=[
 {k:'rev',q:'Há quanto tempo o regime tributário da sua empresa não é revisado?',o:[['novo','Foi revisado neste ano'],['velho','Há mais de um ano'],['nunca','Nunca foi revisado']]},
 {k:'fat',q:'Qual o faturamento dos últimos 12 meses?',o:[['ate81','Até R$ 81 mil'],['ate360','De R$ 81 mil a R$ 360 mil'],['ate48','De R$ 360 mil a R$ 4,8 milhões'],['acima','Acima de R$ 4,8 milhões']]},
 {k:'func',q:'A empresa tem funcionários registrados?',o:[['sim','Sim'],['nao','Não']]},
 {k:'cli',q:'Quem compra mais de você?',o:[['emp','Outras empresas'],['pf','Consumidor final'],['mix','Os dois']]}];
var FD=document.getElementById('diag');
if(FD){
 var sg=document.querySelectorAll('#d-segs li');function seg(n){sg.forEach(function(x,k){x.className=k<n?'done':k===n?'cur':''})}var ans={},i=0,box=document.getElementById('d-q'),stp=document.getElementById('d-step'),prev=document.getElementById('d-prev'),out=document.getElementById('diag-out'),bar=document.getElementById('d-bar');
 function show(){var q=Q[i];stp.textContent='Pergunta '+(i+1)+' de '+Q.length;prev.hidden=i===0;seg(i);
  box.style.animation='none';box.offsetWidth;box.style.animation='';
  box.innerHTML='<h3>'+esc(q.q)+'</h3>'+q.o.map(function(o){return '<button type="button" class="opt" data-v="'+o[0]+'">'+esc(o[1])+'</button>'}).join('');if(i>0||ans._f){var f0=box.querySelector('.opt');f0&&f0.focus({preventScroll:true})}}
 box.addEventListener('keydown',function(e){var k=e.key,d=(k==='ArrowDown'||k==='ArrowRight')?1:(k==='ArrowUp'||k==='ArrowLeft')?-1:0;if(!d)return;var o=[].slice.call(box.querySelectorAll('.opt')),c=o.indexOf(document.activeElement);if(c<0)c=d>0?-1:0;e.preventDefault();o[(c+d+o.length)%o.length].focus()});
 box.addEventListener('click',function(e){var o=e.target.closest('.opt');if(!o)return;ans._f=1;ans[Q[i].k]=o.dataset.v;i++;if(i<Q.length)show();else result()});
 prev.addEventListener('click',function(){if(i>0){i--;show()}});
 function result(){
  var p=[],sc=0;
  if(ans.rev==='nunca'){sc+=35;p.push('O regime nunca foi revisado. Uma simulação pode mostrar se há outro mais vantajoso.')}
  if(ans.rev==='velho'){sc+=20;p.push('Faz mais de um ano que o regime não é revisado. O faturamento e a margem podem ter mudado.')}
  if(ans.fat==='ate81'){sc+=5;p.push('Com faturamento até R$ 81 mil, vale conferir se o MEI atende a atividade e o crescimento que você espera.')}
  if(ans.fat==='ate360')sc+=10;
  if(ans.fat==='ate48'){sc+=20;p.push('Nessa faixa, a comparação entre Simples, Presumido e Real costuma fazer diferença.')}
  if(ans.fat==='acima'){sc+=30;p.push('Se hoje a empresa estiver no Simples Nacional, vale conferir o enquadramento, porque o limite anual dele é de R$ 4,8 milhões.')}
  if(ans.func==='sim'){sc+=10;p.push('Com funcionários, manter folha, eSocial e encargos em dia ajuda a evitar multas.')}
  if(ans.cli==='emp'){sc+=15;p.push('Vender para empresas pode ficar mais sensível à reforma tributária, por causa dos créditos de CBS e IBS. Veja a seção da reforma tributária.')}
  if(ans.cli==='mix')sc+=8;
  if(!p.length)p.push('Nenhum ponto crítico apareceu. Mesmo assim, uma revisão anual com o contador é boa prática.');
  var lvl=sc>=50?['Vale uma revisão','#8A5A00']:sc>=25?['Vale uma conferência','#7A6210']:['Sem alertas por ora','#2C8A3A'];
  var ang=-90+Math.min(sc,90)/90*180;
  var L={novo:'revisado neste ano',velho:'revisado há mais de um ano',nunca:'nunca revisado'},F={ate81:'até R$ 81 mil',ate360:'R$ 81 mil a R$ 360 mil',ate48:'R$ 360 mil a R$ 4,8 milhões',acima:'acima de R$ 4,8 milhões'},FU={sim:'tem funcionários',nao:'sem funcionários'},C={emp:'vende para empresas',pf:'vende para consumidor final',mix:'vende para empresas e consumidor final'};
  var msg='Olá! Fiz o diagnóstico no site da Mendes Freitas. Regime '+L[ans.rev]+'; faturamento '+F[ans.fat]+'; '+FU[ans.func]+'; '+C[ans.cli]+'. Resultado: '+lvl[0].toLowerCase()+'. Quero conversar.';
  seg(Q.length);FD.hidden=true;out.hidden=false;
  var rows=[['Regime',L[ans.rev]],['Faturamento',F[ans.fat]],['Funcionários',FU[ans.func]],['Clientes',C[ans.cli]]];
  out.innerHTML='<p class="step">Resultado</p><h3 class="lv" style="color:'+lvl[1]+'">'+lvl[0]+'</h3><p class="small">Indicação geral a partir das suas 4 respostas. Não é um diagnóstico contábil.</p>'+
   '<h4>O que suas respostas indicam</h4><ul><li>'+p.map(esc).join('</li><li>')+'</li></ul>'+
   '<h4>Suas respostas</h4><dl class="ans">'+rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'}).join('')+'</dl>'+
   '<p class="small"><b>Resultado estimado.</b> Não substitui a análise de um contador.</p><p><a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">Enviar resultado no WhatsApp</a> <button type="button" class="btn ghost sm" id="d-again">Refazer</button></p>';
  out.setAttribute('tabindex','-1');out.focus({preventScroll:true});
  document.getElementById('d-again').addEventListener('click',function(){ans={};i=0;out.hidden=true;FD.hidden=false;show()});
 }
 show();
}
[].forEach.call(document.querySelectorAll('.seg,.years'),function(g){g.addEventListener('keydown',function(e){var k=e.key;if(k!=='ArrowRight'&&k!=='ArrowLeft'&&k!=='Home'&&k!=='End')return;var b=[].slice.call(g.querySelectorAll('button')),c=b.indexOf(document.activeElement);if(c<0)return;e.preventDefault();var n=k==='Home'?0:k==='End'?b.length-1:(c+(k==='ArrowRight'?1:-1)+b.length)%b.length;b[n].focus();b[n].click()})});
var mb=document.getElementById('mapbtn'),mc=document.getElementById('mapcard');
if(mb&&mc){mb.addEventListener('click',function(){var f=document.createElement('iframe');f.src=mc.dataset.src;f.title='Mapa do escritório, Google Maps';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.setAttribute('allowfullscreen','');mc.innerHTML='';mc.appendChild(f)})}
})();
