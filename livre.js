/* Reconstrução livre (não vale nota): a cidade é uma ilha e cresce sobre o mar, um lote por vez. */
const XE=[-159,-135,-111,-87,...[1,2,3,4,5,6].map(i=>-87+i*170/7),83,107,131,155];
const ZE=[-256,-232,-208,-184,...[1,2,3,4,5,6,7].map(j=>-184+j*25.5),20,44,68,92];
const NX=XE.length-1,NZ=ZE.length-1;
const daCidade=(i,j)=>i>=3&&i<=9&&j>=3&&j<=10;
let LIVRE=[],SOBRE=null,OBRAS=[],GEO1=null;
const livreOn=()=>!!S&&S.f>=NF;
const lote=(i,j)=>LIVRE.find(o=>i>=o.i&&i<o.i+o.a&&j>=o.j&&j<o.j+o.b);
const terraCel=(i,j)=>i>=0&&j>=0&&i<NX&&j<NZ&&(daCidade(i,j)||!!lote(i,j));
const indice=(E,v)=>{for(let k=0;k<E.length-1;k++)if(v>=E[k]&&v<E[k+1])return k;return -1};
const terra=(x,z)=>terraCel(indice(XE,x),indice(ZE,z));

/* ---------- peças de construção (B = caixa dividida em pedaços, para a textura não esticar) ---------- */
function B(L,t,x,y,z,w,h,d,op,p=2){const nx=Math.max(1,Math.ceil(w/p-.01)),ny=Math.max(1,Math.ceil(h/p-.01)),nz=Math.max(1,Math.ceil(d/p-.01));
 for(let a=0;a<nx;a++)for(let b=0;b<ny;b++)for(let c=0;c<nz;c++){if(nx>2&&ny>2&&nz>2&&a&&a<nx-1&&b&&b<ny-1&&c&&c<nz-1)continue;caixa(L,t,x+a*w/nx,y+b*h/ny,z+c*d/nz,w/nx,h/ny,d/nz,op)}}
/* prédio em que se entra: vão com porta que abre, piso e interior */
function loja(L,x,z,w,d,h,cor,teto,tipo){const cx=x+w/2,f=z+d-.4;
 B(L,cor,x,0,f,w/2-1,h,.4);B(L,cor,cx+1,0,f,w/2-1,h,.4);B(L,cor,cx-1,2.6,f,2,h-2.6,.4);porta(cx,z+d-.2,2,2.6);
 B(L,'calcada',x+.4,0,z+.4,w-.8,.06,d-.8,{solid:false},3);
 edificio(L,x,z,w,d,h,cor,teto,true);if(tipo)sala(tipo,L,x+.4,z+.4,x+w-.4,z+d-.4)}
/* prédio com porta, janelas e telhado ou laje */
function edificio(L,x,z,w,d,h,cor,teto='telha',aberto){if(!aberto)B(L,cor,x,0,z+d-.4,w,h,.4);B(L,cor,x,0,z,w,h,.4);B(L,cor,x,0,z+.4,.4,h,d-.8);B(L,cor,x+w-.4,0,z+.4,.4,h,d-.8);
 if(!aberto)caixa(L,'porta',x+w/2-.8,0,z+d-.02,1.6,2.3,.12);
 for(let y=1;y+1.3<=h;y+=2.8){for(let k=x+.8;k+1.2<x+w-.5;k+=2.4){if(y<2.4&&Math.abs(k+.6-(x+w/2))<1.7)continue;caixa(L,'janela',k,y,z+d-.02,1.2,1.3,.1);caixa(L,'janela',k,y,z-.08,1.2,1.3,.1)}
  for(let k=z+1;k+1.2<z+d-.6;k+=2.6){caixa(L,'janela',x-.08,y,k,.1,1.3,1.2);caixa(L,'janela',x+w-.02,y,k,.1,1.3,1.2)}}
 if(teto==='telha')telhado(L,'telha',x-.4,z-.4,w+.8,d+.8,h);else{B(L,teto,x-.3,h,z-.3,w+.6,.35,d+.6,{},3)}}
function arvore(L,x,z,h=2.4){caixa(L,'tronco',x-.25,0,z-.25,.5,h,.5);caixa(L,'folhas',x-1.2,h,z-1.2,2.4,1,2.4,{solid:false});caixa(L,'folhas',x-.7,h+1,z-.7,1.4,.7,1.4,{solid:false})}
function lampada(L,x,z){caixa(L,'metal',x-.1,0,z-.1,.2,3.6,.2);caixa(L,'luz',x-.3,3.6,z-.3,.6,.4,.6)}
function banco(L,x,z){caixa(L,'madeira',x,.45,z,1.8,.15,.6);caixa(L,'metal',x+.1,0,z+.2,.15,.45,.2);caixa(L,'metal',x+1.55,0,z+.2,.15,.45,.2)}
function barraca(L,x,z,cor){for(const[a,b]of[[0,0],[2.8,0],[0,1.8],[2.8,1.8]])caixa(L,'madeira',x+a,0,z+b,.2,2.2,.2);caixa(L,'madeira',x,.9,z+1.4,3,.2,.6);
 for(let k=0;k<6;k++)caixa(L,k%2?'branca':cor,x+k*.5,2.2,z-.2,.5,.15,2.4,{solid:false});for(let k=0;k<5;k++)caixa(L,['amarela','bandeira','folhas','ocre'][k%4],x+.2+k*.55,1.1,z+1.5,.35,.3,.35,{solid:false})}
function carroParado(L,x,z,cor){caixa(L,cor,x,.35,z,1.8,.7,3.4);caixa(L,'vidro',x+.15,1.05,z+.7,1.5,.6,1.7);for(const[a,b]of[[-.1,.4],[1.6,.4],[-.1,2.4],[1.6,2.4]])caixa(L,'asfalto',x+a,0,z+b,.3,.6,.6)}
function trave(L,x,z){caixa(L,'branca',x,0,z-2,.2,2,.2);caixa(L,'branca',x,0,z+1.8,.2,2,.2);caixa(L,'branca',x,2,z-2,.2,.2,4)}

