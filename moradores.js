/* Moradores com missões, selos e certificado. Usa as variáveis do jogo (mesmo escopo global). */
// q: por ano -> [pergunta, CORRETA, errada, errada]   obra: índice da peça que faz o morador voltar
const MISSOES=[
 {id:'mestre',img:'mestre',obra:0,pos:[4.6,2],nome:'Mestre de obras',selo:'Obras',
  fala:'A entrada voltou! Antes de seguir, preciso conferir o material.',
  q:{2:['Chegaram 2 caixas com 10 pregos cada e mais 4 pregos soltos. Quantos pregos são?','24','16','204'],
     5:['Preciso de 45 sacos de cimento. Cada viagem traz 8 sacos. Qual é o menor número de viagens?','6','5','7'],
     9:['Um piso de 4 m por 5 m usa lajotas de 0,5 m de lado. Quantas lajotas, sem perdas?','80','40','20']}},
 {id:'encanadora',img:'encanadora',obra:14,pos:[-5,-24],nome:'Encanadora',selo:'Saneamento',
  fala:'Água e esgoto em canos separados. Ajude-me a calcular e depois avise o mestre.',
  leva:['o projeto da rede de água','mestre'],
  q:{2:['Tenho 30 canos e já usei 12. Quantos ainda tenho?','18','22','42'],
     5:['Uma torneira pingando perde 2 litros por hora. Quanto perde em um dia inteiro?','48 litros','24 litros','12 litros'],
     9:['Uma caixa enche 120 litros em 5 minutos. No mesmo ritmo, em quanto tempo enche 600 litros?','25 minutos','24 minutos','100 minutos']}},
 {id:'professora',img:'professora',obra:41,nome:'Professora',selo:'Educação',
  fala:'As aulas voltaram! Falta levar a lista de livros para a biblioteca.',
  leva:['a lista de livros','bibliotecario'],
  q:{2:['Qual palavra completa a frase “A turma ___ para a escola”?','voltou','voltaram','voltamos'],
     5:['Em “Os alunos chegaram cedo e eles estavam felizes”, a palavra “eles” se refere a:','os alunos','os professores','os livros'],
     9:['Em “Estudou muito, logo foi bem”, a palavra “logo” indica:','conclusão','tempo','oposição']}},
 {id:'bibliotecario',img:'bibliotecario',obra:43,nome:'Bibliotecário',selo:'Leitura',
  fala:'Que alegria ver as estantes de pé! A professora pediu um livro.',
  leva:['o livro para a turma','professora'],
  q:{2:['Para achar “gato” no dicionário, em que letra devo procurar?','G','A','T'],
     5:['Um livro de poemas é organizado principalmente em:','versos e estrofes','tabelas e gráficos','manchetes e colunas'],
     9:['O sumário de um livro serve para:','localizar as partes e suas páginas','dar a opinião de um crítico','explicar as palavras difíceis']}},
 {id:'medica',img:'medica',obra:45,nome:'Médica',selo:'Saúde',
  fala:'O hospital está aberto. Confira comigo e leve o aviso sobre água limpa.',
  leva:['o aviso sobre água limpa','encanadora'],
  q:{2:['O remédio é tomado às 8 horas e de novo 4 horas depois. A que horas é a segunda vez?','12 horas','4 horas','10 horas'],
     5:['Há 3 alas com 16 leitos cada e 9 estão ocupados. Quantos estão livres?','39','48','57'],
     9:['Dos 240 atendimentos do mês, 35% foram de crianças. Quantos foram?','84','72','96']}},
 {id:'bombeiro',img:'bombeiro',obra:48,nome:'Bombeiro',selo:'Segurança',
  fala:'Quartel pronto! Preciso levar um kit de socorro ao hospital.',
  leva:['o kit de primeiros socorros','medica'],
  q:{2:['Numa emergência de incêndio, ligamos para o número:','193','123','100'],
     5:['A placa “Saída de emergência” serve para:','mostrar por onde sair com segurança','avisar que a porta está trancada','indicar onde guardar o material'],
     9:['Um caminhão leva 6.000 litros e gasta 400 litros por minuto. A água dura:','15 minutos','12 minutos','24 minutos']}},
 {id:'catador',img:'catador',obra:49,nome:'Agente de reciclagem',selo:'Meio ambiente',
  fala:'Lixo separado vira renda. Leve este material reaproveitado para a aula de arte.',
  leva:['a caixa de material reaproveitado','professora'],
  q:{2:['Uma garrafa de vidro deve ir para a coleta de:','vidro','papel','restos de comida'],
     5:['Juntamos 36 kg de papel e vendemos a R$ 0,50 o quilo. Quanto recebemos?','R$ 18,00','R$ 36,00','R$ 72,00'],
     9:['De 500 kg coletados, 3/5 são recicláveis. Quantos quilos são?','300 kg','200 kg','350 kg']}},
 {id:'carteiro',img:'carteira',obra:52,nome:'Carteira',selo:'Comunicação',
  fala:'As cartas voltaram a circular. Chegou uma encomenda para a biblioteca.',
  leva:['a encomenda de livros','bibliotecario'],
  q:{2:['Numa carta, o nome de quem vai receber é o:','destinatário','remetente','carteiro'],
     5:['“Segue anexo o recibo.” A palavra “anexo” quer dizer:','junto com a mensagem','enviado outro dia','devolvido ao autor'],
     9:['Uma carta que pede ao responsável o conserto de uma rua é, principalmente:','uma solicitação','uma crônica','um anúncio']}},
 {id:'motorista',img:'motorista',obra:54,nome:'Motorista',selo:'Transporte',
  fala:'A rodoviária funciona! Ajude no horário e leve o malote aos Correios.',
  leva:['o malote de cartas','carteiro'],
  q:{2:['O ônibus sai às 9 horas e a viagem leva 2 horas. Ele chega às:','11 horas','7 horas','10 horas'],
     5:['Os ônibus saem de 25 em 25 minutos a partir das 7h00. O quarto ônibus sai às:','8h15','8h40','7h50'],
     9:['A 60 km/h, um ônibus percorre 90 km em:','1 h 30 min','1 h 50 min','2 h 30 min']}},
 {id:'padeiro',img:'padeiro',obra:55,nome:'Padeiro',selo:'Alimentação',
  fala:'O forno acendeu! Faça o troco comigo e leve pão quente aos bombeiros.',
  leva:['a cesta de pães','bombeiro'],
  q:{2:['O pão custa 3 reais. Paguei com 10 reais. Qual é o troco?','7 reais','13 reais','3 reais'],
     5:['Cada pão custa R$ 0,75. Quanto custam 8 pães?','R$ 6,00','R$ 5,60','R$ 8,75'],
     9:['A receita usa 3 kg de farinha para 90 pães. Para 150 pães são necessários:','5 kg','4,5 kg','6 kg']}}];
