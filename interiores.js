/* Interiores: móveis, funcionários, usuários, portas que abrem com som e a roda-gigante. */
let INT=novoInt();
function novoInt(){return{gente:[],portas:[],telas:[],roda:null,q:null}}
/* largura de cada figura para 600 de altura */
const LARG={p_aluno:356,p_aluna:335,p_prof:244,p_gesso:302,p_maca:741,p_enf:198,p_recep:171,p_atend:165,p_cliente:290,p_cesta:240,p_sentada:295,p_garcom:240,p_juiz:224,p_padre:200,p_jogador:444,p_balao:259,rei:0,rainha:0,cisne:851,cisne_asas:606,cavalo:426,armadura:239,trono:369,piano:493,harpa:239,bau:546,globo:330,luneta:384,chafariz:432,roseira:552,cipreste:160,leao:318,caldeirao:606,armas:499};
Object.assign(LARG,{n_empresario:210,n_gestante:172,n_ciclista:182,n_feirante:249,n_menino:179,n_ruiva:173,n_skate:235,n_avo:211,f_senhora:207,f_homem:203,f_coral:182,f_coroinha:196,s_jornal:267,s_mae:222,s_celular:290,s_picole:208,s_fiel1:245,s_fiel2:215,s_fiel3:234,s_fiel4:204,n_motorista:217,n_cobradora:195,n_viajante:252,n_mochila:228,n_picole:253,n_gari:265,n_transito:213,n_sanfona:233,n_agricultor:213,n_rendeira:208,n_pescador:212,n_jovem:193});
/* grupos de pessoas: cada vez que um papel genérico aparece, entra a próxima da fila */
const EMPE=['p_cliente','n_empresario','n_gestante','n_ciclista','n_feirante','n_avo','n_viajante','n_mochila','n_agricultor','n_rendeira','n_pescador','n_jovem','p_cesta','n_sanfona','n_picole','n_gari','n_transito','n_cobradora'],
 SENTA=['p_sentada','s_jornal','s_fiel1','s_mae','s_fiel2','s_celular','s_fiel3','s_picole','s_fiel4'],CRIANCA=['p_balao','n_menino','n_ruiva','n_skate'],FIEIS=['f_senhora','n_avo','f_homem','n_rendeira','f_coral','n_agricultor','n_gestante','f_coroinha','n_pescador','n_feirante','n_jovem','n_empresario'],ATEND=['p_atend','n_jovem','p_recep','n_empresario','f_senhora','n_cobradora','f_homem','n_gestante'],FIEIS_S=['s_fiel1','s_fiel2','s_fiel3','s_fiel4','s_mae','p_sentada'];
/* jogadores, alunos, guardas, professores e equipe de saúde */
Object.assign(LARG,{j1:261,j2:233,j3:261,j4:235,j5:235,j6:248,j7:233,j8:231,a1:345,a2:317,a3:268,a4:338,a5:368,a6:336,a7:276,a8:375,g1:246,g2:226,g3:264,g4:238,g5:248,g6:255,g7:291,g8:276,t_prof1:201,t_profa1:189,t_enf1:210,t_med1:188,t_prof2:203,t_profa2:197,t_enf2:213,t_med2:194});
const ESC={a1:1.0,a2:1.03,a3:1.22,a4:1.02,a5:1.01,a6:0.99,a7:1.21,a8:1.0,g1:1.1,g2:0.96,g3:0.99,g4:1.01,g5:1.12,g6:0.99,g7:1.02,g8:1.03};
const JOG=['j1','j2','j3','j4','p_jogador','j5','j6','j7','j8'],ALU=['a1','a2','a3','a4','a5','a6','a7','a8'],GUA=['g1','g2','g3','g4','guarda','g5','g6','g7','g8'],
 PROF=['p_prof','t_prof1','t_profa1','t_prof2','t_profa2'],ENF=['p_enf','t_enf1','t_enf2'],MED=['medica','t_med1','t_med2'];