/* ---------- catálogo: [id, nome, largura em lotes, fundo em lotes, construtor(L,x,z,W,D)] ---------- */
const CATALOGO=[
['estadio','Estádio de futebol',2,2,(L,x,z,W,D)=>{
 const cx=x+W/2,cz=z+D/2,cw=W-16,cd=D-16,x0=cx-cw/2,z0=cz-cd/2;
 B(L,'grama',x0,.04,z0,cw,.06,cd,{solid:false},3);
 for(const[a,b,w,d]of[[0,0,cw,.2],[0,cd-.2,cw,.2],[0,0,.2,cd],[cw-.2,0,.2,cd],[cw/2-.1,0,.2,cd]])B(L,'branca',x0+a,.11,z0+b,w,.02,d,{solid:false},4);
 for(let k=0;k<20;k++){const a=k/20*6.283;caixa(L,'branca',cx+Math.cos(a)*3.5-.2,.11,cz+Math.sin(a)*3.5-.2,.4,.02,.4,{solid:false})}
 trave(L,x0+.4,cz);trave(L,x0+cw-.6,cz);caixa(L,'branca',cx-.25,.12,cz-.25,.5,.5,.5,{solid:false});
 /* arquibancadas norte e sul, com torcida */
 for(let k=0;k<6;k++)for(const s of[-1,1]){const zz=s<0?z0-2-k*1.1:z0+cd+.9+k*1.1;B(L,k%2?'azul':'branca',x0+2,0,zz,cw-4,.5*(k+1),1.1,{},4);
  if(k>0)for(let a=x0+3+k%2*.6;a<x0+cw-3;a+=1.7)if(Math.abs(a-cx)>2)caixa(L,['bandeira','amarela','azul','rosa','branca'][(k+Math.round(a))%5+0]||'amarela',a,.5*(k+1),zz+.25,.6,.7,.5,{solid:false})}
 for(const[a,b]of[[1,1],[W-2,1],[1,D-2],[W-2,D-2]]){caixa(L,'metal',x+a,0,z+b,.6,13,.6);B(L,'luz',x+a-1,13,z+b,2.6,1.2,.5)}
 for(const[a,b]of[[.2,.3],[.35,.65],[.5,.4],[.68,.6],[.8,.35]])gente('p_jogador',x0+cw*a,z0+cd*b,.1);gente('p_cesta',cx-7,z0-1);gente('p_balao',cx+7,z0+cd+.5);
 B(L,'porta',x0-4.4,0,cz-4,.6,4.4,8);B(L,'luz',x0-4.5,4.4,cz-3,.3,1.4,6)}],
['shopping','Shopping',2,1,(L,x,z,W,D)=>{loja(L,x+2,z,W-4,D-5,8.4,'branca','metal','shopping');
 for(let k=x+4;k<x+W-5;k+=3.2)if(Math.abs(k+1.2-(x+W/2))>3)caixa(L,'vidro',k,.2,z+D-4.95,2.4,2.6,.15);
 B(L,'bandeira',x+W/2-4,3,z+D-5.1,8,.4,2.2,{solid:false});for(const a of[-3.6,3.4])caixa(L,'metal',x+W/2+a,0,z+D-3.2,.3,3,.3);
 for(let k=0;k<6;k++)carroParado(L,x+1+k*(W-4)/6,z+D-3.6,['azul','bandeira','amarela','branca'][k%4])}],
['mercado','Mercado',1,1,(L,x,z,W,D)=>{loja(L,x+1,z+1,W-2,D-7,4.6,'amarela','telha','mercado');barraca(L,x+1.2,z+D-4.4,'bandeira');barraca(L,x+W-4.4,z+D-4.4,'azul')}],
['lojas','Rua do comércio',1,1,(L,x,z,W,D)=>{const w=(W-1)/3;['rosa','azul','ocre'].forEach((c,k)=>{loja(L,x+.3+k*(w+.2),z+2,w,6,3.4+k%2,c,'metal',['arara','doces','arara'][k]);for(let a=0;a<5;a++)caixa(L,a%2?'branca':['bandeira','folhas','amarela'][k],x+.3+k*(w+.2)+a*w/5,2.6,z+8,w/5,.15,1.4,{solid:false})});
 for(const a of[1.5,W/2-.9,W-3.3])banco(L,x+a,z+D-3);lampada(L,x+1,z+D-1);lampada(L,x+W-1,z+D-1)}],
['feira','Feira livre',1,1,(L,x,z,W,D)=>{['bandeira','azul','folhas','amarela','ocre','rosa'].forEach((c,k)=>barraca(L,x+1+(k%3)*5,z+2+(k/3|0)*7,c));for(let k=0;k<6;k++){gente(['p_atend','padeiro','p_recep','cozinheira','p_atend','p_recep'][k],x+2.4+(k%3)*5,z+2.6+(k/3|0)*7);if(k%2===0)gente(k%4?'p_cesta':'p_cliente',x+2.8+(k%3)*5,z+5.4+(k/3|0)*7)}lampada(L,x+W/2,z+D/2)}],
['restaurante','Restaurante',1,1,(L,x,z,W,D)=>{loja(L,x+2,z+1,W-4,7,4,'ocre','telha','restaurante');for(const a of[2,7,12]){caixa(L,'metal',x+a+.7,0,z+12,.15,2.3,.15);caixa(L,'bandeira',x+a-.3,2.3,z+11,2.2,.15,2.2,{solid:false});caixa(L,'madeira',x+a,.75,z+11.4,1.6,.12,1.4);caixa(L,'madeira',x+a-.5,0,z+11.8,.45,.45,.5);caixa(L,'madeira',x+a+1.65,0,z+11.8,.45,.45,.5)}}],
['casas','Vila de casas',1,1,(L,x,z,W,D)=>{['rosa','amarela','azul','branca'].forEach((c,k)=>loja(L,x+1+(k%2)*(W/2),z+.6+(k/2|0)*(D/2),W/2-2.6,5.4,3,c,'telha','casa'));arvore(L,x+W/2,z+D/2)}],
['predio','Prédio de moradia',1,1,(L,x,z,W,D)=>{loja(L,x+3,z+2,W-6,9,14,'branca','metal','moradia');B(L,'cano',x+W/2-1,14.35,z+5,2,1.6,2);for(const a of[2,W-2]){arvore(L,x+a,z+D-2)}banco(L,x+3,z+D-3)}],
['hotel','Hotel com piscina',1,1,(L,x,z,W,D)=>{loja(L,x+1,z+1,W-2,6,11.2,'rosa','telha','hotel');B(L,'calcada',x+3,0,z+9,W-6,.25,7);B(L,'mar',x+4,.25,z+10,W-8,.08,5,{solid:false});for(const a of[1.5,W-1.5])arvore(L,x+a,z+12,3.2)}],
['cinema','Cinema',1,1,(L,x,z,W,D)=>{loja(L,x+1,z+1,W-2,D-5,6.5,'bandeira','metal','cinema');B(L,'luz',x+3,3.2,z+D-3.9,W-6,.3,.8);B(L,'amarela',x+3,3.5,z+D-4,W-6,1.3,.3);for(const a of[2,W-3.4])caixa(L,'solar',x+a,.6,z+D-3.95,1.4,2,.1)}],
['posto','Posto de combustível',1,1,(L,x,z,W,D)=>{loja(L,x+1,z+1,7,5,3,'branca','metal','posto');for(const[a,b]of[[3,8],[W-3.5,8],[3,14],[W-3.5,14]])caixa(L,'metal',x+a,0,z+b,.4,4,.4);B(L,'bandeira',x+2,4,z+7,W-4,.6,8.5);for(const a of[5,W-6]){caixa(L,'amarela',x+a,0,z+10.5,.8,1.6,1.4);carroParado(L,x+a+1.4,z+9.5,'azul')}}],
['praca','Praça com coreto',1,1,(L,x,z,W,D)=>{const cx=x+W/2,cz=z+D/2;B(L,'calcada',x+1,0,cz-1.2,W-2,.08,2.4,{solid:false});B(L,'calcada',cx-1.2,0,z+1,2.4,.09,D-2,{solid:false});B(L,'pedra',cx-3,0,cz-3,6,.5,6);for(const[a,b]of[[-2.8,-2.8],[2.5,-2.8],[-2.8,2.5],[2.5,2.5]])caixa(L,'branca',cx+a,.5,cz+b,.3,2.8,.3);telhado(L,'telha',cx-3.4,cz-3.4,6.8,6.8,3.3);for(const[a,b]of[[2,2],[W-2,2],[2,D-2],[W-2,D-2]])arvore(L,x+a,z+b);banco(L,x+4,z+1);banco(L,x+W-6,z+D-1.6);gente('p_sentada',x+4.9,z+1.4,.2);gente('p_balao',cx+4,cz+1);gente('p_cliente',cx-4.4,cz-1);gente('p_prof',cx,cz,.5)}],
['parque','Parque com lago',1,1,(L,x,z,W,D)=>{for(const[a,b,w,d]of[[4,4,8,.6],[4,11,8,.6],[3.4,4.6,.6,6.4],[12,4.6,.6,6.4]])B(L,'pedra',x+a,0,z+b,w,.4,d);B(L,'mar',x+4,.06,z+4.6,8,.1,6.4,{solid:false});for(let k=0;k<10;k++){const a=k*.628;arvore(L,x+W/2+Math.cos(a)*(W/2-1.6),z+D/2+Math.sin(a)*(D/2-1.6),2+k%3*.5)}banco(L,x+7,z+13);gente('p_sentada',x+7.9,z+13.3,.2);gente('p_balao',x+3,z+12);gente('p_cesta',x+13.4,z+9)}],
['quadra','Quadra poliesportiva',1,1,(L,x,z,W,D)=>{B(L,'ocre',x+1,0,z+3,W-2,.08,11,{solid:false});for(const[a,b,w,d]of[[1,3,W-2,.15],[1,13.85,W-2,.15],[W/2-.07,3,.15,11]])B(L,'branca',x+a,.09,z+b,w,.02,d,{solid:false},4);trave(L,x+1.3,z+8.5);trave(L,x+W-1.5,z+8.5);for(let k=0;k<3;k++)B(L,'madeira',x+2,0,z+1.8-k*.7,W-4,.4*(k+1),.7);for(const[a,b]of[[4,6],[11,7],[6,11],[12,10.5]])gente('p_jogador',x+a,z+b,.08);gente('p_aluna',x+3,z+2.1,.4);gente('p_prof',x+W-2,z+15)}],
['farol','Farol',1,1,(L,x,z,W,D)=>{const cx=x+W/2,cz=z+D/2;B(L,'pedra',cx-4,0,cz-4,8,1,8);for(let y=0;y<8;y++){const l=4.4-y*.28;B(L,y%2?'bandeira':'branca',cx-l/2,1+y*1.8,cz-l/2,l,1.8,l)}B(L,'metal',cx-1.6,15.4,cz-1.6,3.2,.3,3.2);caixa(L,'luz',cx-.8,15.7,cz-.8,1.6,1.5,1.6);telhado(L,'telha',cx-1.4,cz-1.4,2.8,2.8,17.2);arvore(L,x+2,z+2);gente('guarda',cx+2,cz+4.8);gente('p_cliente',cx-3,cz+5)}],
['porto','Porto com barcos',1,1,(L,x,z,W,D)=>{B(L,'mar',x,.05,z+6,W,.08,D-6,{solid:false},3);B(L,'madeira',x+W/2-1.2,.1,z+6,2.4,.25,D-6);loja(L,x+1,z+.5,7,4.6,3,'azul','telha','doces');gente('p_cliente',x+W/2,z+9,.3);
 for(const[a,b,c]of[[2,8,'bandeira'],[11,10,'amarela'],[3,13,'branca']]){B(L,c,x+a,.1,z+b,2,.7,4);caixa(L,'madeira',x+a+.9,.8,z+b+1.8,.2,3,.2);caixa(L,'branca',x+a+1.1,1.4,z+b+1.85,1.4,2.2,.1,{solid:false})}}],
['solar','Usina solar',1,1,(L,x,z,W,D)=>{for(let a=1;a<W-3;a+=3.8)for(let b=1.5;b<D-2;b+=3.6){caixa(L,'metal',x+a+1.3,0,z+b+.8,.2,.9,.2);caixa(L,'solar',x+a,.9,z+b,2.8,.12,1.9)}gente('encanadora',x+W-1.4,z+D-1.4)}],
['fazenda','Fazenda e horta',1,1,(L,x,z,W,D)=>{loja(L,x+1,z+1,6,5,3,'bandeira','telha','casa');gente('mestre',x+9,z+4);for(let b=8;b<D-1;b+=1.8){B(L,'ocre',x+1,0,z+b,W-2,.15,.9,{solid:false});for(let a=1.3;a<W-1.6;a+=1.3)caixa(L,'folhas',x+a,.15,z+b+.15,.55,.5,.55,{solid:false})}for(const a of[9,13])arvore(L,x+a,z+3,3);gente('p_cesta',x+W-3,z+7)}],
['diversao','Parque de diversões',2,1,(L,x,z,W,D)=>{const cx=x+10,cy=10.6,cz=z+D/2;INT.roda={x:cx,y:cy,z:cz,r:7.5,q:INT.q};for(const a of[-5,5])caixa(L,'madeira',cx+a-.4,0,cz-1.8,.8,.5,3.6);
 const gx=x+W-11,gz=cz;B(L,'madeira',gx-4,0,gz-4,8,.4,8);caixa(L,'metal',gx-.3,0,gz-.3,.6,4.4,.6);for(let k=0;k<10;k++){const a=k*.628,px=gx+Math.cos(a)*3.2,pz=gz+Math.sin(a)*3.2;caixa(L,'metal',px-.07,.4,pz-.07,.14,3,.14,{solid:false});caixa(L,['branca','ocre','rosa'][k%3],px-.45,1.1,pz-.25,.9,.6,.5,{solid:false})}
 telhado(L,'bandeira',gx-4.2,gz-4.2,8.4,8.4,3.8);barraca(L,x+W/2-1,z+D-3,'amarela');gente('p_atend',x+W/2+.5,z+D-2.4);gente('p_balao',cx+4,cz+4);gente('p_aluno',cx-3,z+D-2,0,1.3);gente('p_cliente',cx+7,cz+3)}],
['aeroporto','Aeroporto',2,2,(L,x,z,W,D)=>{B(L,'asfalto',x,.02,z+D-16,W,.07,10,{solid:false},3);for(let a=2;a<W-3;a+=5)caixa(L,'branca',x+a,.1,z+D-11.2,2.5,.02,.4,{solid:false});
 loja(L,x+3,z+2,W*.55,9,5,'branca','metal','aeroporto');B(L,'branca',x+W-9,0,z+4,3,12,3);B(L,'vidro',x+W-10,12,z+3,5,2.2,5);B(L,'metal',x+W-10.3,14.2,z+2.7,5.6,.4,5.6);
 const ax=x+W/2-7,az=z+D-22;B(L,'branca',ax,1.2,az,14,2,2.2);B(L,'metal',ax+5,1.7,az-6,3,.3,14.2);B(L,'bandeira',ax,3.2,az+.9,2,2.4,.3);for(let a=3;a<12;a+=1.4)caixa(L,'janela',ax+a,2.2,az+2.2,.8,.6,.08);for(const[a,b]of[[3,.2],[10,.2],[10,1.6]])caixa(L,'asfalto',ax+a,0,az+b,.6,1.2,.4)}],
['praia','Praia com quiosques',1,1,(L,x,z,W,D)=>{B(L,'areia',x-3,.02,z-3,W+6,.07,D+6,{solid:false},3);for(const[a,b,c]of[[3,4,'bandeira'],[10,6,'azul'],[5,12,'amarela'],[13,13,'rosa']]){caixa(L,'madeira',x+a,0,z+b,.15,2.2,.15);caixa(L,c,x+a-1.2,2.2,z+b-1.2,2.5,.15,2.5,{solid:false});caixa(L,'branca',x+a+.6,.25,z+b,1,.15,2,{solid:false})}barraca(L,x+1,z+D-2.5,'folhas');gente('p_atend',x+2.5,z+D-1.9);gente('p_sentada',x+4,z+5.4);gente('p_balao',x+9,z+9);gente('p_cliente',x+12,z+4);for(const a of[1,W-1])coqueiro(L,x+a,z+1,5)}]
];
const item=id=>CATALOGO.find(c=>c[0]===id);

