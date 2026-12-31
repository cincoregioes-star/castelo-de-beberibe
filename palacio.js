/* O Grande Castelo da reconstrução livre: 100 etapas, uma por resposta certa.
   Lote de 64 x 64 m (local). A frente (portaria) é o lado z = 64.
   Fosso, ponte, muralha com passeio, torres redondas, jardim com lago e o palácio ao fundo. */
let PAL=null;
function palacio(L,x,z,W,D){
 const ox=x+(W-64)/2,oz=z+(D-64)/2;
 const P=PAL={nomes:[],spots:[],andar:[],seats:[],quadros:[]};
 let E=0;
 const etapa=(nome,onde,fn)=>{const de=L.length;E=P.nomes.push(nome);P.spots.push([ox+onde[0],onde[1],oz+onde[2]]);P.andar.push(onde[1]/5);INT.q=E;const dg=INT.gente.length;fn(E);
  /* etapa só de figuras: cada uma ganha sua base de pedra (toda etapa precisa de blocos para a magia) */
  if(L.length===de)for(const g of INT.gente.slice(dg))caixa(L,'pedra',g.x-.5,g.y,g.z-.35,1,.07,.7,{solid:false});
  if(L.length===de)caixa(L,'amarela',ox+onde[0]-.3,onde[1],oz+onde[2]-.3,.6,.05,.6,{solid:false});
  for(let k=de;k<L.length;k++)L[k].e=E};
 const C=(t,a,y,b,w,h,d,solid=true)=>caixa(L,t,ox+a,y,oz+b,w,h,d,{solid});
 const liso=(t,a,y,b,w,h,d)=>C(t,a,y,b,w,h,d,false);
 const F=(t,a,y,b,w,h,d,solid=true,p=2)=>B(L,t,ox+a,y,oz+b,w,h,d,{solid},p);
 /* figuras e objetos 3D em pé (imagens), telas nas paredes e portas que abrem */
 const G=(img,a,y,b,h)=>gente(img,ox+a,oz+b,y,h);
 const T=(img,a,y,b,w,h,lado)=>tela(img,ox+a,y,oz+b,w,h,{s:0,n:Math.PI,l:Math.PI/2,o:-Math.PI/2}[lado]);
 const PT=(a,b,w,h,ry=0,y=0)=>porta(ox+a,oz+b,w,h,ry,y);
 const sent=(a,y,b,yaw)=>P.seats.push({x:ox+a,y,z:oz+b,yaw,e:E});

 /* ---------- peças ---------- */
 /* parede em blocos de 1 m; vaos = [de, ate, y0, y1] ao longo do eixo */
 const parede=(eixo,fixo,de,ate,y0,y1,t='muralha',vaos=[])=>{for(let i=de;i<ate;i++)for(let y=y0;y<y1;y++){if(vaos.some(v=>i+.5>v[0]&&i+.5<v[1]&&y+.5>v[2]&&y+.5<v[3]))continue;const cor=typeof t==='function'?t(i,y):t;eixo==='x'?C(cor,i,y,fixo,1,1,1):C(cor,fixo,y,i,1,1,1)}};
 /* piso fino com vãos (escadas); topo = y */
 const laje=(y,t,x0,x1,z0,z1,vaos=[])=>{const cortes=(ini,fim,l)=>[...new Set([ini,fim,...l.filter(v=>v>ini&&v<fim)])].sort((p,q)=>p-q);
  const X=cortes(x0,x1,vaos.flatMap(v=>[v[0],v[1]])),Z=cortes(z0,z1,vaos.flatMap(v=>[v[2],v[3]]));
  for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){const mx=(X[i]+X[i+1])/2,mz=(Z[j]+Z[j+1])/2;if(vaos.some(v=>mx>v[0]&&mx<v[1]&&mz>v[2]&&mz<v[3]))continue;
   for(let a=X[i];a<X[i+1]-.01;a+=2)for(let b=Z[j];b<Z[j+1]-.01;b+=2)C(t,a,y-.4,b,Math.min(2,X[i+1]-a),.4,Math.min(2,Z[j+1]-b))}};
 /* escada de n degraus de .5, subindo para o norte (z menor) a partir de z0 */
 const escada=(x0,z0,base,larg,n=10,prof=.5,t='muralha')=>{for(let k=0;k<n;k++){const b=z0-(k+1)*prof;C(t,x0,base,b,larg,(k+1)*.5,prof);liso('bandeira',x0+larg/2-.5,base+(k+1)*.5,b,1,.03,prof)}};
 /* cilindro oco de blocos: torres redondas */
 const anel=(cx,cz,r,y0,y1,t,vao,r0=r-1)=>{for(let i=Math.floor(cx-r);i<cx+r;i++)for(let j=Math.floor(cz-r);j<cz+r;j++){const dx=i+.5-cx,dz=j+.5-cz,d=Math.hypot(dx,dz);if(d>r+.15||d<=r0+.05)continue;for(let y=y0;y<y1;y++){if(vao&&vao(dx,dz,y,i,j))continue;C(typeof t==='function'?t(y,i,j):t,i,y,j,1,1,1)}}};
 const cone=(cx,cz,r,y,t='ardosia')=>{let k=0;for(let q=r;q>.7;q-=.7,k++)anel(cx,cz,q,y+k,y+k+1,t,null,Math.max(0,q-1.5));liso('metal',cx-.1,y+k,cz-.1,.2,2.4,.2);liso('bandeira',cx+.1,y+k+1.3,cz-.05,1.8,1,.1)};
 /* telhado de duas águas com o cume ao longo de z, sobre x0..x1 */
 const aguas=(x0,x1,z0,z1,y,t='ardosia')=>{let k=0;for(let a=x0,b=x1;b-a>0;a++,b--,k++){const yy=y+k*.8;if(b-a<=2){F(t,a,yy,z0,b-a,.8,z1-z0,true,3);break}F(t,a,yy,z0,1,.8,z1-z0,true,3);F(t,b-1,yy,z0,1,.8,z1-z0,true,3);if(b-a>2){F('muralha',a+1,yy,z0,b-a-2,.8,1);F('muralha',a+1,yy,z1-1,b-a-2,.8,1)}}};
 const mesa=(y,a,b,w,d,t='madeira')=>{C(t,a,y+.8,b,w,.15,d);for(const p of[a+.1,a+w-.3])for(const q of[b+.1,b+d-.3])liso('madeira',p,y,q,.2,.8,.2)};
 const banco=(y,a,b,dir,lug=3,cor='madeira')=>{const X=dir==='s'||dir==='n',w=lug*.8;C(cor,a,y,b,X?w:.6,.45,X?.6:w);
  C(cor,dir==='l'?a-.15:dir==='o'?a+.6:a,y+.45,dir==='s'?b-.15:dir==='n'?b+.6:b,X?w:.15,.7,X?.15:w,false);
  for(let k=0;k<lug;k++)sent(X?a+k*.8+.4:a+.3,y,X?b+.3:b+k*.8+.4,{s:Math.PI,n:0,l:-Math.PI/2,o:Math.PI/2}[dir])};
 const tapete=(y,a,b,w,d,cor='bandeira')=>{const h=y?y:.1;liso('amarela',a,h,b,w,.03,d);liso(cor,a+.3,h+.02,b+.3,w-.6,.03,d-.6)};
 const lustre=(cx,y,cz,r=1.2)=>{liso('metal',cx-.05,y,cz-.05,.1,1.6,.1);liso('metal',cx-r,y,cz-.06,2*r,.1,.12);liso('metal',cx-.06,y,cz-r,.12,.1,2*r);for(const[p,q]of[[-r,0],[r,0],[0,-r],[0,r],[-r*.6,-r*.6],[r*.6,r*.6],[-r*.6,r*.6],[r*.6,-r*.6]])liso('luz',cx+p-.13,y+.1,cz+q-.13,.26,.35,.26)};
 const tocha=(a,y,b)=>{liso('madeira',a-.07,y,b-.07,.14,.6,.14);liso('luz',a-.14,y+.6,b-.14,.28,.35,.28)};
 const coluna=(cx,cz,h)=>{C('pedra',cx-.7,0,cz-.7,1.4,.4,1.4);F('branca',cx-.45,.4,cz-.45,.9,h-.8,.9);C('ocre',cx-.7,h-.4,cz-.7,1.4,.4,1.4)};
 const barril=(y,cx,cz)=>{C('madeira',cx-.45,y,cz-.45,.9,1.2,.9);liso('metal',cx-.48,y+.25,cz-.48,.96,.08,.96);liso('metal',cx-.48,y+.85,cz-.48,.96,.08,.96)};
 const estante=(y,a,b,len,eixo)=>{const X=eixo==='x';C('madeira',a,y,b,X?len:.5,3,X?.5:len);for(let n=0;n<3;n++)for(let k=.15;k<len-.3;k+=.34){const cor=['azul','bandeira','grama','amarela','rosa','ocre','branca'][(Math.round(k*3)+n*2)%7],h=.55+(Math.round(k*7)%3)*.08;
   X?(liso(cor,a+k,y+.25+n*.95,b+.47,.24,h,.1),liso(cor,a+k,y+.25+n*.95,b-.07,.24,h,.1)):(liso(cor,a+.47,y+.25+n*.95,b+k,.1,h,.24),liso(cor,a-.07,y+.25+n*.95,b+k,.1,h,.24))}};
 const muda=(a,b)=>{C('tijolo',a-.35,0,b-.35,.7,.5,.7);liso('folhas',a-.45,.5,b-.45,.9,.8,.9)};
 const bandeira=(a,y,b,h=4)=>{liso('bandeira',a-.7,y,b,1.4,h,.1);liso('amarela',a-.3,y+h*.45,b+.06,.6,.9,.05)};

 /* posições livres para o bloco ? */
 const S1=[32,0,51],S2=[19,0,34],S3=[45,0,34],S4=[19,0,50],S5=[45,0,50],S6=[32,0,31.5],FORA=[32,0,62],
  H1=[32,0,18],H2=[32,0,23],H3=[32,0,14.5],ME=[25.5,5,15],MD=[38.5,5,15];
 const patio=k=>[S1,S2,S6,S3,S4,S5][k%6];

 /* ===== 1. fosso, muralha, torres e portaria ===== */
 etapa('Fosso com água',FORA,()=>{for(const[a,b,w,d]of[[1,1,62,3],[1,56,62,3],[1,4,3,52],[60,4,3,52]]){F('mar',a,.02,b,w,.1,d,false,3);}
  for(const[a,b,w,d]of[[.6,.6,62.8,.4],[.6,59,28,.4],[35.4,59,28,.4],[.6,1,.4,58],[63,1,.4,58]])F('pedra',a,0,b,w,.3,d,false,3)});
 etapa('Ponte levadiça',FORA,()=>{for(let b=55;b<60;b++)F('madeira',29,0,b,6,.16,.92,false,2);for(const a of[29,34.75]){liso('metal',a,0,59.6,.25,1.4,.25);for(let k=0;k<8;k++)liso('metal',a,1.3+k*.48,59.6-k*.55,.14,.5,.14)}});
 etapa('Calçamento do pátio',FORA,()=>{for(let a=8;a<56;a+=2)for(let b=29;b<53;b+=2)C((a>=30&&a<34)||(b>=29&&b<33)?'calcada':'grama',a,0,b,2,.08,2,false);F('calcada',29,0,53,6,.09,3,false)});
 const muro=(a,b,w,d)=>F('muralha',a,0,b,w,6,d,true,2);
 etapa('Muralha da frente',patio(1),()=>{muro(11,53,13,2);muro(40,53,13,2)});
 etapa('Muralha do fundo',patio(2),()=>muro(11,5,42,2));
 etapa('Muralha do lado esquerdo',patio(3),()=>muro(6,10,2,40));
 etapa('Muralha do lado direito',patio(4),()=>muro(56,10,2,40));
 const TORRES=[[7,6,'do fundo, à esquerda'],[57,6,'do fundo, à direita'],[7,54,'da frente, à esquerda'],[57,54,'da frente, à direita']];
 TORRES.forEach(([cx,cz,n],k)=>etapa(`Torre ${n}`,patio(k),()=>{const ix=cx<32?1:-1,iz=cz<32?1:-1;
  anel(cx,cz,4,0,13,(y,i,j)=>y===12&&(i+j)%2?'pedra':'muralha',(dx,dz,y)=>{const d=Math.hypot(dx,dz);
   if(y<3&&(dx*ix+dz*iz)/(d*1.414)>.86)return true;                      /* porta para o pátio */
   if(y>=6&&y<9&&((dx*ix>0&&Math.abs(dz)<1.2)||(dz*iz>0&&Math.abs(dx)<1.2)))return true; /* passagem do passeio */
   return (y===3||y===10)&&(Math.abs(dx)<.9||Math.abs(dz)<.9)});          /* janelas */
  for(let i=cx-3;i<cx+3;i++)for(let j=cz-3;j<cz+3;j++)if(Math.hypot(i+.5-cx,j+.5-cz)<=3.1)C('madeira',i,5.6,j,1,.4,1)}));
 TORRES.forEach(([cx,cz,n],k)=>etapa(`Telhado da torre ${n}`,patio(k+2),()=>cone(cx,cz,4.9,13)));
 etapa('Portaria: as duas torres da entrada',patio(0),()=>{for(const a of[24,35]){for(let y=0;y<11;y++)for(let i=a;i<a+5;i++)for(let b=51;b<57;b++){if(i>a&&i<a+4&&b>51&&b<56)continue;
     if(y>=6&&y<9&&b>=53&&b<55)continue;if((y===3||y===9)&&i===a+2&&(b===51||b===56))continue;C(y===10?'pedra':'muralha',i,y,b,1,1,1)}
   F('madeira',a+1,5.6,52,3,.4,4)}});
 etapa('Arco e grade levadiça',patio(0),()=>{F('muralha',29,5,53,6,1,2);F('pedra',29,5,55,6,1,.3);for(let a=29.2;a<35;a+=.9)liso('metal',a,3.9,54.6,.14,1.1,.14);for(const y of[4.2,4.8])liso('metal',29,y,54.6,6,.1,.1);for(const a of[28.6,35.4]){tocha(a,2.2,57.2)}PT(30.5,53.2,3,4,0);PT(33.5,53.2,3,4,Math.PI)});
 etapa('Ameias das muralhas e das torres',patio(1),()=>{for(let i=11;i<53;i+=2){C('muralha',i,6,5,1,1,.6);if(i<23||i>40)C('muralha',i,6,54.4,1,1,.6)}for(let j=10;j<50;j+=2){C('muralha',6,6,j,.6,1,1);C('muralha',57.4,6,j,.6,1,1)}
   for(const a of[24,35])for(let i=a;i<a+5;i+=2){C('pedra',i,11,51,1,.8,1);C('pedra',i,11,56,1,.8,1)}});
 const subirMuro=(a)=>{escada(a,29.2,0,2,12,.6);F('muralha',a,5.6,20,2,.4,2)};
 etapa('Escada da muralha (esquerda)',S2,()=>subirMuro(8));
 etapa('Escada da muralha (direita)',S3,()=>subirMuro(54));
 etapa('Sentinelas e estandartes',patio(0),()=>{for(const[a,b]of[[9,15],[55,15],[16,54],[48,54]])G('guarda',a,6,b,1.85);for(const a of[26.5,37.5])bandeira(a,5,57.02,4.5);for(const a of[27.5,36.5])G('guarda',a,0,58,1.85)});

 /* ===== 2. o jardim com lago, estábulo e oficinas ===== */
 const lago=(i,j)=>((i+.5-32)/9)**2+((j+.5-42)/6)**2<=1;
 etapa('Lago do jardim',S6,()=>{for(let i=22;i<42;i++)for(let j=35;j<49;j++){if(!lago(i,j)||(i>=30&&i<34&&(j<38||j>=46)))continue;
    if(i>=30&&i<34){liso('mar',i,.08,j,1,.3,1);continue}
    if(!lago(i-1,j)||!lago(i+1,j)||!lago(i,j-1)||!lago(i,j+1))C('pedra',i,0,j,1,.9,1);else liso('mar',i,.08,j,1,.3,1)}});
 etapa('Ponte sobre o lago',S6,()=>{for(const[b,d,h]of[[35,1,.45],[36,12,.9],[48,1,.45]])for(let k=0;k<d;k++)C('madeira',30.5,h-.2,b+k,3,.2,1);for(let k=36;k<48;k++)for(const a of[30.3,33.5]){C('madeira',a,.9,k,.2,.9,.2);liso('madeira',a,1.7,k,.2,.12,1)}});
 etapa('Cisnes no lago',S6,()=>{G('cisne',26,.2,40,1.15);G('cisne_asas',27.6,.2,43,1.3);G('cisne',37,.2,44.5,1.1);G('cisne_asas',38,.2,40,1.25);G('cisne',35.6,.2,38.6,.9);
   for(const[a,b]of[[25,43],[28,38],[36,41],[39,43.5],[27,45.5]]){liso('folhas',a,.4,b,.9,.04,.9);liso('rosa',a+.35,.44,b+.35,.22,.2,.22)}});
 etapa('Canteiros de flores',S2,()=>{for(const[a,b]of[[17,37],[17,45],[44,37],[44,45]]){C('pedra',a,0,b,3,.4,3);for(let k=0;k<9;k++)liso(['rosa','amarela','branca','bandeira','folhas'][(k+a)%5],a+.3+(k%3)*.9,.4,b+.3+(k/3|0)*.9,.6,.45,.6)}});
 etapa('Roseiras',S3,()=>{for(const[a,b]of[[21,35],[21,49],[43,35],[43,49],[16,42],[48,37]])G('roseira',a,0,b,1.5)});
 etapa('Ciprestes',S4,()=>{for(const[a,b]of[[9.5,31],[9.5,50],[54.5,31],[15,30.5],[49,30.5],[23,51.5],[41,51.5]])G('cipreste',a,0,b,4.6)});
 etapa('Horta do castelo',S2,()=>{for(let b=12;b<19;b+=1.6){F('ocre',9,0,b,4,.15,.9,false);for(let a=9.2;a<12.6;a+=.9)liso(['folhas','folhas','amarela','bandeira'][Math.round(a+b)%4],a,.15,b+.15,.5,.45,.55)}G('p_cesta',12.6,0,15,1.75)});
 etapa('Pomar de cajueiros',S3,()=>{for(const[a,b]of[[52,13],[52,19],[47.5,31]]){C('tronco',a-.25,0,b-.25,.5,1.8,.5);liso('folhas',a-1.2,1.8,b-1.2,2.4,1,2.4);liso('folhas',a-.7,2.8,b-.7,1.4,.7,1.4);for(const[p,q]of[[-1.25,0],[.9,.5],[0,1.2],[.3,-1.25]])liso('amarela',a+p,1.9,b+q,.3,.35,.3)}});
 etapa('Chafariz do jardim',S5,()=>{for(const[a,b,w,d]of[[17,40,4,.5],[17,43.5,4,.5],[17,40.5,.5,3],[20.5,40.5,.5,3]])C('pedra',a,0,b,w,.55,d);liso('mar',17.5,.1,40.5,3,.3,3);G('chafariz',19,.1,42,3.2)});
 etapa('Leões de pedra',S1,()=>{for(const a of[28.5,35.5]){G('leao',a,0,50.5,2.2);G('leao',a,0,30.5,2.2)}});
 etapa('Poço dos desejos',S3,()=>{for(const[a,b,w,d]of[[44,40.5,3,.6],[44,42.9,3,.6],[44,41.1,.6,1.8],[46.4,41.1,.6,1.8]])C('tijolo',a,0,b,w,1,d);liso('mar',44.6,.5,41.1,1.8,.1,1.8);for(const a of[44,46.7])C('madeira',a,1,41.8,.3,1.8,.3);aguas(43.6,47.4,40.6,43.4,2.8,'telha')});
 etapa('Bancos e lampiões',S4,()=>{banco(0,21,38,'l');banco(0,42.4,38,'o');banco(0,21,44,'l');banco(0,42.4,44,'o');for(const[a,b]of[[29,33],[35,33],[29,52],[35,52],[13,48],[50,48]]){C('metal',a-.1,0,b-.1,.2,2.8,.2);liso('luz',a-.25,2.8,b-.25,.5,.45,.5)}});
 etapa('Estábulo',S2,()=>{for(let b=32;b<=46;b+=3.5){C('madeira',8,0,b,3,1.1,.25);C('madeira',13.3,0,b,.3,2.8,.3)}F('telha',8,2.8,31.6,6,.3,15.4)});
 etapa('Cavalos e feno',S2,()=>{for(const b of[33.8,37.3,40.8,44.3])G('cavalo',10.2,0,b,2.1);for(const b of[33,40])C('amarela',8.2,0,b,1,.7,1.2);barril(0,13,47.5)});
 etapa('Oficina do ferreiro',S3,()=>{for(const[a,b]of[[50,32],[55.6,32],[50,40],[55.6,40]])C('madeira',a,0,b,.3,2.8,.3);F('telha',49.6,2.8,31.6,6.7,.3,9);C('tijolo',53.5,0,32.4,2,1.2,1.4);liso('luz',53.8,1.2,32.7,1.3,.3,.8);C('metal',52,0,36,.9,.8,.5);G('caldeirao',51,0,33.5,1.4);G('armas',55,0,37,2);G('mestre',52.5,0,38,1.75)});
 etapa('Pátio de treino e canhão',S5,()=>{for(const b of[43,46,49]){C('madeira',54.6,0,b,.25,1.6,.25);liso('branca',54.3,1.1,b-.4,.15,1.1,1.1);liso('bandeira',54.2,1.45,b-.05,.12,.4,.4)}C('madeira',50,0,44,2.2,.5,1);C('asfalto',49.6,.5,44.2,2.8,.6,.6);for(const b of[43.6,45.1])C('madeira',50.3,0,b,.9,.9,.3);G('guarda',52,0,47,1.85);G('armas',49.5,0,49,1.8)});
 etapa('Carruagem real',S1,()=>{G('carruagem',24,0,50,2.8);G('motorista',21.5,0,50.5,1.75)});

 /* ===== 3. o palácio: salão do trono (dois andares de altura) ===== */
 etapa('Piso de mármore do salão',S6,()=>{for(let a=24;a<40;a+=2)for(let b=8;b<28;b+=2)C('marmore',a,0,b,2,.1,2,false);F('calcada',28,0,29,8,.11,2,false)});
 const janelas=(i,y)=>(y===2||y===3||y===7||y===8)&&i%4<2;
 etapa('Fachada do palácio com o portal',S6,()=>{parede('x',28,23,41,0,10,'muralha',[[29,35,0,4],[25,27,1,4],[37,39,1,4],[25,27,6,9],[31,33,6,9],[37,39,6,9]]);
  for(const a of[28,35])F('pedra',a,0,29,1,4.4,1);F('pedra',28,4.4,29,8,.6,1);aguas(28,36,28.4,30,5,'ardosia');PT(30.5,28.5,3,4,0);PT(33.5,28.5,3,4,Math.PI)});
 etapa('Paredes do salão',H2,()=>{parede('x',7,23,41,0,10,'muralha');
  parede('z',23,7,28,0,10,'muralha',[[11,14,0,4],[25,28,0,4],[11,14,5,8]]);
  parede('z',40,7,28,0,10,'muralha',[[10,13,0,4],[25,28,0,4],[10,13,5,8],[16,19,5,8]])});
 etapa('Colunas do salão',H1,()=>{for(const a of[28.3,35.7])for(const b of[15,21])coluna(a,b,10)});
 etapa('Os dois tronos',H1,()=>{F('pedra',28,0,8,8,.4,4.5);F('marmore',29,.4,8,6,.3,3.2);for(const a of[30.6,33.4]){G('trono',a,.7,9.4,2.3);sent(a,.7,9.9,Math.PI)}});
 etapa('O rei e a rainha',H1,()=>{G('rei',29.6,.7,10.6,1.85);G('rainha',34.4,.7,10.6,1.8)});
 etapa('Tapete vermelho e a guarda de honra',H1,()=>{tapete(0,30.5,12.6,3,15.2);for(const b of[14,18,22,26]){G('guarda',29.4,0,b,1.85);G('guarda',34.6,0,b,1.85)}});
 etapa('Tapeçarias',H2,()=>{T('tap_leao',24.04,7,16,3,3.6,'l');T('tap_falesia',39.96,7,14.5,2.6,3,'o');T('tap_falesia',24.04,2.4,16.5,3,3,'l');T('tap_leao',39.96,2.4,17,3,3,'o');T('tap_leao',32,4.7,8.04,2.4,3,'s')});
 etapa('Retratos do rei e da rainha',H1,()=>{T('retrato_rei',28.6,4.6,8.05,2.4,2.8,'s');T('retrato_rainha',35.4,4.6,8.05,2.4,2.8,'s')});
 etapa('Lustres do salão',H2,()=>{for(const b of[13,19,25])lustre(32,7.6,b,1.4)});
 etapa('Armaduras e leões do salão',H2,()=>{for(const a of[27.4,36.6]){G('armadura',a,0,12.5,2.4);G('armadura',a,0,26.8,2.4)}G('leao',29,.4,12,1.6);G('leao',35,.4,12,1.6)});

 /* ===== ala esquerda: banquete e cozinha ===== */
 etapa('Ala esquerda: paredes',H2,()=>{parede('z',14,7,29,0,5,'muralha',[[10,12,1,4],[14,16,1,4],[20,22,1,4],[24,26,1,4]]);parede('x',28,15,23,0,5,'muralha',[[16,18,1,4],[20,22,1,4]]);parede('x',7,15,23,0,5);parede('x',17,15,23,0,5,'muralha',[[18,21,0,4]]);F('marmore',15,0,8,8,.1,9,false);F('madeira',15,0,18,8,.1,10,false)});
 const BQ=[21.5,0,26.5],CZ=[21.5,0,12.5];
 etapa('Salão de banquetes: a grande mesa',BQ,()=>{mesa(0,17,19.5,2.4,6.5);banco(0,16,19.8,'l',8);banco(0,20,19.8,'o',8)});
 etapa('Banquete servido',BQ,()=>{for(let b=20;b<25.6;b+=1.1){liso('branca',17.3,.95,b,.6,.05,.6);liso('branca',18.6,.95,b,.6,.05,.6);liso(['ocre','rosa','amarela','grama','bandeira'][Math.round(b)%5],18,.95,b+.2,.4,.3,.4)}for(const b of[20.6,23,25]){liso('metal',18.2,.95,b,.12,.6,.12);liso('luz',18.14,1.55,b-.06,.24,.3,.24)}G('p_garcom',21.8,0,21,1.8);G('p_cliente',15.8,0,27,1.75);lustre(19,3,23,1);T('tap_falesia',15.04,2.6,18.2,1.8,2.2,'l');T('tap_leao',15.04,2.6,23,1.8,2.2,'l')});
 etapa('Lareira e adega do banquete',BQ,()=>{C('tijolo',15,0,26.8,.8,2.4,1.2);C('tijolo',18,0,26.8,.8,2.4,1.2);C('pedra',14.9,2.4,26.6,4,.4,1.4);liso('asfalto',15.8,0,27.6,2.2,1.6,.2);liso('luz',16.3,.2,27.4,1.2,.6,.3);for(const a of[15.6,16.8])barril(0,a,18.6);G('p_balao',22,0,19,1.6)});
 etapa('Cozinha real: fogão e caldeirão',CZ,()=>{C('tijolo',15,0,8,3.4,1.2,1.4);liso('luz',15.6,.4,9.4,1.6,.5,.08);F('tijolo',15.6,1.2,8,1.6,3.6,.9);G('caldeirao',19.6,0,9.2,1.5);for(let k=0;k<7;k++){liso('metal',20.4+k*.34,2.7,8,.06,.3,.1);liso(k%2?'metal':'ocre',20.3+k*.34,2.2,8,.28,.5,.12)}G('cozinheira',17.4,0,10.6,1.75)});
 etapa('Cozinha real: barris e mantimentos',CZ,()=>{for(const[a,b]of[[15.6,15.4],[15.6,14.2],[16.8,15.4]])barril(0,a,b);mesa(0,16.5,11.6,3,1.6);for(let k=0;k<5;k++)liso(['ocre','amarela','bandeira','folhas','rosa'][k],16.7+k*.55,.95,12,.4,.35,.4);estante(0,19,16.3,3.6,'x');G('padeiro',21.6,0,15,1.75)});

 /* ===== ala direita: capela e tesouro ===== */
 etapa('Ala direita: paredes da capela e do tesouro',H2,()=>{parede('z',49,7,29,0,5,'muralha',[[18,20,1,4],[25,27,1,4],[10,12,1,4]]);parede('x',28,41,49,0,5,'muralha',[[42,44,1,4],[46,48,1,4]]);parede('x',7,41,49,0,5);parede('x',15,41,49,0,5);F('marmore',41,0,8,8,.1,7,false);F('calcada',41,0,16,8,.1,12,false)});
 const CP=[42,0,26.5],TS=[42,0,11.5];
 etapa('Capela: altar e vitral',CP,()=>{C('pedra',47,0,19,1.4,1.1,3);liso('branca',46.9,1.1,18.9,1.6,.08,3.2);for(const b of[19.3,21.4]){liso('metal',47.6,1.18,b,.12,.7,.12);liso('luz',47.54,1.88,b-.06,.24,.3,.24)}T('vitral_pomba',48.96,3,23,3,3.4,'o');tapete(0,42,22.6,5,2.2)});
 etapa('Capela: bancos e o padre',CP,()=>{for(const a of[42.2,43.8,45.4]){banco(0,a,16.8,'l',6)}G('p_padre',46,0,21,1.8);G('p_sentada',42.5,0,18.5,1.4);lustre(45,3,22,1);T('tap_leao',48.96,2.6,15.95+1.6,1.6,2.2,'o');T('tap_leao',43,2.6,27.96,2,2.4,'n')});
 etapa('Sala do tesouro',TS,()=>{G('bau',43.5,0,9.2,1.3);G('bau',46.5,0,9.2,1.3);G('bau',47.6,0,13.6,1.1);for(const[a,b]of[[45,8.4],[42.4,8.4],[48.2,11.5]]){C('madeira',a-.4,0,b-.3,.9,.6,.7);liso('amarela',a-.3,.6,b-.2,.7,.25,.5)}});
 etapa('Guarda do tesouro e joias',TS,()=>{G('guarda',43,0,13.4,1.85);for(const a of[43,45.6]){C('branca',a,0,13.6,.9,1,.9);liso('vidro',a+.1,1,13.7,.7,.6,.7);liso(a<44?'azul':'bandeira',a+.3,1.1,13.9,.3,.3,.3)}tocha(45,2,8.15)});

 /* ===== escadas, mezaninos e o andar de cima ===== */
 const corrimao=(a,b0,b1)=>{for(let b=b0;b<b1;b+=1){C('madeira',a,5,b,.2,1,.2);liso('madeira',a,5.9,b,.2,.12,1)}};
 etapa('Escada da galeria (esquerda)',H2,()=>escada(24,24,0,2.4));
 etapa('Galeria da esquerda',[25.2,0,24.8],()=>{laje(5,'madeira',24,27,8,19);corrimao(26.8,8,19)});
 etapa('Escada da galeria (direita)',H2,()=>escada(37.6,24,0,2.4));
 etapa('Galeria da direita',[38.8,0,24.8],()=>{laje(5,'madeira',37,40,8,19);corrimao(37,8,19);for(const a of[24.1,39.7])for(const b of[9.5,17.5])tocha(a+.1,6.4,b)});
 etapa('Ala esquerda: piso de cima',ME,()=>laje(5,'madeira',15,23,8,28));
 etapa('Ala esquerda: paredes de cima',ME,()=>{parede('z',14,7,29,5,10,'muralha',[[10,12,6,9],[14,16,6,9],[20,22,6,9],[24,26,6,9]]);parede('x',28,15,23,5,10,'muralha',[[16,18,6,9],[20,22,6,9]]);parede('x',7,15,23,5,10);parede('x',17,15,23,5,10,'muralha',[[17,21,5,8.5]])});
 const BI=[21.5,5,12.5],MU=[19,5,19.5];
 etapa('Biblioteca: estantes',BI,()=>{estante(5,15,8,7.5,'x');estante(5,15,9,6,'z');estante(5,21.2,16.4,1.7,'x')});
 etapa('Biblioteca: globo e mesa do sábio',BI,()=>{mesa(5,17,11,2.4,3);G('globo',20.6,5,9.8,1.7);G('sabio',16.2,5,12.4,1.75);banco(5,19.8,11.2,'o',3);liso('branca',17.6,5.95,11.8,.8,.08,.6);liso('luz',18.4,5.95,13,.2,.4,.2)});
 etapa('Sala de música: o piano',MU,()=>{tapete(5,15.4,20,7,6,'azul');G('piano',17.2,5,23,2);G('p_prof',19.4,5,23.4,1.7);lustre(19,8,22,1)});
 etapa('Sala de música: harpa e plateia',MU,()=>{G('harpa',16,5,26.6,2.3);G('p_sentada',17.8,5,26.6,1.45);banco(5,20.6,20,'o',4);G('p_cliente',21,5,25.8,1.72)});
 etapa('Ala direita: piso de cima',MD,()=>laje(5,'madeira',41,49,16,28));
 etapa('Ala direita: paredes de cima',MD,()=>{parede('z',49,7,29,5,10,'muralha',[[10,12,6,9],[18,20,6,9],[25,27,6,9]]);parede('x',28,41,49,5,10,'muralha',[[42,44,6,9],[46,48,6,9]]);parede('x',22,41,49,5,10,'muralha',[[43,46,5,8.5]])});
 const AR=[42.5,5,17.5],QT=[44.5,5,24];
 etapa('Sala de armas',AR,()=>{G('armas',45,5,16.8,2.3);G('armas',47.4,5,16.8,2.3);G('armas',48,5,20.5,2.1);tapete(5,42,18,5,3);T('tap_leao',47.5,7.6,21.96,2,2.4,'n');T('tap_falesia',41.5,7.6,21.96,1.6,2,'n')});
 etapa('Armaduras dos cavaleiros',AR,()=>{for(const a of[42.6,44.4,46.2])G('armadura',a,5,21.2,2.3);G('guarda',48,5,18.4,1.85)});
 etapa('Aposento real',QT,()=>{C('madeira',45.4,5,24.6,3.4,.5,2.6);C('branca',45.6,5.5,24.8,3,.3,2.2);liso('bandeira',45.5,5.8,24.8,2,.08,2.2);C('madeira',48.6,5.5,24.6,.3,1.6,2.6);for(const b of[25,26.2])liso('branca',47.8,5.8,b,.7,.2,.8);for(const b of[24.6,27]){liso('metal',45.4,5.5,b,.18,2.4,.18);liso('metal',48.6,5.5,b,.18,2.4,.18)}liso('bandeira',45.4,7.9,24.6,3.4,.14,2.6)});
 etapa('Penteadeira e baú da rainha',QT,()=>{G('bau',42,5,27,1);mesa(5,41.6,23.4,2,.9);liso('vidro',42,5.95,23.5,1.2,1.2,.1);tapete(5,42.4,24.6,2.8,2.6,'azul');T('retrato_rei',43,7.4,27.96,1.8,2.1,'n')});
 etapa('Teto do salão',ME,()=>{for(let a=24;a<40;a+=2)for(let b=8;b<28;b+=2)C('madeira',a,9.6,b,2,.4,2)});
 etapa('Grande telhado do salão',MD,()=>{aguas(23,41,7,29,10);for(const b of[7,28.6]){liso('metal',31.9,17.4,b,.2,2,.2);liso('bandeira',32.1,18.4,b,1.6,.9,.1)}});
 etapa('Telhado da ala esquerda',ME,()=>aguas(13.6,22.9,6.6,29.4,10));
 etapa('Telhado da ala direita',MD,()=>aguas(41.1,50.4,16,29.4,10));

 /* ===== a torre de menagem ===== */
 const DJ=[42.5,5,11.5],DJ2=[42.5,10,11.5],DJ3=[42.5,15,11.5];
 const lances=(n)=>[[47,49,9,14.4],[44.5,46.5,9,14.4],[47,49,9,14.4]][n];
 const torreao=(y0,y1,vaos={})=>{parede('z',40,7,16,y0,y1,'muralha',vaos.o||[]);parede('z',49,7,16,y0,y1,'muralha',vaos.l||[]);parede('x',7,41,49,y0,y1,'muralha',vaos.n||[]);parede('x',15,41,49,y0,y1,'muralha',vaos.s||[])};
 etapa('Torre de menagem: primeiro andar',MD,()=>{laje(5,'madeira',41,49,8,15,[lances(0)]);parede('z',49,7,16,5,10,'muralha',[[10,13,6,9]]);parede('x',7,41,49,5,10,'muralha',[[44,46,6,9]]);parede('x',15,41,49,5,10)});
 etapa('Escada de dentro da torre',TS,()=>escada(47,14,0,2));
 etapa('Sala dos mapas',DJ,()=>{mesa(5,42,8.4,2.2,1.8);liso('mar',42.2,5.96,8.5,1.8,.03,1.5);liso('areia',42.4,5.99,8.8,.6,.03,.9);liso('grama',43.2,5.99,8.6,.6,.03,.7);G('globo',41.8,5,14,1.6);T('cidade0',43,7.6,8.04,3,1.8,'s');G('p_recep',43.6,5,12,1.75)});
 etapa('Escada para o observatório',DJ,()=>escada(44.5,14,5,2));
 etapa('Torre: piso e paredes do segundo andar',DJ,()=>{laje(10,'madeira',41,49,8,15,[lances(1)]);parede('z',40,7,16,10,15,'muralha',[[10,12,11,14]]);parede('z',49,7,16,10,15,'muralha',[[10,13,11,14]]);parede('x',7,41,49,10,15,'muralha',[[43,46,11,14]]);parede('x',15,41,49,10,15,'muralha',[[43,46,11,14]])});
 etapa('Observatório: a grande luneta',DJ2,()=>{G('luneta',42.2,10,8.8,2.2);G('sabio',43.6,10,9,1.75)});
 etapa('Observatório: globo e mapa do céu',DJ2,()=>{G('globo',42,10,13.8,1.6);mesa(10,41.2,13.6,1.6,1);liso('cabos',41.4,10.95,13.7,1.2,.03,.8);liso('luz',41.8,11,13.9,.15,.04,.15);T('tap_falesia',41.05,12.4,13.4,1.8,2,'l')});
 etapa('Escada para o mirante',DJ2,()=>escada(47,14,10,2));
 etapa('Piso do mirante',DJ2,()=>laje(15,'marmore',41,49,8,15,[lances(2)]));
 etapa('Guarda-corpo e colunas do mirante',DJ3,()=>{torreao(15,16);for(const a of[40,44.5,49])for(const b of[7,15]){C('branca',a,16,b,1,3,1)}for(const a of[40,49])C('branca',a,16,11,1,3,1);G('p_balao',42.6,15,9,1.6)});
 etapa('Telhado da torre de menagem',DJ3,()=>{F('madeira',40,19,7,10,.4,9);cone(45,11.5,6.2,19.4)});

 /* ===== enfeites finais e as salas das torres redondas ===== */
 etapa('Estandartes do palácio',S6,()=>{for(const a of[24.5,27.5,36.5,39.5])bandeira(a,4.6,29.02,4.2);for(const a of[18.5,45.5])bandeira(a,5.4,29.02,4)});
 etapa('Tochas e vasos do pátio',S1,()=>{for(const a of[27,37])tocha(a,1.4,29.2);for(const a of[14.5,21,43,49.5])muda(a,29.6);for(const b of[34,44])for(const a of[8.2,55.8])tocha(a,3,b)});
 etapa('Trepadeiras floridas nas muralhas',S4,()=>{for(const b of[13,23,33,43])for(let k=0;k<9;k++){liso(k%4===3?'rosa':'folhas',7.96,.3+k*.55,b+(k%3)*.45,.1,.6,.7);liso(k%4===1?'rosa':'folhas',55.94,.3+k*.55,b+(k%3)*.45,.1,.6,.7)}for(const a of[14,19,44,49])for(let k=0;k<8;k++)liso(k%3===2?'bandeira':'folhas',a+(k%3)*.45,.3+k*.6,52.92,.7,.65,.1)});
 etapa('Bandeiras no alto das muralhas',S5,()=>{for(const[a,b]of[[6.3,20],[6.3,40],[57.7,20],[57.7,40],[18,54.7],[46,54.7],[20,5.3],[44,5.3]]){liso('metal',a-.08,7,b,.16,3,.16);liso('bandeira',a+.08,8.9,b+.02,1.5,.9,.1)}});
 etapa('Sala da guarda (torre da frente)',[9,0,52],()=>{mesa(0,6,54,1.6,1.2);banco(0,5.2,54,'l',1);G('guarda',5.6,0,55.6,1.8);G('armas',7.6,0,56.2,2)});
 etapa('Adega (torre da frente)',[55,0,52],()=>{for(const[a,b]of[[57,55.6],[58.3,55],[58.6,53.6],[55.8,56]])barril(0,a,b);estante(0,58.6,51.6,1.6,'z')});
 etapa('Oficina da costureira (torre do fundo)',[9,0,8],()=>{for(let k=0;k<5;k++){liso(['bandeira','azul','amarela','rosa','folhas'][k],5+k*.45,0,4.2,.35,1.5,.35)}mesa(0,6.4,3.6,1.6,1);G('p_atend',5,0,7.4,1.72)});
 etapa('Forno de pão (torre do fundo)',[55,0,8],()=>{C('tijolo',57.6,0,3.6,1.8,1.4,1.6);liso('luz',58,.4,5.2,1,.5,.1);mesa(0,56,4,1,1.4);G('padeiro',57,0,7,1.75)});
 etapa('O povo visita o castelo',S4,()=>{for(const[img,a,b]of[['p_cliente',24,34],['p_balao',40,34],['p_cesta',27,51],['p_recep',37,50.5],['p_enf',38.2,50.8],['catador',47,47],['carteira',17,48],['professora',16,35],['medica',47,33.5]])G(img,a,0,b,1.72)});
 INT.q=null;
}
CATALOGO.push(['palacio','Grande Castelo',3,3,palacio]);