const PAPEL={p_jogador:['j',JOG],p_aluno:['al',ALU],p_aluna:['al',ALU],guarda:['g',GUA],p_prof:['pr',PROF],p_enf:['en',ENF],medica:['me',MED]};
const ALTP={j1:1.35,j2:1.35,j3:1.35,j4:1.35,j5:1.35,j6:1.35,j7:1.35,j8:1.35,a1:1.4,a2:1.4,a3:1.4,a4:1.4,a5:1.4,a6:1.4,a7:1.4,a8:1.4,g1:1.85,g2:1.85,g3:1.85,g4:1.85,g5:1.85,g6:1.85,g7:1.85,g8:1.85,t_prof1:1.75,t_profa1:1.75,t_enf1:1.75,t_med1:1.75,t_prof2:1.75,t_profa2:1.75,t_enf2:1.75,t_med2:1.75,n_menino:1.35,n_ruiva:1.3,n_skate:1.6,f_coroinha:1.45,s_jornal:1.4,s_mae:1.4,s_celular:1.4,s_picole:1.2,s_fiel1:1.4,s_fiel2:1.4,s_fiel3:1.4,s_fiel4:1.4,p_aluno:1.35,p_aluna:1.45,p_prof:1.75,p_gesso:1.45,p_maca:1.45,p_enf:1.72,p_recep:1.8,p_atend:1.72,p_cliente:1.75,p_cesta:1.78,p_sentada:1.45,p_garcom:1.78,p_juiz:1.78,p_padre:1.78,p_jogador:1.75,p_balao:1.55};
/* adultos sentados em bancos */
Object.assign(LARG,{b1:252,b2:187,b3:261,b4:220,b5:249,b6:197,b7:257,b8:223});
Object.assign(ALTP,{b1:1.45,b2:1.45,b3:1.45,b4:1.45,b5:1.45,b6:1.45,b7:1.45,b8:1.45});
SENTA.push('b1','b2','b3','b4','b5','b6','b7','b8');FIEIS_S.push('b1','s_jornal','b2','b3','s_celular','b4','b5','b6','b7','b8');
const GIRA={};
const proximo=(nome,l)=>l[(GIRA[nome]=((GIRA[nome]??-1)+1))%l.length];
function variar(img){if(PAPEL[img]&&!(img==='guarda'&&INT.tipo==='delegacia'))return proximo(...PAPEL[img]);if(img==='guarda')return proximo('pol',['n_transito','guarda']);if(img==='p_cliente'||img==='p_cesta')return proximo('e',EMPE);if(img==='p_sentada'||(img==='p_gesso'&&INT.tipo!=='hospital'))return proximo('s',SENTA);if(img==='p_atend'||img==='p_recep')return proximo('a',ATEND);if(img==='p_balao')return proximo('c',CRIANCA);return img}
function gente(img,x,z,y=0,h){img=variar(img);INT.gente.push({img,x,y,z,h:(h||ALTP[img]||1.75)*(ESC[img]||1),q:INT.q})}
function porta(x,z,w=2,h=2.6,ry=0,y=0){INT.portas.push({x,y,z,w,h,ry,q:INT.q})}
function tela(img,x,y,z,w,h,ry=0){INT.telas.push({img,x,y,z,w,h,ry,q:INT.q})}

/* ---------- montagem na cena ---------- */
let GEOI=null,TXI={};
function montarInt(I,pai){if(!GEOI)GEOI=new THREE.BoxGeometry(1,1,1);const O={gente:[],portas:[],telas:[],roda:null};
 for(const g of I.gente){const m=texW(g.img),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:m,alphaTest:.45}));sp.center.set(.5,0);const w=LARG[g.img]||(typeof PNPC!=='undefined'&&PNPC[g.img])||(typeof PROP!=='undefined'&&PROP[g.img]*600)||260;
  sp.scale.set(g.h*w/600,g.h,1);sp.position.set(g.x,g.y,g.z);sp.visible=false;sp.userData.q=g.q;pai.add(sp);O.gente.push(sp)}
 for(const d of I.portas){const gr=new THREE.Group(),piv=new THREE.Group(),folha=new THREE.Mesh(GEOI,MAT.porta),puxa=new THREE.Mesh(GEOI,MAT.amarela);
  gr.position.set(d.x,d.y,d.z);gr.rotation.y=d.ry;piv.position.x=-d.w/2;folha.scale.set(d.w-.06,d.h-.04,.14);folha.position.set(d.w/2,d.h/2,0);puxa.scale.set(.1,.3,.24);puxa.position.set(d.w-.3,1.15,0);
  piv.add(folha,puxa);gr.add(piv);gr.visible=false;pai.add(gr);O.portas.push({gr,piv,x:d.x,y:d.y,z:d.z,aberta:false,a:0,q:d.q})}
 for(const t of I.telas){if(!TXI[t.img]){TXI[t.img]=new THREE.TextureLoader().load(URLI(t.img+'.jpg'));TXI[t.img].colorSpace=THREE.SRGBColorSpace}
  const p=new THREE.Mesh(new THREE.PlaneGeometry(t.w,t.h),new THREE.MeshBasicMaterial({map:TXI[t.img]}));p.position.set(t.x,t.y,t.z);p.rotation.y=t.ry;p.visible=false;p.userData.q=t.q;pai.add(p);O.telas.push(p)}
 if(I.roda)O.roda=montarRoda(I.roda,pai);
 return O}