/* ---------- criar e remover ---------- */
/* cada obra é erguida em partes, uma por pergunta certa (como nas fases do castelo) */
const partes=o=>{if(o.t==='palacio')return 100;const[, ,a,b]=item(o.t);return a*b>2?6:a*b>1?5:4};
const pronta_=o=>o.n===undefined||o.n>=partes(o);
const atual=()=>OBRAS.find(ob=>!pronta_(ob.o));
function placaObra(t,cor='#ffd35a'){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#14303f';g.fillRect(0,0,512,96);g.strokeStyle=cor;g.lineWidth=8;g.strokeRect(4,4,504,88);
 let px=52;do{g.font='bold '+px+'px system-ui,Arial';px-=2}while(g.measureText(t).width>480);g.fillStyle=cor;g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,50);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.PlaneGeometry(4.6,.86),new THREE.MeshBasicMaterial({map:tx}))}
function criar(o,anim){const[id,nome,a,b,faz]=item(o.t);o.a=a;o.b=b;
 const x0=XE[o.i],x1=XE[o.i+a],z0=ZE[o.j],z1=ZE[o.j+b],w=x1-x0,d=z1-z0,L=[],antes=VOX.length;
 /* aterro, ruas e calçada */
 B(L,'pedra',x0,-.9,z0,w,.86,d,{solid:false},6);B(L,'grama',x0+4,-.05,z0+4,w-8,.08,d-8,{solid:false},4);
 for(const[px,pz,pw,pd]of[[x0,z0,w,3],[x0,z1-3,w,3],[x0,z0+3,3,d-6],[x1-3,z0+3,3,d-6]])B(L,'asfalto',px,-.04,pz,pw,.08,pd,{solid:false},3);
 for(const[px,pz,pw,pd]of[[x0+3,z0+3,w-6,1],[x0+3,z1-4,w-6,1],[x0+3,z0+4,1,d-8],[x1-4,z0+4,1,d-8]])B(L,'calcada',px,-.03,pz,pw,.09,pd,{solid:false},2.5);
 marcarRuas(L,o,x0,z0,a,b);
 const nChao=L.length;PAL=null;INT=novoInt();faz(L,x0+4,z0+4,w-8,d-8);const pal=PAL,interior=INT;
 lampada(L,x0+3.5,z0+3.5);lampada(L,x1-3.5,z1-3.5);
 INT=interior;INT.tipo=null;for(const[bx,bz]of[[x0+w*.3-3,z0+3.1],[x0+w*.86,z1-3.95]]){bancoPraca(L,bx,bz);gente('p_sentada',bx+.9,bz+.5)}
 const pz=z1-3.6;caixa(L,'metal',x0+w/2-2.7,0,pz-.15,.2,2.2,.2);caixa(L,'metal',x0+w/2+2.5,0,pz-.15,.2,2.2,.2);
 VOX.splice(antes);
 /* malhas próprias desta obra */
 if(!GEO1)GEO1=new THREE.BoxGeometry(1,1,1);const cont={};L.forEach(v=>v.i=(cont[v.t]=(cont[v.t]||0)+1)-1);
 const grupo=new THREE.Group(),m={};for(const t in cont){m[t]=new THREE.InstancedMesh(GEO1,MAT[t],cont[t]);m[t].frustumCulled=false;grupo.add(m[t])}
 /* a estrutura sobe de baixo para cima, dividida em partes iguais */
 const NP_=partes(o),corpo=L.slice(nChao,L.length-10).sort((p,q)=>p.y-q.y||p.x-q.x||p.z-q.z);L.forEach((v,k)=>v.parte=0);corpo.forEach((v,k)=>v.parte=pal?v.e||0:1+Math.floor(k*NP_/corpo.length));
 const feitas=o.n===undefined?NP_:o.n;
 const pl=placaObra(nome),pl2=placaObra('Em obra: '+nome,'#ffffff'),pl0=placaObra('Obra surpresa','#ffffff');pl.position.set(x0+w/2,2.7,pz+.1);pl2.position.copy(pl.position);pl0.position.copy(pl.position);grupo.add(pl,pl2,pl0);cena.add(grupo);
 const cubo=new THREE.Mesh(GEO1,MAT.questao),halo=new THREE.Sprite(PONTO);halo.scale.set(2.6,2.6,1);cubo.add(halo);grupo.add(cubo);
 const obra={pal,telas:[],o,L,m,grupo,pl,pl2,pl0,anim:null,cubo,t0:performance.now()/1000,fim:!anim,c:[x0+w/2,3,z0+d/2],x0,x1,z0,z1,gente:[],carro:null};cubo.userData.obra=obra;moverCubo(obra);
 /* quadros nas paredes do castelo */
 if(pal)for(const q of pal.quadros){const tx=new THREE.TextureLoader().load(URLI(q.img));tx.colorSpace=THREE.SRGBColorSpace;const tela=new THREE.Mesh(new THREE.PlaneGeometry(q.w,q.h),new THREE.MeshBasicMaterial({map:tx,transparent:true}));tela.position.set(q.x,q.y,q.z);tela.rotation.y=q.ry;tela.userData.e=q.e;tela.visible=false;grupo.add(tela);obra.telas.push(tela)}
 L.forEach((v,k)=>{v.atraso=anim?Math.random()*.6:0;if(v.parte>feitas)poe(obra,v,0);else{poe(obra,v,anim?0:1);solidar(v)}});
 /* um carro na rua e duas pessoas na calçada */
 const car=fazerCarro(['bandeira','azul','amarela','branca'][(o.i+o.j)%4]);sinalIniciar();grupo.add(car);obra.carro=car;
 /* duas pessoas paradas na calçada */
 for(let k=0;k<2;k++){const n=proximo('e',EMPE),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:texW(n),alphaTest:.45}));sp.center.set(.5,0);sp.scale.set(1.75*LARG[n]/600,1.75,1);sp.position.set(k?x0+3.5:x0+w*.72,0,k?z0+d*.45:z1-3.5);grupo.add(sp);obra.gente.push(sp)}
 placasObra(grupo,o,x0,z1);focos(grupo,postesDe(o,x0,z0,x1,z1));
 obra.int=montarInt(interior,grupo);OBRAS.push(obra);return obra}
