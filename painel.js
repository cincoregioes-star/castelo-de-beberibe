/* Habilidades, registro dos alunos e painel do professor. Os dados ficam só neste aparelho (localStorage). */
const HAB={
 /* código: [nome, dica para o aluno, o que o professor pode fazer] */
 INF:["Inferência","Junte as pistas do texto: o que elas mostram sem dizer?","Leitura compartilhada: parar e perguntar “que pista mostra isso?”, sublinhando as pistas."],
 LOC:["Localizar informações","Volte ao texto e procure exatamente o que foi perguntado.","Textos curtos (bilhetes, convites, avisos) com perguntas de quem, quando, onde e o quê."],
 CAU:["Causa e consequência","Pergunte: o que aconteceu primeiro e o que veio por causa disso?","Cartões de causa e efeito para formar pares com “porque” e “por isso”."],
 SOM:["Sons, rimas e letras","Fale as palavras em voz baixa e escute o começo e o fim.","Jogos de rima e de troca de letra; caixa de palavras com o mesmo som inicial."],
 SIL:["Sílabas e letras","Bata palmas para cada pedaço da palavra.","Alfabeto móvel: montar, contar e trocar sílabas em duplas."],
 FRA:["Frase e pontuação","Leia a frase em voz alta e veja se ela faz sentido.","Ordenar frases recortadas e ler diálogos observando os sinais."],
 FIN:["Finalidade e gênero do texto","Pense: esse texto serve para quê?","Levar textos reais (receita, cartaz, notícia, campanha) e classificar pela finalidade."],
 VOC:["Vocabulário","Teste cada palavra numa frase sua.","Mural de palavras novas, sinônimos, antônimos e uso do dicionário."],
 ORT:["Ortografia","Lembre a regra ou compare como a palavra aparece nos livros.","Ditado interativo e lista coletiva das dúvidas de escrita mais comuns."],
 GRA:["Gramática e norma-padrão","Ache o verbo e quem pratica a ação antes de escolher.","Reescrita de frases da própria turma: concordância, crase, voz e discurso."],
 SEN:["Efeitos de sentido e linguagem figurada","A palavra está no sentido comum ou quer dizer outra coisa?","Tirinhas, ditados populares e manchetes para discutir humor, ironia e figuras."],
 COE:["Coesão e conectivos","Troque o conectivo por outro e veja qual mantém o sentido.","Completar textos com conectivos e marcar a quem os pronomes se referem."],
 LIN:["Variação linguística","Quem fala, com quem e em que situação?","Comparar fala regional, conversa informal e documento formal sem julgar quem fala."],
 OPI:["Fato e opinião","Dá para conferir? Então é fato. É julgamento? É opinião.","Separar frases de notícias em fato e opinião e procurar a fonte dos dados."],
 TEMA:["Tema e ideia principal","Diga em poucas palavras do que o texto inteiro fala.","Dar título a parágrafos e resumir um texto em uma frase."],
 ARG:["Tese e argumentos","O que o autor defende e com o que ele tenta convencer?","Debate regrado e mapa de tese, argumentos e exemplos."],
 NUM:["Números e sistema de numeração","Olhe o valor de cada algarismo pela posição.","Material dourado, reta numérica e quadro de ordens."],
 ADI:["Adição e subtração","Desenhe o problema: entrou ou saiu? Juntou ou comparou?","Problemas do cotidiano com desenho, material concreto e conferência pela operação inversa."],
 MUL:["Multiplicação e divisão","Pense em grupos iguais.","Organizar objetos em fileiras e repartir em partes iguais."],
 OPE:["Operações e problemas","Separe o que o problema dá, o que pede e quantas etapas tem.","Resolução de problemas em etapas, com estimativa antes da conta."],
 SEQ:["Sequências e padrões","O que muda de um número para o outro?","Sequências com blocos e descoberta da regra em duplas."],
 GEO:["Geometria, perímetro e área","Desenhe a figura e escreva as medidas nela.","Medir a sala e o pátio; montar sólidos; malha quadriculada."],
 MED:["Medidas, tempo e dinheiro","Confira as unidades antes de calcular.","Mercadinho, relógio e fita métrica em situações reais."],
 FRC:["Frações, decimais e porcentagem","Descubra quanto vale o todo e depois a parte.","Discos de fração, preços com desconto e a ligação entre fração, decimal e %."],
 PRO:["Proporcionalidade e escala","Monte uma tabela: se um muda, como o outro muda?","Receitas, mapas e tabelas de grandezas diretas e inversas."],
 ALG:["Álgebra, equações e funções","Faça a mesma operação dos dois lados e confira o resultado no início.","Balança de equações, tabelas de função e substituição para verificar."],
 EST:["Estatística e probabilidade","Organize os dados em ordem e conte os casos.","Pesquisa na turma com tabela e gráfico; sorteios com registro."]
};
/* na mesma ordem do BANCO de cada ano: 24 de Português e 24 de Matemática */
const HABQ={
2:("INF CAU SOM SOM SIL SIL FRA FIN VOC CAU VOC SOM LOC ORT LOC ORT VOC INF FRA GRA SIL CAU SIL FIN "+
   "ADI MUL NUM ADI NUM NUM ADI MUL SEQ GEO GEO MED MED ADI NUM MUL MED MED MUL MUL MUL ADI ADI NUM"+" CAU INF LOC SOM SIL VOC FIN ORT FRA GRA LOC VOC ADI ADI MUL MUL NUM NUM SEQ GEO MED MED ADI MUL").split(' '),
5:("SEN CAU OPI COE FIN SEN COE FIN LIN ORT CAU SEN COE SEN GRA COE FIN GRA COE TEMA SEN FRA SEN LOC "+
   "OPE FRC GEO GEO PRO FRC FRC OPE MED MED FRC OPE GEO PRO MED OPE GEO EST FRC SEQ PRO FRC MED FRC"+" INF OPI COE SEN TEMA FIN GRA ORT LOC VOC FRA CAU OPE OPE FRC FRC MED MED GEO PRO EST SEQ OPE FRC").split(' '),
9:("SEN COE ARG ARG SEN GRA GRA OPI COE ARG COE GRA GRA FIN GRA FRA GRA ARG OPI COE ARG GRA LIN OPI "+
   "GEO GEO ALG PRO ALG FRC ALG GEO NUM PRO EST GEO ALG FRC PRO EST GEO NUM ALG GEO FRC GEO PRO ALG"+" ARG OPI COE GRA SEN FIN LIN TEMA COE GRA ARG SEN ALG ALG NUM NUM FRC PRO GEO GEO GEO EST EST ALG").split(' ')};