/* mostra o que já está pronto e abre as portas perto do jogador; pronto(q) diz se a construção q está de pé */
function animarInt(O,pronto,dt){
 for(const s of O.gente)s.visible=pronto(s.userData.q)&&Math.abs(s.position.x-J.x)<60&&Math.abs(s.position.z-J.z)<60;
 for(const p of O.telas)p.visible=pronto(p.userData.q);
 for(const d of O.portas){const v=pronto(d.q);d.gr.visible=v;if(!v){d.aberta=false;continue}
  const dist=Math.hypot(d.x-J.x,d.z-J.z),perto=!VOO&&Math.abs(d.y-J.y)<1.6&&(d.aberta?dist<3.4:dist<2.6);
  if(perto!==d.aberta){d.aberta=perto;Som.toca(perto?'porta_abre':'porta_fecha',.9)}
  d.a+=((d.aberta?1.75:0)-d.a)*Math.min(1,dt*7);d.piv.rotation.y=d.a}}
function descartarInt(O){for(const s of O.gente)s.material.dispose();for(const p of O.telas){p.material.dispose();p.geometry.dispose()}
 if(O.roda)O.roda.geos.forEach(g=>g.dispose())}

/* ---------- roda-gigante ---------- */
function montarRoda(r,pai){const g=new THREE.Group(),giro=new THREE.Group(),geos=[],R_=r.r,cab=[];g.position.set(r.x,r.y,r.z);
 const G=x=>(geos.push(x),x),peca=(p,geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,MAT[mat]);m.position.set(x,y,z);p.add(m);return m};
 const aro=G(new THREE.TorusGeometry(R_,.16,8,72)),aro2=G(new THREE.TorusGeometry(R_*.62,.08,6,56)),raio=G(new THREE.CylinderGeometry(.07,.07,R_,6)),trav=G(new THREE.CylinderGeometry(.08,.08,1.7,6)),
  eixo=G(new THREE.CylinderGeometry(.55,.55,2.6,16)),cubo=G(new THREE.BoxGeometry(1,1,1)),teto=G(new THREE.ConeGeometry(1.15,.6,4)),lamp=G(new THREE.SphereGeometry(.17,8,6));
 for(const z of[-.8,.8]){peca(giro,aro,'branca',0,0,z);peca(giro,aro2,'metal',0,0,z);
  for(let k=0;k<16;k++){const a=k/16*6.2832,m=peca(giro,raio,'metal',Math.cos(a)*R_/2,Math.sin(a)*R_/2,z);m.rotation.z=a-Math.PI/2}}
 for(let k=0;k<32;k++){const a=k/32*6.2832;peca(giro,lamp,'luz',Math.cos(a)*R_,Math.sin(a)*R_,1)}
 peca(giro,eixo,'bandeira',0,0,0).rotation.x=Math.PI/2;
 const cores=['bandeira','azul','amarela','rosa'];
 for(let k=0;k<10;k++){const a=k/10*6.2832,px=Math.cos(a)*R_,py=Math.sin(a)*R_,t=peca(giro,trav,'metal',px,py,0);t.rotation.x=Math.PI/2;
  const c=new THREE.Group(),cor=cores[k%4];c.position.set(px,py,0);
  peca(c,cubo,'metal',0,-.4,0).scale.set(.08,.8,.08);
  peca(c,teto,cor,0,-.75,0).rotation.y=Math.PI/4;
  peca(c,cubo,cor,0,-1.95,0).scale.set(1.5,.7,1.2);
  for(const x of[-.68,.68])for(const z of[-.52,.52])peca(c,cubo,'metal',x,-1.35,z).scale.set(.08,.6,.08);
  giro.add(c);cab.push(c)}
 /* cavaletes em A, na frente e atrás */
 const H=r.y,abre=H*.55,comp=Math.hypot(H,abre),perna=G(new THREE.CylinderGeometry(.22,.3,comp,8));
 for(const z of[-1.5,1.5])for(const s of[-1,1]){const m=peca(g,perna,'metal',s*abre/2,-H/2,z);m.rotation.z=Math.atan2(s*abre,H)}
 peca(g,cubo,'madeira',0,-H+.15,0).scale.set(abre*2+1,.3,3.6);
 g.add(giro);g.visible=false;pai.add(g);return{g,giro,cab,geos}}