const Mx=()=>({m:new THREE.Matrix4(),p:new THREE.Vector3(),q:new THREE.Quaternion(),s:new THREE.Vector3()});let MX=null;
function poe(ob,v,p){if(!MX)MX=Mx();const e=1-Math.pow(1-p,3);MX.p.set(v.x,v.y+(1-e)*9,v.z);MX.q.setFromAxisAngle(UP,(1-e)*3);MX.s.set(v.w*e,v.h*e,v.d*e);MX.m.compose(MX.p,MX.q,MX.s);ob.m[v.t].setMatrixAt(v.i,MX.m);ob.m[v.t].instanceMatrix.needsUpdate=true}
/* a cada parte o bloco ? aparece em outro ponto da calçada */
function ponto(ob){const{x0,x1,z0,z1,o}=ob,w=x1-x0,d=z1-z0,P=[[x0+w*.28,z1-3.5,0,1],[x1-3.5,z0+d*.5,1,0],[x0+w*.62,z0+3.5,0,-1],[x0+3.5,z0+d*.72,-1,0],[x0+w*.8,z1-3.5,0,1],[x1-3.5,z0+d*.25,1,0]];return P[(o.i*3+o.j+(o.n||0))%P.length]}
function moverCubo(ob){if(ob.pal){const[x,y,z]=ob.pal.spots[Math.min(ob.o.n??99,99)];ob.cubo.position.set(x,y+1.2,z);ob.cubo.userData.y=y+1.2;return}const[x,z]=ponto(ob);ob.cubo.position.set(x,1.2,z);ob.cubo.userData.y=1.2}
function remover(ob){descartarInt(ob.int);ob.telas.forEach(t=>{t.material.map.dispose();t.material.dispose();t.geometry.dispose()});for(const p of[ob.pl2,ob.pl0]){p.material.map.dispose();p.material.dispose()}ob.L.forEach(v=>celulas(v,k=>GRADE.get(k)?.delete(v)));cena.remove(ob.grupo);Object.values(ob.m).forEach(m=>m.dispose());ob.pl.material.map.dispose();ob.pl.material.dispose();OBRAS.splice(OBRAS.indexOf(ob),1)}