const REG={CH:'castelo_reg',
 ler(){try{const r=JSON.parse(localStorage.getItem(this.CH));if(r&&r.alunos)return r}catch(e){}return{alunos:{}}},
 gravar(r){try{localStorage.setItem(this.CH,JSON.stringify(r));return true}catch(e){return false}},
 chave(s){const n=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');return n(s.turma)+'|'+n(s.nome)+'|'+s.ano},
 aluno(r,s){const k=this.chave(s);return r.alunos[k]||(r.alunos[k]={nome:s.nome,turma:s.turma||'',ano:String(s.ano),resp:[],partidas:1,tempo:0,max:0,jogo:null,visto:Date.now()})},
 jogo(s){const r=this.ler(),a=this.aluno(r,s);a.jogo=JSON.parse(JSON.stringify(s));a.tempo=Math.max(a.tempo,Math.round(s.tempo||0));a.max=Math.max(a.max,s.f*5+s.feitos.length);a.visto=Date.now();this.gravar(r)},
 resposta(s,qi,ok,seg,escolha){const r=this.ler(),a=this.aluno(r,s);a.resp.push([qi,ok?1:0,Math.round(seg),Date.now(),escolha]);this.gravar(r)}};

/* ===================== PAINEL ===================== */
const PN={aba:'geral',turma:'',ano:'',mat:'',dias:0,aluno:null,ordem:'pct'};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(a,n)=>n?Math.round(a/n*100):0;
const nivel=(p,n)=>n<3?['poucos','Poucos dados']:p<50?['ruim','Crítico']:p<70?['medio','Atenção']:['bom','Consolidado'];
const selo=(p,n)=>{const[c,t]=nivel(p,n);return`<span class="selo ${c}">${t}</span>`};
const barraP=(p,n)=>`<div class="pbar ${nivel(p,n)[0]}"><i style="width:${p}%"></i></div>`;
const minu=s=>s<60?Math.round(s)+' s':Math.round(s/60)+' min';
const dataBR=t=>new Date(t).toLocaleDateString('pt-BR');

/* alunos e respostas depois dos filtros */
function pnDados(){const r=REG.ler(),lim=PN.dias?Date.now()-PN.dias*864e5:0,al=[];
 for(const[id,a]of Object.entries(r.alunos)){if(PN.turma&&a.turma!==PN.turma)continue;if(PN.ano&&a.ano!==PN.ano)continue;if(!BANCO[a.ano])continue;
  const resp=a.resp.filter(x=>{const q=BANCO[a.ano][x[0]];return q&&x[3]>=lim&&(!PN.mat||q[0]===PN.mat)}).map(x=>({qi:x[0],ok:x[1],seg:x[2],quando:x[3],esc:x[4],ano:a.ano,mat:BANCO[a.ano][x[0]][0],hab:HABQ[a.ano][x[0]],id}));
  const ac=resp.filter(x=>x.ok).length;al.push(Object.assign({},a,{id,resp,ac,n:resp.length,pct:pct(ac,resp.length),chutes:resp.filter(x=>!x.ok&&x.seg<4).length}))}
 return{r,al,resp:al.flatMap(a=>a.resp)}}
function porHab(resp){const m={};for(const x of resp){const h=m[x.hab]||(m[x.hab]={cod:x.hab,mat:x.mat,n:0,ac:0,al:{}});h.n++;h.ac+=x.ok;const a=h.al[x.id]||(h.al[x.id]={n:0,ac:0});a.n++;a.ac+=x.ok}
 return Object.values(m).map(h=>Object.assign(h,{pct:pct(h.ac,h.n),erram:Object.entries(h.al).filter(([,a])=>a.ac/a.n<.6).map(([id])=>id)})).sort((a,b)=>(a.n<3)-(b.n<3)||a.pct-b.pct||b.n-a.n)}
const MATN={P:'Português',M:'Matemática'};
const tabela=(cab,linhas,vazio='Sem dados para este filtro.')=>`<div class="rol"><table><thead><tr>${cab.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${linhas.join('')||`<tr><td colspan="${cab.length}">${vazio}</td></tr>`}</tbody></table></div>`;
function situacao(a){if(!a.n)return['poucos','Sem respostas'];if(a.n<5)return['poucos','Começando'];if(a.chutes>=3&&a.chutes/a.n>.2)return['ruim','Parece chutar'];if(a.pct<50)return['ruim','Reforço urgente'];if(a.pct<70)return['medio','Acompanhar'];return['bom','Vai bem']}

const ABAS={geral:'Visão geral',hab:'Habilidades',alunos:'Alunos',questoes:'Questões',acao:'Plano de ação',dados:'Dados'};
const VISTA={
 geral(d){const n=d.resp.length,ac=d.resp.filter(x=>x.ok).length,ativos=d.al.filter(a=>a.n),fim=d.al.filter(a=>a.max>=60).length,tm=n?d.resp.reduce((s,x)=>s+x.seg,0)/n:0;
  const k=(v,t)=>`<div class="kpi"><b>${v}</b><span>${t}</span></div>`;
  const mats=['P','M'].map(m=>{const l=d.resp.filter(x=>x.mat===m),p=pct(l.filter(x=>x.ok).length,l.length);return`<tr><td>${MATN[m]}</td><td>${l.length}</td><td>${p}%${barraP(p,l.length)}</td><td>${selo(p,l.length)}</td></tr>`});
  const anos=['2','5','9'].map(an=>{const g=d.al.filter(a=>a.ano===an);if(!g.length)return'';const t=g.reduce((s,a)=>s+a.n,0),p=pct(g.reduce((s,a)=>s+a.ac,0),t);return`<tr><td>${an}º ano</td><td>${g.length}</td><td>${p}%${barraP(p,t)}</td><td>${selo(p,t)}</td></tr>`});
  const dias={};for(const x of d.resp){const k2=new Date(x.quando).toISOString().slice(0,10);(dias[k2]||(dias[k2]=[0,0]));dias[k2][0]+=x.ok;dias[k2][1]++}
  const evol=Object.keys(dias).sort().slice(-14).map(k2=>{const[a,t]=dias[k2],p=pct(a,t);return`<div class="col" title="${a} de ${t}"><span>${p}%</span><i style="height:${Math.max(3,p)}px"></i><small>${k2.slice(8)}/${k2.slice(5,7)}</small></div>`}).join('');
  const atencao=ativos.filter(a=>situacao(a)[0]==='ruim').sort((a,b)=>a.pct-b.pct);
  return`<div class="kpis">${k(d.al.length,'alunos')}${k(n,'respostas')}${k(n?pct(ac,n)+'%':'—','de acerto')}${k(n?minu(tm):'—','por questão')}${k(fim,'ergueram o castelo')}${k(minu(d.al.reduce((s,a)=>s+a.tempo,0)),'de jogo no total')}</div>
  <h3>Por matéria</h3>${tabela(['Matéria','Respostas','Acerto','Situação'],n?mats:[])}
  <h3>Por ano escolar</h3>${tabela(['Ano','Alunos','Acerto','Situação'],anos.filter(Boolean))}
  <h3>Evolução do acerto por dia</h3>${evol?`<div class="evol">${evol}</div>`:'<p class="nada">Ainda sem respostas.</p>'}
  <h3>Quem precisa de atenção agora</h3>${tabela(['Aluno','Turma','Acerto','Motivo'],atencao.map(a=>`<tr class="clic" data-al="${esc(a.id)}"><td>${esc(a.nome)}</td><td>${esc(a.turma)||'—'}</td><td>${a.pct}% (${a.ac}/${a.n})</td><td><span class="selo ruim">${situacao(a)[1]}</span></td></tr>`),'Ninguém em situação crítica neste filtro.')}`},
 hab(d){const nome=id=>esc((d.al.find(a=>a.id===id)||{}).nome||'');
  return`<p class="nada">Da habilidade com menor acerto para a maior. Crítico: abaixo de 50%. Atenção: 50% a 69%. Consolidado: 70% ou mais.</p>${tabela(['Habilidade','Matéria','Respostas','Acerto','Situação','Quem precisa de reforço'],porHab(d.resp).map(h=>`<tr><td><b>${HAB[h.cod][0]}</b></td><td>${MATN[h.mat]}</td><td>${h.n}</td><td>${h.pct}%${barraP(h.pct,h.n)}</td><td>${selo(h.pct,h.n)}</td><td>${h.erram.map(nome).join(', ')||'—'}</td></tr>`))}`},
 alunos(d){if(PN.aluno){const a=d.al.find(x=>x.id===PN.aluno);if(a)return fichaAluno(a);PN.aluno=null}
  const ord={pct:(a,b)=>(!a.n)-(!b.n)||a.pct-b.pct,nome:(a,b)=>a.nome.localeCompare(b.nome),obra:(a,b)=>b.max-a.max}[PN.ordem];
  return`<p class="nada">Toque num aluno para abrir a ficha.</p><p>Ordenar por: ${[['pct','menor acerto'],['nome','nome'],['obra','avanço na obra']].map(([k,t])=>`<button class="mini ${PN.ordem===k?'on':''}" data-ord="${k}">${t}</button>`).join('')}</p>
  ${tabela(['Aluno','Turma','Ano','Obra','Português','Matemática','Acerto','Tempo','Situação'],[...d.al].sort(ord).map(a=>{const m=c=>{const l=a.resp.filter(x=>x.mat===c);return l.length?pct(l.filter(x=>x.ok).length,l.length)+'%':'—'},[c,t]=situacao(a);return`<tr class="clic" data-al="${esc(a.id)}"><td><b>${esc(a.nome)}</b></td><td>${esc(a.turma)||'—'}</td><td>${a.ano}º</td><td>${pct(a.max,60)}%</td><td>${m('P')}</td><td>${m('M')}</td><td>${a.n?a.pct+'%':'—'}</td><td>${minu(a.tempo)}</td><td><span class="selo ${c}">${t}</span></td></tr>`}))}`},
 questoes(d){const m={};for(const x of d.resp){const k=x.ano+':'+x.qi,q=m[k]||(m[k]={ano:x.ano,qi:x.qi,n:0,ac:0,seg:0,erro:{}});q.n++;q.ac+=x.ok;q.seg+=x.seg;if(!x.ok&&x.esc>0)q.erro[x.esc]=(q.erro[x.esc]||0)+1}
  const l=Object.values(m).filter(q=>q.ac<q.n).sort((a,b)=>a.ac/a.n-b.ac/b.n||b.n-a.n).slice(0,30);
  return`<p class="nada">As 30 questões com mais erro. A resposta errada mais escolhida mostra o engano mais comum: bom para corrigir com a turma.</p>${tabela(['Questão','Ano','Acerto','Resposta certa','Erro mais comum','Tempo médio'],l.map(q=>{const b=BANCO[q.ano][q.qi],top=Object.entries(q.erro).sort((a,b)=>b[1]-a[1])[0];return`<tr><td class="larga">${esc(b[1])}<br><small>${MATN[b[0]]} · ${HAB[HABQ[q.ano][q.qi]][0]}</small></td><td>${q.ano}º</td><td>${q.ac}/${q.n}</td><td>${esc(b[2])}</td><td>${top?esc(b[2+ +top[0]]||'')+` (${top[1]}x)`:'—'}</td><td>${minu(q.seg/q.n)}</td></tr>`}))}`},
 acao(d){const h=porHab(d.resp).filter(x=>x.n>=3&&x.pct<70).slice(0,5),nome=id=>esc((d.al.find(a=>a.id===id)||{}).nome||'');
  const chute=d.al.filter(a=>situacao(a)[1]==='Parece chutar'),bons=d.al.filter(a=>a.n>=10&&a.pct>=80);
  if(!d.resp.length)return'<p class="nada">O plano aparece quando houver respostas.</p>';
  return`<p class="nada">Sugestão montada a partir das respostas do filtro atual. Ajuste com o que você sabe da turma.</p>
  ${h.length?h.map((x,i)=>`<div class="plano"><h3>${i+1}ª prioridade: ${HAB[x.cod][0]} (${MATN[x.mat]}) ${selo(x.pct,x.n)}</h3><p><b>${x.pct}% de acerto</b> em ${x.n} respostas.</p><p><b>O que fazer:</b> ${HAB[x.cod][2]}</p><p><b>Grupo de reforço:</b> ${x.erram.map(nome).join(', ')||'a turma toda, em revisão rápida'}</p></div>`).join(''):'<div class="plano"><h3>Nenhuma habilidade abaixo de 70%</h3><p>Avance o nível de dificuldade ou proponha que os alunos criem questões.</p></div>'}
  ${chute.length?`<div class="plano"><h3>Respostas rápidas demais</h3><p>${chute.map(a=>esc(a.nome)).join(', ')}: vários erros em menos de 4 segundos. Peça leitura em voz alta antes de responder.</p></div>`:''}
  ${bons.length?`<div class="plano"><h3>Possíveis monitores</h3><p>${bons.map(a=>esc(a.nome)+' ('+a.pct+'%)').join(', ')}: podem formar dupla com quem precisa de reforço.</p></div>`:''}`},
 dados(){return`<div class="plano"><h3>Juntar os resultados de vários aparelhos</h3><p>Os dados ficam só no aparelho onde o aluno jogou. Em cada um, abra o painel e toque em <b>Exportar dados</b>. No seu computador, toque em <b>Importar</b> e escolha todos os arquivos de uma vez. Importar o mesmo arquivo duas vezes não duplica.</p>
  <button class="bt2" data-ac="exp">Exportar dados (.json)</button> <label class="bt2">Importar arquivos<input type="file" id="imp" accept=".json,application/json" multiple hidden></label></div>
  <div class="plano"><h3>Planilhas e impressão</h3><p>Os arquivos .csv abrem no Excel e no Google Planilhas e seguem os filtros escolhidos.</p><button class="bt2" data-ac="csva">Planilha de alunos</button> <button class="bt2" data-ac="csvr">Planilha de respostas</button> <button class="bt2" data-ac="print">Imprimir ou salvar em PDF</button></div>
  <div class="plano"><h3>Privacidade</h3><p>Nada é enviado para a internet. Use só o primeiro nome e guarde os arquivos exportados com cuidado. O PIN evita o acesso de curiosos, mas não é uma proteção forte.</p><p>Para apagar todos os alunos deste aparelho, digite APAGAR: <input id="apg" placeholder="APAGAR"> <button class="bt2" data-ac="apagar">Apagar tudo</button></p></div><p id="msg" role="status"></p>`}};

function fichaAluno(a){const erros=a.resp.filter(x=>!x.ok).slice(-12).reverse(),[c,t]=situacao(a);
 return`<button class="mini" data-al="">← Todos os alunos</button><h2>${esc(a.nome)} <span class="selo ${c}">${t}</span></h2><p>${esc(a.turma)||'Sem turma'} · ${a.ano}º ano · obra ${pct(a.max,60)}% · ${a.n} respostas, ${a.pct}% de acerto · ${minu(a.tempo)} de jogo · ${a.partidas} partida(s) · último acesso ${dataBR(a.visto)}</p>
 <h3>Habilidades</h3>${tabela(['Habilidade','Matéria','Acerto','Situação','Próximo passo'],porHab(a.resp).map(h=>`<tr><td>${HAB[h.cod][0]}</td><td>${MATN[h.mat]}</td><td>${h.ac}/${h.n}${barraP(h.pct,h.n)}</td><td>${selo(h.pct,h.n)}</td><td class="larga">${h.pct<70?HAB[h.cod][2]:'Manter.'}</td></tr>`))}
 <h3>Últimos erros</h3>${tabela(['Data','Questão','Marcou','Certa','Tempo'],erros.map(x=>{const b=BANCO[x.ano][x.qi];return`<tr><td>${dataBR(x.quando)}</td><td class="larga">${esc(b[1])}</td><td>${esc(b[2+x.esc]||'—')}</td><td>${esc(b[2])}</td><td>${x.seg} s</td></tr>`}))}`}

function pnDesenhar(){const d=pnDados(),turmas=[...new Set(Object.values(d.r.alunos).map(a=>a.turma).filter(Boolean))].sort();
 const sel=(id,v,ops)=>`<select id="${id}" aria-label="${ops[0][1]}">${ops.map(([k,t])=>`<option value="${esc(k)}" ${String(v)===String(k)?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
 const P=document.getElementById('prof');
 P.innerHTML=`<header><h1>Painel do professor</h1><button class="bt2" onclick="demoLivre()">Testar a reconstrução livre</button> <button class="bt2" data-ac="sair">Voltar ao jogo</button></header>
 <div class="filtros">${sel('fturma',PN.turma,[['','Todas as turmas'],...turmas.map(t=>[t,t])])}${sel('fano',PN.ano,[['','Todos os anos'],['2','2º ano'],['5','5º ano'],['9','9º ano']])}${sel('fmat',PN.mat,[['','As duas matérias'],['P','Português'],['M','Matemática']])}${sel('fdias',PN.dias,[[0,'Todo o período'],[1,'Últimas 24 horas'],[7,'Últimos 7 dias'],[30,'Últimos 30 dias']])}</div>
 <nav>${Object.entries(ABAS).map(([k,t])=>`<button class="${PN.aba===k?'on':''}" data-aba="${k}">${t}</button>`).join('')}</nav>
 <main>${VISTA[PN.aba](d)}</main>`;
 for(const[id,k]of[['fturma','turma'],['fano','ano'],['fmat','mat'],['fdias','dias']])document.getElementById(id).onchange=e=>{PN[k]=k==='dias'?+e.target.value:e.target.value;pnDesenhar()};
 const imp=document.getElementById('imp');if(imp)imp.onchange=()=>importar([...imp.files])}

function baixar(nome,texto,tipo){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([texto],{type:tipo}));a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* célula que começa com = + - @ vira texto, para a planilha não executar como fórmula */
const csv=l=>'\ufeff'+l.map(c=>c.map(v=>{let s=String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'}).join(';')).join('\r\n');
function juntar(base,novo){let al=0,re=0;for(const a of Object.values(novo.alunos||{})){
  if(!a||typeof a.nome!=='string'||!BANCO[a.ano]||!Array.isArray(a.resp))continue;const s={nome:a.nome.slice(0,24),turma:String(a.turma||'').slice(0,16),ano:String(a.ano)};
  const existe=base.alunos[REG.chave(s)],d=REG.aluno(base,s);if(!existe){al++;d.visto=0}
  const tem=new Set(d.resp.map(x=>x[0]+':'+x[3]));for(const x of a.resp){if(!Array.isArray(x)||!x.every(Number.isFinite)||!BANCO[s.ano][x[0]]||tem.has(x[0]+':'+x[3]))continue;d.resp.push(x.slice(0,5));tem.add(x[0]+':'+x[3]);re++}
  d.resp.sort((x,y)=>x[3]-y[3]);for(const k of['tempo','max','partidas','visto'])d[k]=Math.max(d[k]||0,Number(a[k])||0)}
 return[al,re]}
async function importar(arqs){const r=REG.ler();let al=0,re=0,ruins=0;for(const f of arqs){try{const j=JSON.parse(await f.text());if(j.jogo!=='castelo-de-beberibe')throw 0;const[a,b]=juntar(r,j);al+=a;re+=b}catch(e){ruins++}}
 const ok=REG.gravar(r);pnDesenhar();document.getElementById('msg').textContent=ok?`Importado: ${al} aluno(s) novo(s) e ${re} resposta(s).`+(ruins?` ${ruins} arquivo(s) não eram deste jogo.`:''):'Não houve espaço no aparelho para salvar.'}

function pnAcao(ac){const d=pnDados(),hoje=new Date().toISOString().slice(0,10);
 if(ac==='sair'){ir('t0')}
 else if(ac==='exp'){const r=REG.ler();for(const a of Object.values(r.alunos))a.jogo=null;baixar(`castelo-dados-${hoje}.json`,JSON.stringify({jogo:'castelo-de-beberibe',alunos:r.alunos}),'application/json')}
 else if(ac==='csva')baixar(`castelo-alunos-${hoje}.csv`,csv([['Aluno','Turma','Ano','Obra %','Respostas','Acertos','Acerto %','Minutos','Situação'],...d.al.map(a=>[a.nome,a.turma,a.ano,pct(a.max,60),a.n,a.ac,a.pct,Math.round(a.tempo/60),situacao(a)[1]])]),'text/csv')
 else if(ac==='csvr')baixar(`castelo-respostas-${hoje}.csv`,csv([['Data','Aluno','Turma','Ano','Matéria','Habilidade','Questão','Marcou','Certa','Acertou','Segundos'],...d.al.flatMap(a=>a.resp.map(x=>{const b=BANCO[x.ano][x.qi];return[new Date(x.quando).toLocaleString('pt-BR'),a.nome,a.turma,a.ano,MATN[x.mat],HAB[x.hab][0],b[1],b[2+x.esc]||'',b[2],x.ok?'sim':'não',x.seg]}))]),'text/csv')
 else if(ac==='print')print();
 else if(ac==='apagar'){if(document.getElementById('apg').value.trim().toUpperCase()!=='APAGAR'){document.getElementById('msg').textContent='Digite APAGAR para confirmar.';return}
  try{localStorage.removeItem(REG.CH);localStorage.removeItem('castelo3d')}catch(e){}S=null;document.getElementById('cont').style.display='none';pnDesenhar()}}

document.getElementById('prof').addEventListener('click',e=>{const t=e.target.closest('[data-aba],[data-al],[data-ord],[data-ac]');if(!t)return;const x=t.dataset;
 if(x.aba){PN.aba=x.aba;PN.aluno=null}else if(x.al!==undefined){PN.aluno=x.al||null;PN.aba='alunos'}else if(x.ord)PN.ordem=x.ord;else return pnAcao(x.ac);pnDesenhar()});

/* PIN de 4 números: criado no primeiro acesso */
function abrirPainel(){let pin=null;try{pin=localStorage.getItem('castelo_pin')}catch(e){}
 const V=document.getElementById('veu'),C=document.getElementById('cartao');
 C.innerHTML=`<h2>Painel do professor</h2><p>${pin?'Digite o PIN de 4 números.':'Primeiro acesso: crie um PIN de 4 números e anote.'}</p><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" style="border:2px solid #d9c9a3;text-align:center" aria-label="PIN"><p id="pret"></p><button class="bt" id="pok">Entrar</button> <button class="bt2" id="pno">Cancelar</button>${pin?'<p><button class="bt2" id="pesq">Esqueci o PIN</button></p>':''}`;
 V.classList.add('on');const inp=document.getElementById('pin'),ok=()=>{const v=inp.value;if(!/^\d{4}$/.test(v))return document.getElementById('pret').textContent='São 4 números.';
  if(pin&&v!==pin){inp.value='';return document.getElementById('pret').textContent='PIN incorreto.'}
  if(!pin)try{localStorage.setItem('castelo_pin',v)}catch(e){}V.classList.remove('on');PN.aluno=null;PN.aba='geral';pnDesenhar();ir('prof')};
 document.getElementById('pok').onclick=ok;inp.onkeydown=e=>{if(e.key==='Enter')ok()};document.getElementById('pno').onclick=()=>V.classList.remove('on');
 if(pin)document.getElementById('pesq').onclick=()=>{C.innerHTML='<h2>Esqueci o PIN</h2><p>Para criar outro PIN, os dados dos alunos deste aparelho serão <b>apagados</b>. Digite APAGAR para continuar.</p><input id="pap" style="border:2px solid #d9c9a3"><br><button class="bt" id="psim">Apagar e criar novo PIN</button> <button class="bt2" id="pno">Cancelar</button>';
  document.getElementById('pno').onclick=()=>V.classList.remove('on');document.getElementById('psim').onclick=()=>{if(document.getElementById('pap').value.trim().toUpperCase()!=='APAGAR')return;try{localStorage.removeItem('castelo_pin');localStorage.removeItem(REG.CH);localStorage.removeItem('castelo3d')}catch(e){}S=null;abrirPainel()}};
 inp.focus()}