function girarRoda(o,dt){o.giro.rotation.z+=dt*.16;for(const c of o.cab)c.rotation.z=-o.giro.rotation.z}

/* ---------- móveis (L = lista de blocos da construção) ---------- */
const bl=(L,t,x,y,z,w,h,d,solid=true)=>caixa(L,t,x,y,z,w,h,d,{solid});
function mesaI(L,x,z,w=1.4,d=.9,t='madeira'){bl(L,t,x,.8,z,w,.12,d);for(const a of[0,w-.12])for(const b of[0,d-.12])bl(L,'madeira',x+a,0,z+b,.12,.8,.12,false)}
function balcao(L,x,z,w,t='madeira'){bl(L,t,x,0,z,w,1,.55);bl(L,'branca',x-.05,1,z-.05,w+.1,.08,.65,false)}
function cadeiraI(L,x,z,t='bandeira'){bl(L,'metal',x,0,z,.55,.45,.55);bl(L,t,x,.45,z,.55,.1,.55,false);bl(L,t,x,.55,z,.55,.65,.1,false)}
function estante(L,x,z,w,d,h=2){bl(L,'madeira',x,0,z,w,.1,d);for(let y=.6;y<=h;y+=.55){bl(L,'madeira',x,y,z,w,.07,d,false);const n=Math.floor(Math.max(w,d)/.3);
  for(let k=0;k<n;k++)bl(L,['azul','bandeira','folhas','amarela','rosa','ocre'][(k+(y*7|0))%6],w>d?x+.05+k*.3:x+.06,y+.07,w>d?z+.08:z+.05+k*.3,w>d?.2:d-.12,.34,w>d?d-.16:.2,false)}
 for(const a of[0,1])bl(L,'madeira',w>d?x+a*(w-.08):x,0,w>d?z:z+a*(d-.08),w>d?.08:w,h+.1,w>d?d:.08)}
function cama(L,x,z){bl(L,'metal',x,0,z,1,.55,2);bl(L,'branca',x+.03,.55,z+.03,.94,.15,1.94,false);bl(L,'azul',x+.02,.7,z+.7,.96,.06,1.28,false);bl(L,'branca',x+.15,.7,z+.12,.7,.16,.4,false);bl(L,'metal',x,.55,z-.08,1,.6,.08,false)}
function sofaI(L,x,z,w,t='azul'){bl(L,t,x,0,z,w,.45,.8);bl(L,t,x,.45,z,w,.55,.2);for(const a of[0,w-.2])bl(L,t,x+a,.45,z+.2,.2,.25,.6,false)}
function vaso(L,x,z){bl(L,'tijolo',x,0,z,.45,.5,.45);bl(L,'folhas',x-.15,.5,z-.15,.75,.75,.75,false)}