/* ---------- chamado ao entrar na cidade e a cada quadro ---------- */
function livreCarregar(){SOBRE=null;while(OBRAS.length)remover(OBRAS[0]);LIVRE=[];PROX=0;SENTADO=null;
 /* na ilha a névoa fica mais longe, para ver a cidade do alto do castelo */
 cena.fog.near=180;cena.fog.far=560;
 AGUA.scale.set(3,2,1);AGUA.material.map.repeat.set(210,220);
 if(!livreOn())return;
 /* o paredão do oeste sai para a cidade poder crescer para aquele lado */
 VOX.filter(v=>v.on&&v.x<-79.5&&(v.t==='falesia'||v.t==='grama')).forEach(desligar);
 for(const o of(S.livre||[])){if(!item(o.t))continue;const c={...o};criar(c,false);LIVRE.push(c)}}
function livrePeca(ob,v,x,y,z,k,ry){if(!MX)MX=Mx();MX.p.set(x,y,z);MX.q.setFromAxisAngle(UP,ry||0);MX.s.set(v.w*k,v.h*k,v.d*k);MX.m.compose(MX.p,MX.q,MX.s);ob.m[v.t].setMatrixAt(v.i,MX.m);ob.m[v.t].instanceMatrix.needsUpdate=true}
/* o mesmo efeito das fases: as peças giram fechando no centro e depois voam para o lugar */
function girar(ob,t){for(let n=ob.anim.length-1;n>=0;n--){const a=ob.anim[n],v=a.v,p=(t-a.t0)/a.dur;if(p<0)continue;
  if(!a.voo){if(p<1){const r=a.r*(1-p*p),g=a.ang+volta(p);livrePeca(ob,v,a.c[0]+Math.cos(g)*r,a.c[1]+a.h*(1-p),a.c[2]+Math.sin(g)*r,.3*(1-p*.8),g*2)}
   else{livrePeca(ob,v,0,-50,0,0);a.voo=true;a.t0=t+a.espera;a.dur=.4}continue}
  if(p>=1){livrePeca(ob,v,v.x,v.y,v.z,1);ob.anim.splice(n,1);if(t-ultEncaixe>.11){ultEncaixe=t;Som.toca('encaixe',.45,0,.8+Math.random()*.6);brilho('estrela',v.x,v.y+v.h/2,v.z,{dur:.45,de:.3,ate:2.2})}continue}
  const e=1-Math.pow(1-p,3);livrePeca(ob,v,a.c[0]+(v.x-a.c[0])*e,a.c[1]+(v.y-a.c[1])*e+Math.sin(p*3.14)*2.5,a.c[2]+(v.z-a.c[2])*e,.25+.75*e,(1-e)*5)}}