const PNPC={mestre:222,encanadora:191,professora:192,bibliotecario:201,medica:188,bombeiro:213,catador:201,carteira:204,motorista:205,padeiro:203}; // largura para 600 de altura
let NPCS=[];
const pronta=i=>i<S.f*5||(Math.floor(i/5)===S.f&&S.feitos.includes(i%5));
const mis=()=>S.mis||(S.mis={});
const selos=()=>MISSOES.filter(m=>mis()[m.id]===2).length;
function lugar(m){if(m.pos)return m.pos;const n=m.obra-40,[x,z,w,d]=LOTES[n];if(n===14)return[x+w/2,z+d+5.6];return[x+w/2+2.7,z+d+([10,11,14].includes(n)?2.9:1.7)]}
function icone(txt,cor){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle=cor;g.beginPath();g.arc(48,48,44,0,7);g.fill();g.fillStyle='#14303f';g.font='bold 62px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,48,52);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function povoarNPC(){const tm={'!':icone('!','#ffd35a'),'▼':icone('▼','#7be08a')};
 NPCS=MISSOES.map((m,k)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:texW(m.img),alphaTest:.45}));sp.center.set(.5,0);sp.scale.set(2.3*PNPC[m.img]/600,2.3,1);
  const mk=new THREE.Sprite(new THREE.SpriteMaterial({map:tm['!'],depthTest:true}));mk.scale.set(.55,.55,1);sp.userData={npc:k};sp.visible=mk.visible=false;cena.add(sp,mk);const[x,z]=lugar(m);return{m,sp,mk,tm,x,z,fase:k*1.7}})}