/* ---------- uma sala por tipo. Área interna x0..x1, z0..z1; a porta fica no meio de z1 (frente). ---------- */
const PAREDE=.06;
function sala(tipo,L,x0,z0,x1,z1){INT.tipo=tipo;const W=x1-x0,D=z1-z0,cx=(x0+x1)/2,meioE=cx-1.3,meioD=cx+1.3,
 quadro=(img,w,h,y=1.9,x=cx)=>tela(img,x,y,z0+PAREDE,Math.min(w,W-.4),h);
 /* posições em fileiras, deixando o corredor da porta livre */
 const fileiras=(dx,dz,ini,fim,fn)=>{let n=0;for(let z=z0+ini;z<=z1-fim+.01;z+=dz){for(let x=meioE-.6;x>=x0+.7;x-=dx)fn(x,z,n++);for(let x=meioD+.6;x<=x1-.7;x+=dx)fn(x,z,n++)}};
 const atend=(img='p_recep',z=z0+1)=>{gente(img,cx,z);balcao(L,cx-1.4,z+.45,2.8)};
 const espera=(z,n=2)=>{for(let k=0;k<n;k++){const x=k%2?x1-1:x0+1;gente(k%3===1?'p_gesso':'p_sentada',x,z+Math.floor(k/2)*1.6)}};
 if(tipo==='escola'||tipo==='creche'){quadro('lousa',Math.min(4.4,W*.6),2.2,1.95);gente('p_prof',cx+Math.min(2.7,W*.3),z0+1);mesaI(L,cx-Math.min(3.4,W*.4),z0+.7,1.5,.8);
  fileiras(1.7,1.7,2.8,1.3,(x,z,n)=>gente(n%2?'p_aluna':'p_aluno',x,z,0,tipo==='creche'?1.15:1.35));vaso(L,x0+.3,z1-.8);if(tipo==='creche')gente('p_balao',cx+.6,z0+2.2)}
 else if(tipo==='hospital'){atend('p_recep',z1-3.2>z0+4?z0+.8:z0+.6);
  for(let z=z0+2.6,n=0;z<z1-2.6;z+=2.3,n++){for(const[x,lado]of[[x0+.3,0],[x1-1.3,1]]){if((n+lado)%2){gente('p_maca',x+(lado?0:1),z+1)}else cama(L,x,z)}gente('p_enf',n%2?x0+2.4:x1-2.4,z+.9);bl(L,'metal',n%2?x0+1.5:x1-1.7,0,z+.3,.2,1.7,.2,false)}
  if(W>12)for(let z=z0+3.4,n=0;z<z1-3;z+=2.8,n++){gente('p_maca',x0+4.3,z);gente(n%2?'p_gesso':'p_enf',x1-4,z)}
  espera(z1-1.4,4);gente('medica',cx-1.6,z0+2.6,0,1.75);bl(L,'bandeira',cx-.2,2.3,z0,.4,1.1,.08,false);bl(L,'bandeira',cx-.55,2.65,z0,1.1,.4,.08,false)}
 else if(tipo==='farmacia'){estante(L,x0+.2,z0+.1,W-.4,.45);atend('p_atend',z0+1);gente('p_cliente',cx+1.8,z0+3);gente('p_gesso',x0+1,z1-1.4);estante(L,x0,z0+2.6,.45,Math.max(1,D-4))}
 else if(tipo==='delegacia'){atend('guarda',z0+1);for(const x of[x0+1,x1-2.4]){mesaI(L,x,z0+2.6);cadeiraI(L,x+.4,z0+3.7,'azul');bl(L,'solar',x+.45,.92,z0+2.7,.55,.4,.08,false)}gente('guarda',x0+1.6,z0+2.2);gente('guarda',x1-1.6,z0+2.2);espera(z1-1.4,2);estante(L,x0,z0+.3,.45,1.8)}
 else if(tipo==='bombeiros'){bl(L,'bandeira',x0+.4,.4,z0+1,2,1.5,Math.min(4,D-3));bl(L,'metal',x0+.5,1.9,z0+1.2,1.8,.2,Math.min(3.6,D-3.4),false);for(const b of[1.2,Math.min(3.6,D-2.8)])for(const a of[.2,2.2])bl(L,'asfalto',x0+a,0,z0+b,.4,.6,.6);
  gente('bombeiro',x0+3.2,z0+2);gente('bombeiro',cx+1.6,z0+1.4);mesaI(L,x1-2.4,z0+1.6);cadeiraI(L,x1-2,z0+2.7);for(let k=0;k<4;k++)bl(L,'amarela',x1-.6,0,z0+3+k*.7,.45,1,.45)}
 else if(tipo==='reciclagem'){['azul','bandeira','folhas','amarela'].forEach((c,k)=>{bl(L,c,x0+.4+k*1.3,0,z0+.3,1,1.1,.9);bl(L,'metal',x0+.4+k*1.3,1.1,z0+.3,1.05,.15,.95,false)});gente('catador',cx+1.4,z0+2.2);gente('p_cliente',cx-1.6,z0+3);mesaI(L,x1-2,z0+.6,1.6,1);for(let k=0;k<3;k++)bl(L,'madeira',x1-1.2,0,z0+2+k,.8,.7-k*.1,.8)}
 else if(tipo==='prefeitura'){quadro('cidade0',4,2,2.3);atend('p_recep',z0+1.2);for(const x of[x0+1,x1-2.4]){mesaI(L,x,z0+2.8);cadeiraI(L,x+.4,z0+2);bl(L,'solar',x+.4,.92,z0+2.9,.55,.4,.08,false)}
  gente('p_atend',x0+1.6,z0+2.4);gente('p_cesta',cx+1.9,z0+3.6);espera(z1-1.6,4);vaso(L,x0+.3,z0+.4);vaso(L,x1-.8,z0+.4);bl(L,'bandeira',meioE,0,z0+2.2,2.6,.03,D-2.4,false)}
 else if(tipo==='forum'){bl(L,'madeira',cx-2.2,0,z0+.8,4.4,.5,1.6);bl(L,'madeira',cx-1.4,.5,z0+1.5,2.8,.9,.5);gente('p_juiz',cx,z0+1.2,.5);for(const x of[x0+1,x1-2.4]){mesaI(L,x,z0+3.2);gente('p_cesta',x+.7,z0+2.8)}
  fileiras(1.4,1.6,5,1.2,(x,z,n)=>{if(n%3)gente('p_sentada',x,z)})}
 else if(tipo==='correios'){atend('carteira',z0+1);estante(L,x0+.2,z0+.1,2,.45);for(let k=0;k<6;k++)bl(L,k%2?'ocre':'amarela',x1-1.6+(k%2)*.7,(k/2|0)*.6,z0+.4,.65,.55,.65);gente('p_cliente',cx-.2,z0+3.2);gente('p_cesta',cx+2,z0+3.8);espera(z1-1.5,2)}
 else if(tipo==='banco'){for(let k=0,x=x0+.6;x<x1-1.6;x+=2.4,k++){gente(k%2?'p_atend':'p_recep',x+.7,z0+.9);balcao(L,x,z0+1.35,1.6,'metal');bl(L,'vidro',x,1.1,z0+1.5,1.6,.9,.06,false)}
  gente('p_cliente',x0+2,z0+3);gente('p_cesta',cx+1.8,z0+3.2);espera(z1-1.5,4);gente('guarda',cx-2.2,z1-1);vaso(L,x1-.8,z1-.8)}
 else if(tipo==='rodoviaria'){atend('p_atend',z0+1);quadro('cidade0',3,1.5,2.4);fileiras(1.5,1.8,3.2,1.2,(x,z,n)=>{if(n%4!==2)gente('p_sentada',x,z)});gente('motorista',cx+2,z0+1.9);gente('p_cliente',cx-2,z0+1.9)}
 else if(tipo==='padaria'){estante(L,x0+.2,z0+.1,W*.45,.4,1.8);tela('prateleira',cx+W*.25,1.7,z0+PAREDE,Math.min(4,W*.4),2);gente('padeiro',cx-1,z0+.9);gente('cozinheira',x0+1.2,z0+.9);balcao(L,x0+.4,z0+1.4,Math.max(3,W*.55));for(let k=0;k<6;k++)bl(L,'ocre',x0+.6+k*.45,1.08,z0+1.5,.35,.2,.3,false);
  for(const x of[x1-2.2,x0+.8]){mesaI(L,x,z1-2.2,1.2,.8);gente('p_sentada',x+.6,z1-2.9)}gente('p_cesta',cx+1.6,z0+3)}
 else if(tipo==='igreja'){tela('vitral',cx,5,z0+PAREDE,4,3.4);for(const z of[z0+4,z0+9,z0+14])if(z<z1-2){tela('vitral_pomba',x0+PAREDE,3.6,z,2.2,2.6,Math.PI/2);tela('vitral_pomba',x1-PAREDE,3.6,z,2.2,2.6,-Math.PI/2)}
  bl(L,'pedra',cx-3.4,0,z0+.3,6.8,.3,3);bl(L,'marmore',cx-1.2,.3,z0+1.9,2.4,.9,.7);bl(L,'branca',cx-1.3,1.2,z0+1.85,2.6,.08,.8,false);gente('p_padre',cx,z0+1.4,.3);
  for(const x of[cx-2.6,cx+2.4]){bl(L,'metal',x,.3,z0+.9,.15,1.4,.15,false);bl(L,'luz',x-.03,1.7,z0+.87,.2,.3,.2,false)}
  gente('f_coroinha',cx-1.9,z0+2,.3);gente('f_coroinha',cx+1.9,z0+2,.3);for(let k=0;k<3;k++)gente('f_coral',x0+1.2+k*.9,z0+1.2+k%2*.5);
  for(let z=z0+4.4,n=0;z<z1-2.4;z+=1.7,n++)for(const[a,b]of[[x0+1.2,meioE],[meioD,x1-1.2]]){bl(L,'madeira',a,.38,z,b-a,.12,.45);bl(L,'madeira',a,.5,z+.4,b-a,.55,.08,false);
   for(let x=a+.6,k=0;x<b-.3;x+=1.5,k++)if((n+k)%3!==2)gente(proximo('fs',FIEIS_S),x,z-.12,0,1.4)}
  for(let z=z0+5,n=0;z<z1-2;z+=3.2,n++){gente(proximo('f',FIEIS),x0+.6,z);gente(proximo('f',FIEIS),x1-.6,z+1.4)}
  gente(proximo('f',FIEIS),cx-2.4,z1-1.2);gente(proximo('f',FIEIS),cx+2.4,z1-1.2);
  bl(L,'bandeira',cx-.8,0,z0+3.4,1.6,.03,D-3.6,false)}
 else if(tipo==='biblioteca'){estante(L,x0+.2,z0+.1,W-.4,.45,2.4);for(const x of[x0,x1-.45])estante(L,x,z0+1,.45,Math.max(1.2,D-2.6),2);atend('bibliotecario',z0+1);
  for(let z=z0+3.2;z<z1-1.8;z+=2.4)for(const x of[x0+1.6,x1-3]){mesaI(L,x,z,1.4,.8);gente('p_aluna',x+.7,z-.4)}gente('p_prof',cx+1.7,z1-2)}
 else if(tipo==='museu'){quadro('cidade0',3,1.7);tela('vitral',x0+PAREDE,2,cz_(z0,z1),1.6,1.9,Math.PI/2);tela('portal',x1-PAREDE,2,cz_(z0,z1),2.4,1.7,-Math.PI/2);
  for(const[x,z]of[[x0+1.4,z0+2],[x1-2.2,z0+2],[x0+1.4,z1-2.6],[x1-2.2,z1-2.6]]){bl(L,'branca',x,0,z,.8,1,.8);bl(L,'questao',x+.2,1,z+.2,.4,.45,.4,false)}gente('p_cliente',x0+2.6,z0+3.2);gente('p_aluno',cx+1.8,z0+2.2);gente('sabio',cx-1,z0+1.2,0,1.75);gente('p_aluna',cx+1,z1-2)}
 else if(tipo==='mercado'){tela('prateleira',cx,1.6,z0+PAREDE,W-.6,2.2);for(let x=x0+1.8;x<x1-1.4;x+=3){if(Math.abs(x+.4-cx)<1.6)continue;estante(L,x,z0+2,.7,Math.max(1,D-5),1.5)}
  balcao(L,x0+.4,z1-2,2.2,'metal');gente('p_atend',x0+1.4,z1-2.6);gente('p_cesta',cx,z0+1.6);gente('p_cliente',x0+3.2,z0+1.4);gente('p_cesta',cx+.4,z1-2.4)}
 else if(tipo==='restaurante'){balcao(L,x0+.3,z0+1.2,3);gente('cozinheira',x0+1.6,z0+.7);bl(L,'metal',x1-2.2,0,z0+.2,1.8,1,.8);bl(L,'luz',x1-1.8,1,z0+.4,.4,.1,.4,false);gente('p_garcom',cx+.3,z0+1.8);
  for(let z=z0+2.8;z<z1-1;z+=2.2)for(const x of[x0+1.2,x1-2.4]){mesaI(L,x,z,1.3,.9);bl(L,'branca',x,.92,z,1.3,.03,.9,false);gente('p_sentada',x+.65,z-.45)}}
 else if(tipo==='shopping'){tela('arara',x0+W*.2,1.6,z0+PAREDE,Math.min(5,W*.3),2.2);tela('prateleira',x1-W*.2,1.6,z0+PAREDE,Math.min(5,W*.3),2.2);
  for(const[x,i]of[[x0+W*.2,'p_atend'],[x1-W*.2,'p_recep']]){gente(i,x,z0+1);balcao(L,x-1.2,z0+1.5,2.4)}
  for(const x of[x0+1,x0+4,x1-4.6,x1-1.6]){bl(L,'metal',x,1.4,z1-3,.6,.06,1.6,false);bl(L,'metal',x+.27,0,z1-3,.06,1.4,.06);for(let k=0;k<5;k++)bl(L,['bandeira','azul','amarela','rosa','folhas'][k],x+.1,.6,z1-2.9+k*.3,.4,.8,.1,false)}
  sofaI(L,cx-4.6,cz_(z0,z1),2.6,'bandeira');sofaI(L,cx+2,cz_(z0,z1),2.6);vaso(L,cx-1.9,z0+.4);vaso(L,cx+1.4,z0+.4);
  gente('p_cliente',cx-2,z0+2.6);gente('p_cesta',cx+2.4,z0+3);gente('p_cliente',x1-3,z1-2);gente('p_balao',cx-2.4,z1-2.2);gente('p_sentada',cx+3.2,cz_(z0,z1)+1)}
 else if(tipo==='cinema'){tela('cidade0',cx,2.5,z0+PAREDE,Math.min(W-2,9),Math.min(W-2,9)*.45);balcao(L,x1-2.6,z1-1.4,2.2,'bandeira');gente('p_atend',x1-1.5,z1-2);
  for(let z=z0+3.6;z<z1-2.4;z+=1.6){for(let x=meioE-.6,n=0;x>x0+.6;x-=1.2,n++)if((n+Math.round(z))%4!==1)gente('p_sentada',x,z);for(let x=meioD,n=0;x<x1-.9;x+=1.2,n++)if((n+Math.round(z))%4!==2)gente('p_sentada',x+.3,z)}}
 else if(tipo==='arara'){tela('arara',cx,1.6,z0+PAREDE,W-.3,1.9);gente('p_atend',cx-.8,z0+.8);balcao(L,x0+.1,z0+1.3,Math.min(1.8,W*.45));gente('p_cliente',cx+.9,z0+2.6)}
 else if(tipo==='doces'){tela('prateleira',cx,1.6,z0+PAREDE,W-.3,1.9);gente('p_recep',cx-.8,z0+.8);balcao(L,x0+.1,z0+1.3,Math.min(1.8,W*.45));gente('p_cesta',cx+.9,z0+2.6)}
 else if(tipo==='casa'){sofaI(L,x0+.1,z0+.1,Math.min(2,W*.5),'bandeira');mesaI(L,x1-1.3,z0+.2,1.1,.8);cadeiraI(L,x1-1,z0+1.2,'madeira');gente(Math.random()<.5?'p_sentada':'p_balao',x0+.9,z0+1.5);vaso(L,x0+.1,z1-.6)}
 else if(tipo==='hotel'){atend('p_recep',z0+.8);sofaI(L,x0+.3,z0+2.6,2.2);mesaI(L,x0+.8,z0+3.8,1.2,.7);gente('p_sentada',x0+3.2,z0+3.6);cama(L,x1-1.3,z0+.3);cama(L,x1-2.8,z0+.3);gente('p_cliente',cx+2,z0+3.4);vaso(L,x1-.8,z1-.8)}
 else if(tipo==='moradia'){sofaI(L,x0+.2,z0+.2,2.4,'bandeira');mesaI(L,x0+.7,z0+1.8,1.4,.8);gente('p_sentada',x0+3.4,z0+1);mesaI(L,x1-2.4,z0+2.6,1.6,1);gente('p_sentada',x1-1.6,z0+2.2);gente('p_balao',cx+1.6,z0+4);cama(L,x1-1.3,z0+.2);estante(L,x0,z0+3,.45,1.8)}
 else if(tipo==='posto'){tela('prateleira',cx,1.6,z0+PAREDE,W-.5,1.7);gente('p_atend',cx-1.4,z0+.8);balcao(L,x0+.2,z0+1.25,2);gente('p_cesta',cx+1.2,z0+2)}
 else if(tipo==='ginasio'){bl(L,'ocre',x0+.5,0,z0+.5,W-1,.06,D-1,false);bl(L,'branca',cx-.07,.07,z0+.5,.14,.01,D-1,false);
  for(let k=0;k<3;k++)for(const[a,b]of[[x0+.3,meioE-.8],[meioD+.8,x1-.3]])bl(L,k%2?'azul':'branca',a,0,z0+.2+(2-k)*.6,b-a,.4*(k+1),.6);
  for(const[a,b]of[[.25,.45],[.75,.5],[.3,.72],[.68,.7]])gente('p_jogador',x0+W*a,z0+D*b);gente('p_aluna',x1-1,z1-1.4);gente('p_cliente',x0+1,z1-1.6)}
 else if(tipo==='aeroporto'){atend('p_atend',z0+1);for(const x of[x0+1,x1-4]){gente('p_recep',x+1.5,z0+1);balcao(L,x+.2,z0+1.5,2.6,'metal')}fileiras(1.6,2,3.4,1.2,(x,z,n)=>{if(n%3)gente('p_sentada',x,z)});gente('p_cliente',cx+2,z0+2.4);gente('p_cesta',cx-2,z1-2)}
}
function cz_(a,b){return(a+b)/2}