function livreQuadro(t,dt){
 botaoSentar();
 /* terminada uma obra, o jogo abre a próxima */
 if(livreOn()&&ativo&&S.avisoLivre&&!atual()&&!completa()&&OBRAS.every(o=>o.fim)&&!orbita&&!BOLEIA&&!VOO&&!$('veu').classList.contains('on')){if(!PROX)PROX=t+2.5;else if(t>PROX){PROX=0;proxima()}}else PROX=0;
 const emObra=atual();
 if(S)contador();
 if(livreOn()){const txt=emObra?(emObra.o.n?`Em obra: ${item(emObra.o.t)[1]} (${emObra.o.n}/${partes(emObra.o)})`:'Obra surpresa: responda no bloco ?'):`${completa()?'Cidade completa':'Reconstrução livre'} · ${LIVRE.length} ${LIVRE.length===1?'construção':'construções'}`;if($('fn').textContent!==txt){$('fn').textContent=txt;$('prog').style.width=(emObra?emObra.o.n/partes(emObra.o)*100:100)+'%'}}
 for(const ob of OBRAS){const feitas=ob.o.n===undefined?99:ob.o.n,ok=pronta_(ob.o);
  if(ob.anim){girar(ob,t);if(!ob.anim.length){ob.anim=null;ob.fim=true;moverCubo(ob);if(ok)Som.toca('fase',.8)}}
  else if(!ob.fim){let falta=0;for(const v of ob.L){if(v.parte>feitas)continue;const p=Math.min(1,Math.max(0,(t-ob.t0-v.atraso)/.7));if(v.parte===ob.nova||ob.nova===undefined)poe(ob,v,p);if(p<1&&(ob.nova===undefined||v.parte===ob.nova))falta++}if(!falta){ob.fim=true;if(ok)Som.toca('fase',.8)}}
  if(ob.telas.length)ob.telas.forEach(q=>q.visible=ob.o.n===undefined||q.userData.e<ob.o.n||q.userData.e===ob.o.n&&ob.fim);
  const acabada=ob.fim&&ok;ob.pl.visible=ok&&ob.fim;ob.pl0.visible=ob.o.n===0;ob.pl2.visible=!ob.pl.visible&&!ob.pl0.visible;ob.cubo.visible=!ok&&ob.fim;
  if(ob.cubo.visible){ob.cubo.rotation.y=t*1.1;ob.cubo.position.y=ob.cubo.userData.y+Math.sin(t*2.4)*.12}
  /* carro dando a volta no quarteirão */
  if(acabada&&!$('veu').classList.contains('on'))carroQuadra(ob,dt);else if(ob.s===undefined&&acabada)carroQuadra(ob,0);
  ob.carro.visible=acabada;
  ob.gente.forEach(g=>g.visible=acabada);animarInt(ob.int,ob.pal?e=>ob.o.n===undefined||e<ob.o.n||(e===ob.o.n&&ob.fim):()=>acabada,dt);if(ob.int.roda){const r=ob.int.roda;r.g.visible=acabada||ob.o.n>=partes(ob.o)-2;if(acabada)girarRoda(r,dt)}}}