function npcQuadro(t){let alvo=null,md=1e9;
 for(const n of NPCS){const v=pronta(n.m.obra);n.sp.visible=v;if(!v){n.mk.visible=false;continue}
  /* os moradores ficam parados no lugar deles */
  const x=n.x;n.sp.position.set(x,0,n.z);
  const st=mis()[n.m.id],recebe=MISSOES.some(o=>mis()[o.id]===1&&o.leva&&o.leva[1]===n.m.id);
  n.mk.visible=recebe||!st;n.mk.material.map=n.tm[recebe?'▼':'!'];n.mk.position.set(x,2.75+Math.sin(t*3+n.fase)*.07,n.z)}
 /* entrega em andamento: mostra a mais próxima */
 for(const o of MISSOES){if(mis()[o.id]!==1||!o.leva)continue;const n=NPCS.find(n=>n.m.id===o.leva[1]),d=Math.hypot(n.x-J.x,n.z-J.z);if(d<md){md=d;alvo={o,n,d}}}
 const e=$('missao');if(!alvo||orbita){e.style.display='none';return}
 let a=Math.atan2(-(alvo.n.x-J.x),-(alvo.n.z-J.z))-J.yaw;const s=['↑','↖','←','↙','↓','↘','→','↗'][((Math.round(a/(Math.PI/4))%8)+8)%8];
 const txt=`Levar ${alvo.o.leva[0]} → ${alvo.n.m.nome} · ${Math.round(alvo.d)} m ${s}`;if(e.textContent!==txt)e.textContent=txt;e.style.top=$('hud').offsetHeight+16+'px';e.style.display=''}
/* destino da seta quando não há bloco ?: entrega em andamento, depois pedido de morador, depois o castelo */
function rumoLivre(){const d=n=>Math.hypot(n.x-J.x,n.z-J.z),maisPerto=l=>l.sort((a,b)=>d(a)-d(b))[0];
 let n=maisPerto(MISSOES.filter(o=>mis()[o.id]===1&&o.leva).map(o=>NPCS.find(n=>n.m.id===o.leva[1])));
 if(n)return{x:n.x,z:n.z,nome:n.m.nome,perto:'Clique em '+n.m.nome,sub:'Entregar o pedido'};
 n=maisPerto(NPCS.filter(n=>n.sp.visible&&!mis()[n.m.id]&&(!n.m.leva||pronta(MISSOES.find(o=>o.id===n.m.leva[1]).obra))));
 if(n)return{x:n.x,z:n.z,nome:n.m.nome,perto:'Clique em '+n.m.nome,sub:'Tem um pedido de ajuda'};
 return{x:0,z:-70,nome:'Castelo',perto:'Você chegou ao castelo',sub:'A cidade está completa'}}
function cartaoMorador(m,html){$('cartao').classList.remove('grande');$('cartao').innerHTML=`<img class="retrato" src="${URLI(m.img+'.webp')}" alt=""><h2>${m.nome}</h2>`+html;$('veu').classList.add('on')}
function botao(txt,fn,cls){const b=document.createElement('button');b.className=cls||'bt';b.textContent=txt;b.onclick=fn;$('cartao').appendChild(b);return b}
function falarCom(k){const m=MISSOES[k];soltar();Som.toca('clique',.7);
 /* primeiro, as entregas para esta pessoa */
 const chega=MISSOES.filter(o=>mis()[o.id]===1&&o.leva&&o.leva[1]===m.id);
 if(chega.length){for(const o of chega){mis()[o.id]=2}salvar();Som.toca('fase',.8);
  cartaoMorador(m,`<p>Você trouxe ${chega.map(o=>o.leva[0]).join(' e ')}. Muito obrigado pela ajuda!</p>`+chega.map(o=>seloHTML(o,true)).join(''));botao('Continuar',()=>{fechar();if(!mis()[m.id])falarCom(k)});return}
 const st=mis()[m.id];
 if(st===2){cartaoMorador(m,'<p>Obrigado pela ajuda! A cidade ficou melhor com você por aqui.</p>');botao('Voltar à cidade',fechar);return}
 if(st===1){cartaoMorador(m,`<p>Falta entregar ${m.leva[0]} a: <b>${MISSOES.find(o=>o.id===m.leva[1]).nome}</b>. Siga a indicação no alto da tela.</p>`);botao('Voltar à cidade',fechar);return}
 if(m.leva&&!pronta(MISSOES.find(o=>o.id===m.leva[1]).obra)){cartaoMorador(m,'<p>Volte depois que mais um pouco da cidade estiver de pé. Terei uma missão para você.</p>');botao('Voltar à cidade',fechar);return}
 const[txt,certa,...erradas]=m.q[S.ano];
 cartaoMorador(m,`<p>${m.fala}</p><div class="enun"></div><div id="ops"></div><p id="ret"></p>`);$('cartao').querySelector('.enun').textContent=txt;
 const sair=botao('Depois eu ajudo',fechar,'bt2');let feito=false,erros=0;
 mix([certa,...erradas]).forEach((o,i)=>{const b=document.createElement('button');b.className='op';b.textContent='ABC'[i]+') '+o;b.onclick=()=>{if(feito||b.disabled)return;
   if(o!==certa){b.classList.add('no');b.disabled=true;erros++;Som.toca('erro',.8);$('ret').textContent=erros>1?'Releia a pergunta com calma antes de escolher.':'Ainda não. Pense de novo.';return}
   feito=true;b.classList.add('ok');Som.toca('certo',.9);mis()[m.id]=m.leva?1:2;salvar();sair.remove();
   $('ret').textContent=m.leva?`Isso! Agora leve ${m.leva[0]} a: ${MISSOES.find(o=>o.id===m.leva[1]).nome}.`:'Isso! Material conferido.';
   if(!m.leva){$('ret').insertAdjacentHTML('afterend',seloHTML(m,true));Som.toca('fase',.8)}
   botao('Continuar',fechar)};$('ops').appendChild(b)})}
