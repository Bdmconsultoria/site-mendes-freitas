(function(){
var WA='5511965120098'; /* CONFIRMAR com o cliente */
var b=document.querySelector('.menu'),n=document.getElementById('nav');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- Reforma tributária: EC 132/2023 e LC 214/2025. TEXTOS A APROVAR PELO CLIENTE (contrato 5.2) ---------- */
var RF=document.getElementById('rf-out');
if(RF){
 var PCT={2026:[100,0],2027:[100,0],2028:[100,0],2029:[90,10],2030:[80,20],2031:[70,30],2032:[60,40],2033:[0,100]};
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
 var st={r:'simples',a:2026};
 function draw(){
  var t=T[st.a],p=PCT[st.a],txt=st.r==='simples'?t.s:t.c;
  if(st.r==='presumido'&&st.a>=2027)txt+=' O IRPJ e a CSLL não mudam com a reforma.';
  if(st.r==='real'&&st.a>=2027)txt+=' O IRPJ e a CSLL não mudam com a reforma. No regime não cumulativo, o crédito de CBS e IBS vale como regra geral.';
  document.getElementById('b-old').style.setProperty('--w',p[0]+'%');document.getElementById('b-new').style.setProperty('--w',p[1]+'%');
  document.getElementById('v-old').textContent=p[0]+'%';document.getElementById('v-new').textContent=p[1]+'%';
  RF.innerHTML='<h3>'+st.a+': '+esc(t.n)+'</h3><p><b>'+LB[st.r]+':</b> '+esc(txt)+'</p>';
 }
 document.querySelectorAll('.tabs button').forEach(function(x){x.addEventListener('click',function(){
  document.querySelectorAll('.tabs button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});st.r=x.dataset.regime;draw()})});
 document.querySelectorAll('.years button').forEach(function(x){x.addEventListener('click',function(){
  document.querySelectorAll('.years button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});st.a=+x.dataset.ano;draw()})});
 draw();
}

/* ---------- Diagnóstico: 4 perguntas; critérios A APROVAR PELO CLIENTE ---------- */
var Q=[
 {k:'rev',q:'Há quanto tempo o regime tributário da sua empresa não é revisado?',o:[['novo','Foi revisado neste ano'],['velho','Há mais de um ano'],['nunca','Nunca foi revisado']]},
 {k:'fat',q:'Qual o faturamento dos últimos 12 meses?',o:[['ate81','Até R$ 81 mil'],['ate360','De R$ 81 mil a R$ 360 mil'],['ate48','De R$ 360 mil a R$ 4,8 milhões'],['acima','Acima de R$ 4,8 milhões']]},
 {k:'func',q:'A empresa tem funcionários registrados?',o:[['sim','Sim'],['nao','Não']]},
 {k:'cli',q:'Quem compra mais de você?',o:[['emp','Outras empresas'],['pf','Consumidor final'],['mix','Os dois']]}];
var FD=document.getElementById('diag');
if(FD){
 var ans={},i=0,box=document.getElementById('d-q'),stp=document.getElementById('d-step'),prev=document.getElementById('d-prev'),out=document.getElementById('diag-out');
 function show(){
  var q=Q[i];stp.textContent='Pergunta '+(i+1)+' de '+Q.length;prev.hidden=i===0;
  box.innerHTML='<h3>'+esc(q.q)+'</h3>'+q.o.map(function(o){return '<button type="button" class="opt" data-v="'+o[0]+'">'+esc(o[1])+'</button>'}).join('');
  box.querySelector('.opt').focus({preventScroll:true});
 }
 box.addEventListener('click',function(e){var o=e.target.closest('.opt');if(!o)return;ans[Q[i].k]=o.dataset.v;i++;if(i<Q.length)show();else result()});
 prev.addEventListener('click',function(){if(i>0){i--;show()}});
 function result(){
  var p=[];
  if(ans.rev==='nunca')p.push('O regime nunca foi revisado. Uma simulação pode mostrar se há outro mais vantajoso.');
  if(ans.rev==='velho')p.push('Faz mais de um ano que o regime não é revisado. O faturamento e a margem podem ter mudado.');
  if(ans.fat==='ate81')p.push('Com faturamento até R$ 81 mil, vale conferir se o MEI atende a atividade e o crescimento que você espera.');
  if(ans.fat==='ate48')p.push('Nessa faixa, a comparação entre Simples, Presumido e Real costuma fazer diferença.');
  if(ans.fat==='acima')p.push('Acima de R$ 4,8 milhões a empresa não pode estar no Simples Nacional. Confirme o enquadramento.');
  if(ans.func==='sim')p.push('Com funcionários, manter folha, eSocial e encargos em dia ajuda a evitar multas.');
  if(ans.cli==='emp')p.push('Vender para empresas pode ficar mais sensível à reforma tributária, por causa dos créditos de CBS e IBS. Veja a seção da reforma tributária.');
  if(!p.length)p.push('Nenhum ponto crítico apareceu. Mesmo assim, uma revisão anual com o contador é boa prática.');
  var L={novo:'revisado neste ano',velho:'revisado há mais de um ano',nunca:'nunca revisado'},F={ate81:'até R$ 81 mil',ate360:'R$ 81 mil a R$ 360 mil',ate48:'R$ 360 mil a R$ 4,8 milhões',acima:'acima de R$ 4,8 milhões'},FU={sim:'tem funcionários',nao:'sem funcionários'},C={emp:'vende para empresas',pf:'vende para consumidor final',mix:'vende para empresas e consumidor final'};
  var msg='Olá! Fiz o diagnóstico no site da Mendes Freitas. Regime '+L[ans.rev]+'; faturamento '+F[ans.fat]+'; '+FU[ans.func]+'; '+C[ans.cli]+'. Quero conversar.';
  FD.hidden=true;out.hidden=false;
  out.innerHTML='<h3>Pontos de atenção</h3><ul><li>'+p.map(esc).join('</li><li>')+'</li></ul><p class="small"><b>Resultado estimado.</b> Não substitui a análise de um contador.</p><p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">Enviar resultado no WhatsApp</a> <button type="button" class="btn ghost" id="d-again">Refazer</button></p>';
  document.getElementById('d-again').addEventListener('click',function(){ans={};i=0;out.hidden=true;FD.hidden=false;show()});
 }
 show();
}
})();