/* quem está a pé não entra no mar */
function limitar(px,pz){if(!livreOn()){J.x=Math.max(-79,Math.min(81,J.x));J.z=Math.max(-182,Math.min(17,J.z));return}
 J.x=Math.max(XE[0]+.5,Math.min(XE[NX]-.5,J.x));J.z=Math.max(ZE[0]+.5,Math.min(ZE[NZ]-.5,J.z));
 if(VOO||terra(J.x,J.z))return;
 if(terra(px,pz)){if(terra(J.x,pz))J.z=pz;else if(terra(px,J.z))J.x=px;else{J.x=px;J.z=pz}return}
 /* pousou sobre a água: vai para a terra mais próxima */
 for(let r=1;r<200;r++)for(let k=0;k<16;k++){const a=k*Math.PI/8,x=J.x+Math.cos(a)*r,z=J.z+Math.sin(a)*r;if(terra(x,z)&&!bate(x,.3,z)){J.x=x;J.z=z;aviso('Você pousou na terra firme mais próxima.');return}}}

/* ---------- aviso e próxima obra ---------- */
function avisoLivre(){ocupado=false;soltar();$('cartao').classList.remove('grande');
 $('cartao').innerHTML=`<h2>Daqui em diante é reconstrução livre</h2><p>Você terminou os desafios. A parte que o professor avalia <b>já está registrada</b>.</p><p>Agora a cidade é uma ilha que cresce sobre o mar. <b>Siga a seta</b> até o bloco <b>?</b>: cada obra é uma surpresa, e você só descobre o que está construindo quando começa a responder sobre <b>Beberibe, o Ceará e o Brasil</b>. <b>Nada daqui vale nota.</b></p>`;
 botao('Começar a construir',()=>{S.avisoLivre=true;salvar();fechar()});$('veu').classList.add('on')}
function cabe(a,b,i,j){let perto=false;for(let p=i;p<i+a;p++)for(let q=j;q<j+b;q++){if(p<0||q<0||p>=NX||q>=NZ||terraCel(p,q))return false;if(terraCel(p+1,q)||terraCel(p-1,q)||terraCel(p,q+1)||terraCel(p,q-1))perto=true}return perto}
/* sorteia uma obra que ainda não existe e o lugar livre mais perto do construtor */
/* o Grande Castelo vem primeiro; depois as outras obras, sorteadas */
function escolher(){const falta=CATALOGO.filter(c=>!LIVRE.some(o=>o.t===c[0])),grande=falta.filter(c=>c[0]==='palacio');
 for(const c of[...grande,...mix(falta.filter(c=>c[0]!=='palacio'))]){const[t,,a,b]=c;let melhor=null,md=1e9;
  /* o castelo fica ao norte, com a porta e as janelas da frente voltadas para a cidade */
  if(t==='palacio'){const i=[5,4,6,3,7].find(i=>cabe(a,b,i,0));if(i!==undefined)return{t,i,j:0,n:0}}
  for(let i=0;i<=NX-a;i++)for(let j=0;j<=NZ-b;j++)if(cabe(a,b,i,j)){const d=Math.hypot((XE[i]+XE[i+a])/2-J.x,(ZE[j]+ZE[j+b])/2-J.z)+Math.random()*12;if(d<md){md=d;melhor={t,i,j,n:0}}}
  if(melhor)return melhor}return null}
const completa=()=>CATALOGO.every(c=>LIVRE.some(o=>o.t===c[0]));
let PROX=0;
function proxima(){const o=escolher();if(!o)return;criar(o,true);LIVRE.push(o);guardar();Som.toca('brilho',.6);aviso('Há uma nova obra surpresa. Siga a seta até o bloco ?.')}
function camSobre(){}
function guardar(){S.livre=LIVRE.map(({t,i,j,n})=>n===undefined?{t,i,j}:{t,i,j,n});salvar()}
/* para o professor conhecer a parte livre sem responder as 60 perguntas; não é salvo nem entra no painel */
function demoLivre(){S={av:0,ano:'5',nome:'Professor',turma:'',demo:true,tempo:0,seguidos:0,f:NF,feitos:[],filaP:[],filaM:[],v2:true,erros:{},revisar:[],ok:{P:0,M:0},err:{P:0,M:0},livre:[]};entrar()}

/* ---------- as perguntas da obra ---------- */
function geo(){const g=S.geo||(S.geo={fila:[],ok:0,err:0});g.fila=g.fila.filter(i=>CIDADE[i]);
 if(!g.fila.length){const ids=CIDADE.map((q,i)=>i).filter(i=>String(S.ano)!=='2'||CIDADE[i].n===1);g.fila=mix(ids)}return g}
function perguntaObra(ob){desembarcar(true);soltar();const g=geo(),qi=g.fila[0],q=CIDADE[qi],total=partes(ob.o);travado=false;$('cartao').classList.remove('grande');
 $('cartao').innerHTML=`<h2>${ob.o.n?`${item(ob.o.t)[1]}: parte ${ob.o.n+1} de ${total}`:'Obra surpresa: acerte para descobrir'}</h2><small>${q.tema}</small><div class="ferr"><button class="bt2" id="ouvir">🔈 Ouvir</button><button class="bt2" id="letra">A+ Letra grande</button> <button class="bt2" id="dica">💡 Dica</button></div><div class="enun"></div><div id="ops"></div><p class="dicap" id="dicap" style="display:none"></p><p id="ret"></p><div id="acao"><button class="bt2" id="fechar">Voltar à cidade</button></div>`;
 $('cartao').querySelector('.enun').textContent=q.p;$('fechar').onclick=fechar;
 const ordem=mix([q.c,...q.e]);$('dica').onclick=()=>{$('dicap').textContent='💡 '+q.d;$('dicap').style.display=''};$('letra').onclick=()=>$('cartao').classList.toggle('grande');
 if(window.speechSynthesis)$('ouvir').onclick=()=>falar(q.p+'. '+ordem.map((o,n)=>'Opção '+'ABCD'[n]+': '+o).join('. '));else $('ouvir').style.display='none';
 ordem.forEach((o,n)=>{const b=document.createElement('button');b.className='op';b.textContent='ABCD'[n]+') '+o;b.onclick=()=>{
  if(travado||performance.now()-aberto<450)return;travado=true;calarVoz();g.fila.shift();$('dica').style.display=$('dicap').style.display='none';
  if(o===q.c){b.classList.add('ok');Som.toca('certo',.9);g.ok++;$('ret').textContent='Certo!';const ex=document.createElement('p');ex.className='expl';ex.textContent='Você sabia? '+q.x;$('ret').after(ex);
   /* a parte conta já no acerto, para não se perder se a página fechar */
   ob.o.n++;guardar();$('acao').innerHTML='<button class="bt" id="segue">Montar a parte</button>';$('segue').onclick=()=>{$('segue').onclick=null;fechar();erguer(ob)};$('segue').scrollIntoView({block:'nearest'})}
  else{b.classList.add('no');Som.toca('erro',.8);g.err++;g.fila.push(qi);salvar();$('cartao').classList.add('treme');setTimeout(()=>$('cartao').classList.remove('treme'),900);
   $('ret').textContent='Ainda não. Dica: '+q.d+' O bloco trará outra pergunta.';$('acao').innerHTML='<button class="bt">Entendi</button>';$('acao').firstChild.onclick=fechar}};
  $('ops').appendChild(b)});
 aberto=performance.now();$('veu').classList.add('on')}