const seloHTML=(m,ganho)=>`<div class="selo${ganho?'':' falta'}"><img src="${URLI('selo.webp')}" alt=""><b>${m.selo}</b><small>${ganho?'conquistado':pronta(m.obra)?'ajude: '+m.nome:'ainda em ruínas'}</small></div>`;
function album(){if(!ativo||ocupado||orbita)return;soltar();$('cartao').classList.remove('grande');
 $('cartao').innerHTML=`<h2>Meus selos: ${selos()} de ${MISSOES.length}</h2><p>Os moradores com <b>!</b> sobre a cabeça têm uma missão.</p><div class="selos">${MISSOES.map(m=>seloHTML(m,mis()[m.id]===2)).join('')}</div>`;
 if(S.f>=8)botao('Ver meu certificado',certificado);else{const p=document.createElement('p');p.innerHTML='<small>O certificado aparece quando o castelo ficar de pé.</small>';$('cartao').appendChild(p)}
 botao('Voltar à cidade',fechar,'bt2');$('veu').classList.add('on')}
function certificado(volta){soltar();const tudo=S.f>=NF,im=new Image();
 im.onload=()=>{const c=document.createElement('canvas');c.width=1600;c.height=Math.round(1600*im.height/im.width);const g=c.getContext('2d'),H=c.height,y=p=>H*p;g.drawImage(im,0,0,c.width,H);g.textAlign='center';g.fillStyle='#4a2f10';
  const esc=(t,p,px,peso='',max=1100)=>{let s=px;do{g.font=`${peso} ${s}px Georgia, serif`;s-=2}while(g.measureText(t).width>max&&s>14);g.fillText(t,800,y(p))};
  esc('CERTIFICADO DE RECONSTRUTOR',.25,58,'bold');esc('Castelo de Beberibe',.32,34,'italic');esc('Certificamos que',.42,32);
  esc(S.nome,.53,86,'bold italic');g.fillRect(450,y(.555),700,3);
  esc(`${S.turma?'Turma '+S.turma+' · ':''}${S.ano}º ano`,.61,30);
  esc(tudo?'reconstruiu o castelo e toda a cidade, respondendo desafios':'ergueu o grande castelo, respondendo desafios',.68,32);
  esc('de Língua Portuguesa e Matemática.',.73,32);
  esc(`${S.ok.P+S.ok.M} ${S.ok.P+S.ok.M===1?'resposta certa':'respostas certas'} · ${selos()} de ${MISSOES.length} selos · ${new Date().toLocaleDateString('pt-BR')}`,.81,28,'bold');
  const url=c.toDataURL('image/jpeg',.92);$('cartao').classList.remove('grande');
  $('cartao').innerHTML=`<img class="cert" alt="Certificado de ${''}reconstrutor"><div class="ferr"></div>`;$('cartao').querySelector('.cert').src=url;const f=$('cartao').querySelector('.ferr');
  const a=document.createElement('a');a.className='bt';a.textContent='Baixar';a.href=url;a.download='certificado-'+S.nome.replace(/[^\p{L}\p{N}]+/gu,'-')+'.jpg';f.appendChild(a);
  f.appendChild(botao('Imprimir',()=>{const d=document.createElement('div');d.id='folha';const i=new Image();i.src=url;d.appendChild(i);document.body.appendChild(d);document.body.classList.add('imprimindo');i.onload=()=>{window.print();setTimeout(()=>{d.remove();document.body.classList.remove('imprimindo')},500)}}));
  botao('Voltar',typeof volta==='function'?volta:fechar,'bt2');$('veu').classList.add('on')};
 im.src=URLI('certificado.jpg')}