function erguer(ob){ob.nova=ob.o.n;ob.fim=false;const t=performance.now()/1000,V=ob.L.filter(v=>v.parte===ob.nova),n=V.length,esp=Math.min(.45,n*.006),med=k=>V.reduce((a,v)=>a+v[k],0)/n,c=[med('x'),med('y')+.6,med('z')];
 const raio=Math.max(3.5,Math.min(12,Math.max(...V.map(v=>Math.hypot(v.x-c[0],v.z-c[2])))*.7)),fim=GIRO+esp+.4,q={x:ob.cubo.position.x,y:ob.cubo.userData.y-1.2,z:ob.cubo.position.z};
 ob.anim=[...V].sort((a,b)=>a.y-b.y).map((v,k)=>{solidar(v);livrePeca(ob,v,0,-50,0,0);return{v,t0:t+(k%25)*.02,dur:GIRO-(k%25)*.02,c,r:raio*(.45+Math.random()*.65),ang:Math.random()*6.28,h:(Math.random()-.35)*4,espera:n>1?k/(n-1)*esp:0,voo:false}});
 espiral(c,raio*1.25,GIRO);for(let k=0;k<90;k++)faisca(q.x,q.y+1.2,q.z,6);
 magia(pronta_(ob.o)?4:0,{v:V},q,fim);
 /* se alguém ficou dentro da parede nova, volta para a rua */
 if(bate(J.x,J.y+.05,J.z))diante(ob);
 const nome=item(ob.o.t)[1],etapaPal=ob.pal?` ${ob.pal.nomes[ob.nova-1]}.`:'';aviso(pronta_(ob.o)?`Obra concluída: ${nome}!`:ob.nova===1?`Surpresa: você está construindo ${nome}!`:`Parte ${ob.o.n} de ${partes(ob.o)} montada.`+etapaPal)}
/* na rua, de frente para o bloco ? e para a obra */
function diante(ob){if(ob.pal){const c=ob.cubo.position;Object.assign(J,{x:c.x,z:c.z+2.2,y:ob.cubo.userData.y-1.2,vy:0,pit:.02,yaw:0});return}const[x,z,nx,nz]=ponto(ob);Object.assign(J,{x:x+nx*2.3,z:z+nz*2.3,y:0,vy:0,pit:.02,yaw:Math.atan2(nx,nz)})}

/* ---------- sentar nos sofás e cadeiras ---------- */
let SENTADO=null;
function assentoPerto(){for(const ob of OBRAS){const r=ob.int.roda;if(r&&r.g.visible&&J.y<1.6&&Math.abs(J.x-r.g.position.x)<8&&Math.abs(J.z-r.g.position.z)<5)return{roda:r}}let melhor=null,md=1.9;for(const ob of OBRAS){if(!ob.pal)continue;for(const s of ob.pal.seats){if(ob.o.n!==undefined&&s.e>ob.o.n)continue;if(Math.abs(s.y-J.y)>1.2)continue;const d=Math.hypot(s.x-J.x,s.z-J.z);if(d<md){md=d;melhor=s}}}return melhor}
function sentar(){const s=assentoPerto();if(!s||VOO||BOLEIA)return;SENTADO={x:J.x,y:J.y,z:J.z};
 if(s.roda){/* entra na cabine que estiver mais perto do chão */const g=s.roda.giro.rotation.z,alt=c=>c.position.x*Math.sin(g)+c.position.y*Math.cos(g);SENTADO.roda=s.roda;SENTADO.cab=[...s.roda.cab].sort((a,b)=>alt(a)-alt(b))[0];Object.assign(J,{yaw:0,pit:-.12});OLHAR=null;naRoda();Som.toca('brilho',.6);aviso('Boa volta! Arraste para olhar a cidade do alto. Toque em “Descer” para sair.');return}Object.assign(J,{x:s.x,y:s.y,z:s.z,yaw:s.yaw,pit:0,vy:0,chao:true});OLHAR=null;Som.toca('clique',.6);aviso('Arraste para olhar em volta. Ande para levantar.')}
function naRoda(){const{roda:r,cab}=SENTADO,a=r.giro.rotation.z,px=cab.position.x,py=cab.position.y;Object.assign(J,{x:r.g.position.x+px*Math.cos(a)-py*Math.sin(a),y:r.g.position.y+px*Math.sin(a)+py*Math.cos(a)-2.85,z:r.g.position.z,vy:0,chao:false})}
function levantar(){if(!SENTADO)return;const{x,y,z}=SENTADO;Object.assign(J,{x,y,z,vy:0,pit:.02});SENTADO=null}
function sentado(){if(VOO||BOLEIA){if(SENTADO.roda)levantar();else SENTADO=null;return}if(SENTADO.roda){naRoda();return}if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','Space'].some(k=>tecla[k]))levantar()}
function botaoSentar(){const b=$('sentar'),ver=ativo&&!VOO&&!BOLEIA&&!orbita&&(SENTADO||assentoPerto());b.style.display=ver?'':'none';const txt=SENTADO?(SENTADO.roda?'⬇ Descer':'Levantar'):assentoPerto()?.roda?'🎡 Andar na roda-gigante':'🛋 Sentar';if(b.textContent!==txt)b.textContent=txt}
$('sentar').onclick=()=>{SENTADO?levantar():sentar();$('sentar').blur()};
addEventListener('keydown',e=>{if(e.code==='KeyC'&&ativo&&!$('veu').classList.contains('on'))SENTADO?levantar():sentar()});
