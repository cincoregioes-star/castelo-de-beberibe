/* O Grande Castelo da reconstrução livre: 100 etapas, uma por resposta certa.
   Medidas locais em metros: 52 de frente (x) por 44 de fundo (z); a frente é o lado z=44. */
const ANDARES=['térreo','1º andar','2º andar','3º andar','terraço','mirante'];
let PAL=null;
function palacio(L,x,z,W,D){
 const ox=x+(W-52)/2,oz=z+8;
 const P=PAL={nomes:[],spots:[],andar:[],seats:[],quadros:[]};
 const nivel=a=>a*5; /* altura do piso de cada andar */
 /* uma etapa: tudo o que for criado dentro de fn pertence a ela; onde = [x, andar, z] do bloco ? */
 const etapa=(nome,onde,fn)=>{const de=L.length,e=P.nomes.length+1;P.nomes.push(nome);P.spots.push([ox+onde[0],nivel(onde[1]),oz+onde[2]]);P.andar.push(onde[1]);fn(e);for(let k=de;k<L.length;k++)L[k].e=e};
 const C=(t,a,y,b,w,h,d,solid=true)=>caixa(L,t,ox+a,y,oz+b,w,h,d,{solid});
 const liso=(t,a,y,b,w,h,d)=>C(t,a,y,b,w,h,d,false);

 /* ---------- paredes ---------- */
 /* parede de 1 m em blocos, ao longo de x (eixo 'x') ou de z; vao(i,k) diz onde não há bloco */
 const parede=(eixo,fixo,de,ate,y0,alt,t,vao)=>{for(let i=de;i<ate;i++)for(let k=0;k<alt;k++){if(vao&&vao(i,k))continue;const cor=typeof t==='function'?t(i,k):t;eixo==='x'?C(cor,i,y0+k,fixo,1,1,1):C(cor,fixo,y0+k,i,1,1,1)}};
 const janelaEm=(i,de,ate)=>i>de+1&&i<ate-2&&(i-de)%5>=2&&(i-de)%5<=3;
 const externa=(a,lado)=>{const y=nivel(a),eixo=lado==='s'||lado==='n'?'x':'z',fixo={s:43,n:0,o:0,l:51}[lado],de=eixo==='x'?0:1,ate=eixo==='x'?52:43;
  const porta=(i,k)=>a===0&&lado==='s'&&i>=23&&i<29&&k<4;
  parede(eixo,fixo,de,ate,y,5,(i,k)=>k===4?'ocre':(i===de||i===ate-1?'ocre':'pedra'),(i,k)=>porta(i,k)||(janelaEm(i,de,ate)&&(k===1||k===2)));
  /* peitoril de madeira em cada janela */
  const fora={s:.95,n:-.15,o:-.15,l:.95}[lado];for(let i=de;i<ate;i++)if(janelaEm(i,de,ate)&&!porta(i,1)){eixo==='x'?liso('madeira',i,y+.95,fixo+fora,1,.12,.2):liso('madeira',fixo+fora,y+.95,i,.2,.12,1)}
  if(a===0&&lado==='s'){C('porta',22,0,44,1,4,.25);C('porta',29,0,44,1,4,.25);for(const i of[21,30.4]){C('metal',i,0,44.3,.3,3,.3);C('luz',i-.15,3,44.15,.6,.6,.6)}}
  if(a>0&&lado==='s')for(let i=9.3;i<50;i+=10)liso('bandeira',i,y+1.2,44,1.4,3,.1)};
 const CORES=['branca','rosa','azul','amarela'];
 /* paredes do salão, com porta para as salas da frente e do fundo */
 const divisoria=(a,X)=>parede('z',X,1,43,nivel(a),5,(i,k)=>k===4?'ocre':CORES[a],(i,k)=>k<3&&((i>=37&&i<40)||(i>=3&&i<6)));
 const meio=a=>{for(const[de,ate,vao]of[[1,17,8],[35,51,41]])parede('x',21,de,ate,nivel(a),5,(i,k)=>k===4?'ocre':CORES[a],(i,k)=>k<3&&i>=vao&&i<vao+3)};

 /* ---------- pisos (com os vãos das escadas) e escadas ---------- */
 const laje=(y,t,x0,x1,z0,z1,vaos=[])=>{const cortes=(ini,fim,l)=>[...new Set([ini,fim,...l.filter(v=>v>ini&&v<fim)])].sort((p,q)=>p-q);
  const X=cortes(x0,x1,vaos.flatMap(v=>[v[0],v[1]])),Z=cortes(z0,z1,vaos.flatMap(v=>[v[2],v[3]]));
  for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){const mx=(X[i]+X[i+1])/2,mz=(Z[j]+Z[j+1])/2;if(vaos.some(v=>mx>v[0]&&mx<v[1]&&mz>v[2]&&mz<v[3]))continue;
   for(let a=X[i];a<X[i+1]-.01;a+=2)for(let b=Z[j];b<Z[j+1]-.01;b+=2)C(t,a,y,b,Math.min(2,X[i+1]-a),.4,Math.min(2,Z[j+1]-b))}};
 /* escada de 10 degraus: sobe para o norte a partir de z0 */
 const escada=(x0,z0,base)=>{for(let k=0;k<10;k++){const b=z0-(k+1)*.6;C(k%2?'calcada':'pedra',x0,base,b,2.5,(k+1)*.5,.6);liso('bandeira',x0+.7,base+(k+1)*.5,b,1.1,.03,.6)}};
 const guarda=(x0,z0,y,lado)=>{const gx=lado>0?x0+2.5:x0-.2;C('madeira',gx,y,z0-6,.2,1,6);C('madeira',x0,y,z0,2.5,1,.2)};
 /* [x, z0] das escadas do térreo ao terraço */
 const ESCADAS=[[18,34],[31.5,34],[18,16],[31.5,16]],vao=([a,b])=>[a,a+2.5,b-6,b];

 /* ---------- móveis ---------- */
 /* dir = para onde olha quem usa o móvel: 's' (frente, +z), 'n', 'l' (+x), 'o' */
 const YAW={s:Math.PI,n:0,l:-Math.PI/2,o:Math.PI/2};
 const peca=(cx,cz,dir,t,u,y,v,w,h,d,solid=true)=>{/* u = lado, v = para a frente, medidos do centro */
  let a,b,wx=w,dz=d;if(dir==='s'){a=cx+u;b=cz+v}else if(dir==='n'){a=cx-u-w;b=cz-v-d}else if(dir==='l'){a=cx+v;b=cz-u-w;wx=d;dz=w}else{a=cx-v-d;b=cz+u;wx=d;dz=w}return C(t,a,y,b,wx,h,dz,solid)};
 const assento=(e,cx,cz,dir,y)=>P.seats.push({x:ox+cx,y,z:oz+cz,yaw:YAW[dir],e});
 const sofa=(e,a,cx,cz,dir,cor='bandeira',lug=3)=>{const y=nivel(a),w=lug*1.1;
  peca(cx,cz,dir,'madeira',-w/2,y,-.55,w,.15,1.1);peca(cx,cz,dir,cor,-w/2,y+.15,-.55,w,.35,1.1);peca(cx,cz,dir,cor,-w/2,y+.5,-.75,w,.8,.3);
  for(const u of[-w/2-.3,w/2])peca(cx,cz,dir,cor,u,y,-.75,.3,.85,1.3);
  for(let k=0;k<lug;k++){const u=-w/2+k*1.1+.55,[du,dv]=dir==='s'?[u,0]:dir==='n'?[-u,0]:dir==='l'?[0,-u]:[0,u];assento(e,cx+du,cz+dv,dir,y)}};
 const cadeira=(e,a,cx,cz,dir,cor='bandeira')=>{const y=nivel(a);peca(cx,cz,dir,'madeira',-.3,y,-.3,.6,.45,.6);peca(cx,cz,dir,cor,-.3,y+.45,-.3,.6,.08,.6,false);peca(cx,cz,dir,'madeira',-.3,y+.45,-.4,.6,.85,.1,false);assento(e,cx,cz,dir,y)};
 const mesa=(a,x0,z0,w,d,t='madeira')=>{const y=nivel(a);C(t,x0,y+.8,z0,w,.15,d);for(const p of[x0+.1,x0+w-.3])for(const q of[z0+.1,z0+d-.3])liso('madeira',p,y,q,.2,.8,.2)};
 const tapete=(a,x0,z0,w,d,cor='bandeira',borda='amarela')=>{const y=nivel(a)+(a?0:.1);liso(borda,x0,y,z0,w,.03,d);liso(cor,x0+.3,y+.02,z0+.3,w-.6,.03,d-.6)};
 const planta=(a,cx,cz)=>{const y=nivel(a);C('ocre',cx-.35,y,cz-.35,.7,.6,.7);liso('folhas',cx-.5,y+.6,cz-.5,1,.9,1);liso('rosa',cx-.15,y+1.5,cz-.15,.3,.3,.3)};
 const lustre=(a,cx,cz)=>{const y=nivel(a);liso('metal',cx-.05,y+3.9,cz-.05,.1,.7,.1);liso('metal',cx-.8,y+3.85,cz-.06,1.6,.08,.12);liso('metal',cx-.06,y+3.85,cz-.8,.12,.08,1.6);for(const[p,q]of[[-.8,0],[.8,0],[0,-.8],[0,.8],[0,0]])liso('luz',cx+p-.13,y+3.93,cz+q-.13,.26,.3,.26)};
 const estante=(a,x0,z0,len,eixo)=>{const y=nivel(a),X=eixo==='x';C('madeira',x0,y,z0,X?len:.5,3.2,X?.5:len);
  for(let n=0;n<3;n++)for(let k=.15;k<len-.3;k+=.3){const cor=['azul','bandeira','grama','amarela','rosa','ocre','branca'][(Math.round(k*3)+n*2)%7],h=.55+(Math.round(k*7)%3)*.08;
   X?liso(cor,x0+k,y+.25+n,z0+.48,.22,h,.1):liso(cor,x0+.48,y+.25+n,z0+k,.1,h,.22)}
  /* a frente das estantes viradas para o outro lado */
  if(!X&&x0>26)for(let n=0;n<3;n++)for(let k=.15;k<len-.3;k+=.3)liso(['azul','bandeira','grama','amarela'][(Math.round(k*3)+n)%4],x0-.08,y+.25+n,z0+k,.1,.6,.22)};
 const cama=(a,x0,z0,cor,w=3)=>{const y=nivel(a);C('madeira',x0,y,z0,w,.5,3.6);C('branca',x0+.15,y+.5,z0+.2,w-.3,.3,3.2);liso(cor,x0+.1,y+.8,z0+1.4,w-.2,.08,2);C('madeira',x0,y+.5,z0-.2,w,1.4,.25);for(let k=.35;k+1<w;k+=1.3)liso('branca',x0+k,y+.8,z0+.35,1,.2,.7);for(const p of[x0,x0+w-.2])liso('metal',p,y+.5,z0+3.45,.2,2.2,.2);liso(cor,x0,y+2.7,z0+3.3,w,.15,.4)};
 const lareira=(a,x0,z0,dir)=>{const y=nivel(a),X=dir==='s'||dir==='n';const Q=(t,u,h0,w,h,prof,av=0,s=true)=>X?C(t,x0+u,y+h0,dir==='s'?z0+av:z0+.8-prof-av,w,h,prof,s):C(t,dir==='l'?x0+av:x0+.8-prof-av,y+h0,z0+u,prof,h,w,s);
  Q('tijolo',0,0,.6,2.2,.8);Q('tijolo',2.4,0,.6,2.2,.8);Q('pedra',-.2,2.2,3.4,.35,1);Q('tijolo',.6,2.55,1.8,2,.6);Q('asfalto',.6,0,1.8,1.5,.2);Q('madeira',.9,.1,1.2,.2,.4,.2,false);Q('luz',1.1,.3,.8,.6,.25,.3,false);Q('bandeira',1.3,.9,.4,.4,.2,.3,false)};
 const quadro=(e,img,a,b,h,dir,w,al)=>P.quadros.push({e,img,x:ox+a,y:h,z:oz+b,ry:{s:0,n:Math.PI,l:Math.PI/2,o:-Math.PI/2}[dir],w,h:al});
 const coluna=(a,cx,cz)=>{const y=nivel(a);C('pedra',cx-.6,y,cz-.6,1.2,.4,1.2);C('branca',cx-.4,y+.4,cz-.4,.8,3.9,.8);C('ocre',cx-.6,y+4.3,cz-.6,1.2,.3,1.2)};
 const barril=(a,cx,cz)=>{const y=nivel(a);C('madeira',cx-.45,y,cz-.45,.9,1.2,.9);liso('metal',cx-.48,y+.25,cz-.48,.96,.08,.96);liso('metal',cx-.48,y+.85,cz-.48,.96,.08,.96)};
 const armadura=(a,cx,cz)=>{const y=nivel(a);C('pedra',cx-.5,y,cz-.4,1,.3,.8);C('metal',cx-.3,y+.3,cz-.15,.22,.8,.3);C('metal',cx+.08,y+.3,cz-.15,.22,.8,.3);C('metal',cx-.4,y+1.1,cz-.22,.8,.8,.44);liso('metal',cx-.25,y+1.9,cz-.22,.5,.45,.44);liso('bandeira',cx-.08,y+2.35,cz-.15,.16,.3,.3)};

 /* ---------- as salas ---------- */
 /* cada sala: nome, [x, z] do bloco ?, [móveis, enfeites] */
 const SALAS=[
 /* térreo */
 [['Salão do trono',[26,30],
   [e=>{C('pedra',20.5,0,1,11,.5,6);C('pedra',22,.5,1,8,.5,4);for(const a of[23.6,26.9]){C('ocre',a,1,1.8,1.5,.6,1.2);C('bandeira',a,1,1.3,1.5,3,.5);liso('amarela',a+.45,4,1.45,.6,.5,.3);for(const s of[-.2,1.5])liso('amarela',a+s,1.6,1.8,.2,.4,1.1);P.seats.push({x:ox+a+.75,y:1,z:oz+2.4,yaw:Math.PI,e})}
     for(const b of[12,24,36]){coluna(0,21.5,b);coluna(0,30.5,b)}},
    e=>{tapete(0,24.5,7,3,35);for(const b of[9,16,32,40]){armadura(0,19,b);armadura(0,33,b)}for(const a of[20,31])liso('bandeira',a,1,1.05,1,3.6,.1);quadro(e,'brasao.webp',26,1.1,3.2,'s',2.6,2.6)}]],
  ['Sala de estar',[9,32],
   [e=>{sofa(e,0,9,27,'s','azul',4);sofa(e,0,9,38,'n','azul',4);sofa(e,0,4,32,'l','azul',3);mesa(0,12.5,31,2,2);lareira(0,1,23,'l')},
    e=>{tapete(0,5.5,29,7,7,'azul','branca');planta(0,2,41.5);planta(0,15.5,23.5);planta(0,15.5,41.5);estante(0,10,22,5,'x');quadro(e,'cidade0.jpg',5,22.1,2.6,'s',4,2.4)}]],
  ['Sala de jantar',[9,19],
   [e=>{mesa(0,4,8,10,3);for(let a=4.8;a<13.5;a+=1.6){cadeira(e,0,a,7.2,'s');cadeira(e,0,a,11.8,'n')}cadeira(e,0,3,9.5,'l','azul');cadeira(e,0,15,9.5,'o','azul')},
    e=>{tapete(0,2.5,5.5,13,8);for(let a=4.6;a<13.5;a+=1.6)for(const b of[8.3,10.2]){liso('branca',a,.95,b,.55,.05,.55);liso(['ocre','rosa','amarela','grama'][Math.round(a)%4],a+.15,1,b+.15,.25,.2,.25)}for(const a of[6,9,12]){liso('metal',a,.95,9.4,.12,.5,.12);liso('luz',a-.04,1.45,9.36,.2,.25,.2)}barril(0,2,2);barril(0,3.2,2);planta(0,15.5,19.5);lareira(0,6,1,'s')}]],
  ['Sala de música',[43,32],
   [e=>{C('madeira',37,0,24,4,1.1,1.4);liso('branca',37.2,1.1,24.9,3.6,.08,.45);for(let k=0;k<12;k+=2)liso('asfalto',37.35+k*.28,1.18,24.9,.16,.04,.3);liso('madeira',37,1.1,24,4,.5,.8);cadeira(e,0,39,26.4,'n');sofa(e,0,46.5,27,'s','rosa',3);sofa(e,0,43,39.5,'n','rosa',4)},
    e=>{tapete(0,39,30,8,7,'rosa','ocre');for(const a of[48,49.5]){C('madeira',a,0,35,.9,1.4,.9);liso('amarela',a+.2,1.4,35.2,.5,.9,.5)}planta(0,36.5,41.5);planta(0,49.5,23.5);quadro(e,'portal.jpg',46,22.1,2.6,'s',4,2.4)}]],
  ['Cozinha',[43,11],
   [e=>{C('pedra',49.6,0,3,1.4,1,14);for(const b of[4,7]){liso('asfalto',49.7,1,b,1.1,.06,1.1);liso('metal',49.9,1.06,b+.2,.7,.5,.7)}C('tijolo',37,0,1,3,2.2,1.6);liso('luz',37.8,.5,2.62,1.4,.8,.08);C('tijolo',37.8,2.2,1,1.4,2.4,1);mesa(0,40,7,6,2.4);for(let a=41;a<46;a+=1.8){cadeira(e,0,a,6.2,'s');cadeira(e,0,a,10.2,'n')}},
    e=>{for(const[a,b]of[[36,18],[36,19.3],[37.3,19.3]])barril(0,a+.5,b+.5);C('madeira',44,0,19,4,2.4,1);for(let k=0;k<6;k++)liso(['ocre','amarela','bandeira','folhas'][k%4],44.3+k*.6,2.4,19.2,.4,.4,.4);for(let k=0;k<5;k++)liso(['ocre','rosa','amarela','grama','bandeira'][k],40.5+k*1.1,.95,8,.5,.3,.5);liso('madeira',36,3,1.05,14,.1,.5);for(let k=0;k<9;k++)liso(k%2?'metal':'ocre',36.5+k*1.5,3.1,1.1,.5,.55,.4)}]]],
 /* 1º andar */
 [['Galeria de arte',[26,30],
   [e=>{for(const b of[14,22,38]){sofa(e,1,26,b,b===38?'n':'s','bandeira',3)}for(const a of[20,32])for(const b of[9,23]){C('branca',a-.5,5,b-.5,1,1.1,1);liso(['azul','amarela','rosa','ocre'][(a+b)%4],a-.3,6.1,b-.3,.6,.9,.6)}},
    e=>{tapete(1,24,4,4,36);['cidade0.jpg','portal.jpg','subsolo.jpg'].forEach((img,k)=>{quadro(e,img,18.1,12+k*8,7.4,'l',4.4,2.6);quadro(e,img,33.9,12+k*8,7.4,'o',4.4,2.6)});quadro(e,'certificado.jpg',26,1.1,7.6,'s',4.4,3)}]],
  ['Biblioteca',[9,32],
   [e=>{estante(1,1,24,12,'z');estante(1,4,22,4,'x');estante(1,11,22,5,'x');estante(1,4,42.5,6,'x');mesa(1,11,28,3,5);for(const b of[29,32]){cadeira(e,1,10.2,b,'l');cadeira(e,1,14.8,b,'o')}},
    e=>{sofa(e,1,8,39,'n','grama',3);tapete(1,6,29,4,7,'grama','madeira');for(const b of[29,31.5]){liso('metal',12.4,5.95,b,.1,.5,.1);liso('luz',12.3,6.45,b-.1,.3,.25,.3);liso('branca',11.4,5.95,b,.6,.06,.45)}planta(1,15.5,41.5);planta(1,2,23)}]],
  ['Sala dos mapas',[9,19],
   [e=>{mesa(1,5,7,8,5);for(const b of[8.5,10.5]){cadeira(e,1,4.2,b,'l');cadeira(e,1,13.8,b,'o')}},
    e=>{liso('mar',5.2,5.96,7.2,7.6,.03,4.6);for(const[a,b,w,d,t]of[[6,8,2,1.6,'areia'],[8.6,8.4,1.4,2.6,'grama'],[10.5,7.8,1.8,1.2,'areia'],[6.4,10.4,1.6,1,'grama']])liso(t,a,5.99,b,w,.04,d);C('madeira',2,5,2,1,1,1);liso('azul',1.9,6,1.9,1.2,1.2,1.2);liso('grama',2.2,6.3,3.05,.6,.6,.1);estante(1,6,1,6,'x');quadro(e,'cidade0.jpg',1.1,11,7.4,'l',5,3)}]],
  ['Quarto da rainha',[43,32],
   [e=>{cama(1,46,24,'rosa',4);sofa(e,1,40,24,'s','rosa',3);C('madeira',49.6,5,32,1.4,3,4);liso('metal',49.55,6.2,33.9,.08,.6,.2)},
    e=>{tapete(1,40,28,7,9,'rosa','branca');mesa(1,36,26,1.6,3);cadeira(e,1,38.4,27.5,'o','rosa');liso('vidro',36,5.95,26.6,.1,1.2,1.8);for(const b of[26.2,28.6])liso('amarela',36.7,5.95,b,.2,.35,.2);planta(1,49.5,41.5);planta(1,36.5,41.5);quadro(e,'rainha.webp',43,22.1,7.3,'s',1.8,3)}]],
  ['Quarto do rei',[43,11],
   [e=>{cama(1,45,2,'bandeira',5);C('madeira',36,5,1,4,3.2,1.2);mesa(1,44,4,.8,.8);mesa(1,50,4,.8,.8);sofa(e,1,39,17,'n','bandeira',3)},
    e=>{tapete(1,42,7,8,9);for(const a of[44.2,50.2]){liso('metal',a,5.95,4.3,.1,.5,.1);liso('luz',a-.1,6.45,4.2,.3,.25,.3)}armadura(1,36.8,7);barril(1,50,19.8);planta(1,36.5,19.5);quadro(e,'rei.webp',43,20.9,7.3,'n',1.8,3)}]]],
 /* 2º andar */
 [['Salão de baile',[26,30],
   [e=>{for(const b of[6,22,30,38])sofa(e,2,19.2,b,'l','amarela',3);for(const b of[14,22,38])sofa(e,2,32.8,b,'o','amarela',3);/* os vãos das escadas ficam livres */C('madeira',21,10,1,10,.6,4);C('madeira',23,10.6,1.4,2.6,1,1.2);cadeira(e,2,32.3,3,'s')},
    e=>{for(let a=21;a<31;a+=2)for(let b=8;b<38;b+=2)liso((a+b)%4===1?'branca':'ocre',a,10,b,2,.02,2);for(const a of[20,31])for(const b of[8,38])planta(2,a,b);for(const a of[21,30])liso('bandeira',a,11,1.05,1.2,3.6,.1)}]],
  ['Ateliê de arte',[9,32],
   [e=>{for(const[a,b]of[[3,25],[7,25],[11,25]]){liso('madeira',a,10,b,.1,1.9,.1);liso('madeira',a+1.5,10,b,.1,1.9,.1);C('madeira',a,11,b,1.6,1.3,.12);liso('branca',a+.1,11.1,b+.12,1.4,1.1,.04);liso(['azul','bandeira','folhas'][(a+1)%3],a+.4,11.4,b+.17,.6,.5,.03)}mesa(2,12,37,4,2);cadeira(e,2,13,36.2,'s','azul');cadeira(e,2,15,39.8,'n','azul')},
    e=>{for(let k=0;k<6;k++)liso(['azul','bandeira','folhas','amarela','rosa','ocre'][k],12.3+k*.6,10.95,37.6,.35,.4,.35);sofa(e,2,5,40,'n','azul',3);planta(2,2,23.5);planta(2,15.5,23.5);quadro(e,'portal.jpg',1.1,33,12.4,'l',5,3)}]],
  ['Museu da cidade',[9,19],
   [e=>{for(const a of[3,8,13])for(const b of[4,10]){C('branca',a,10,b,1.6,1,1.6);liso(['ocre','azul','amarela','rosa','bandeira','folhas'][(a+b)%6],a+.4,11,b+.4,.8,.8,.8)}sofa(e,2,9,16,'n','grama',4)},
    e=>{for(const a of[3,8,13])for(const b of[4,10])liso('vidro',a+.1,11.8,b+.1,1.4,.08,1.4);quadro(e,'brasao.webp',5,1.1,12.6,'s',2,2);quadro(e,'cidade0.jpg',12,1.1,12.6,'s',4.6,2.6);quadro(e,'subsolo.jpg',1.1,13,12.4,'l',4.6,2.6);armadura(2,2,2);armadura(2,15.5,2)}]],
  ['Quarto de hóspedes',[43,32],
   [e=>{for(const b of[24,30])cama(2,47,b,'azul',3);sofa(e,2,40,40,'n','amarela',3);C('madeira',36,10,23,3,2.8,1)},
    e=>{tapete(2,40,29,6,7,'amarela','azul');mesa(2,40,23,3,1.4);cadeira(e,2,41.5,25,'n','amarela');planta(2,49.5,36);planta(2,36.5,41.5);quadro(e,'portal.jpg',44,22.1,12.4,'s',3.6,2.2)}]],
  ['Quarto das crianças',[43,11],
   [e=>{for(const a of[36.5,40,43.5])cama(2,a,2,['amarela','azul','rosa'][Math.round((a-36.5)/3.5)],2);sofa(e,2,39,18,'n','azul',3)},
    e=>{tapete(2,40,8,8,8,'folhas','amarela');for(const[a,b,t]of[[41,13,'azul'],[41.7,13,'bandeira'],[41.35,13.3,'amarela'],[46,9,'rosa'],[46.8,9.4,'azul']])liso(t,a,10.06,b,.6,.6,.6);C('madeira',49.6,10,6,1.4,2,5);for(let k=0;k<4;k++)liso(['bandeira','azul','amarela','folhas'][k],49.8,12,6.4+k*1.1,.7,.6,.7);planta(2,49.5,19.5)}]]],
 /* 3º andar */
 [['Salão de descanso',[26,14],
   [e=>{for(const b of[22,38]){sofa(e,3,24,b,b===22?'s':'n','azul',4)}sofa(e,3,20,26,'l','azul',3);sofa(e,3,32,26,'o','azul',3);mesa(3,24.5,29,3,2);for(const a of[22.5,29.5])sofa(e,3,a,3,'s','rosa',3)},
    e=>{tapete(3,21,20,10,20,'branca','azul');for(const a of[20,32])for(const b of[5,40])planta(3,a,b);for(const b of[12,18]){C('madeira',20,15,b-.5,1,.6,1);liso('luz',20.3,15.6,b-.2,.4,.6,.4)}quadro(e,'subsolo.jpg',33.9,7,17.4,'o',4.4,2.6)}]],
  ['Sala de jogos',[9,32],
   [e=>{C('madeira',5,15,25,7,.8,3.6);liso('grama',5.3,15.8,25.3,6.4,.1,3);for(const[a,b]of[[5,25],[11.6,25],[5,28.2],[11.6,28.2]])liso('metal',a,15.8,b,.4,.2,.4);mesa(3,4,37,2.4,2.4);for(const[a,b,d]of[[5.2,36.2,'s'],[5.2,40.2,'n'],[3.2,38.2,'l'],[7.2,38.2,'o']])cadeira(e,3,a,b,d)},
    e=>{for(const[a,b,t]of[[7,26,'bandeira'],[8.2,27,'amarela'],[9,26.2,'branca']])liso(t,a,15.9,b,.25,.25,.25);for(let a=0;a<4;a++)for(let b=0;b<4;b++)liso((a+b)%2?'asfalto':'branca',4.4+a*.4,15.96,37.4+b*.4,.4,.03,.4);sofa(e,3,13,40,'n','grama',3);barril(3,15.5,23.5);planta(3,2,23.5)}]],
  ['Sala do conselho',[9,19],
   [e=>{mesa(3,5,6,8,6);for(let a=6;a<13;a+=2){cadeira(e,3,a,5.2,'s');cadeira(e,3,a,12.8,'n')}cadeira(e,3,4.2,9,'l');cadeira(e,3,13.8,9,'o')},
    e=>{tapete(3,3,4,12,11);for(let a=6;a<13;a+=2)for(const b of[6.5,11])liso('branca',a-.25,15.96,b,.5,.04,.4);for(const a of[3,14.5]){liso('metal',a,15,2,.15,2.8,.15);liso('bandeira',a+.15,16.6,2,1,1.1,.08)}quadro(e,'brasao.webp',9,1.1,17.4,'s',2.6,2.6);planta(3,15.5,19.5)}]],
  ['Observatório',[43,32],
   [e=>{C('pedra',46,15,25,3,.5,3);liso('metal',47.3,15.5,26.3,.4,1.2,.4);for(let k=0;k<5;k++)liso(k===4?'vidro':'ocre',47.1+k*.45,16.5+k*.3,26.2-k*.1,.6,.6,.6);mesa(3,37,24,4,2);cadeira(e,3,39,27,'n','azul');sofa(e,3,43,40,'n','azul',4)},
    e=>{liso('cabos',37.2,15.96,24.2,3.6,.03,1.6);for(const[a,b]of[[37.6,24.5],[38.8,25],[40,24.6]])liso('luz',a,16,b,.18,.04,.18);estante(3,49.5,32,5,'z');C('madeira',36,15,36,1,1,1);liso('azul',35.9,16,35.9,1.2,1.2,1.2);planta(3,49.5,41.5)}]],
  ['Jardim de inverno',[43,15],
   [e=>{for(const[a,b,w,d]of[[36,1,14,1.6],[49.4,4,1.6,14]]){C('pedra',a,15,b,w,.6,d);for(let k=.3;k<Math.max(w,d)-.6;k+=1.3)liso('folhas',w>d?a+k:a+.3,15.6,w>d?b+.3:b+k,1,.9,1)}sofa(e,3,39,19,'n','grama',3);sofa(e,3,46,19,'n','grama',3)},
    e=>{B(L,'pedra',ox+40,15,oz+7,6,.5,6);liso('mar',40.6,15.5,7.6,4.8,.05,4.8);C('pedra',42.6,15.5,9.6,.8,1.4,.8);liso('mar',42.2,16.9,9.2,1.6,.25,1.6);for(let k=0;k<12;k++)liso(['rosa','amarela','bandeira','branca'][k%4],36.4+k*1.1,16.5,1.6,.35,.35,.35);planta(3,36.5,7);planta(3,36.5,13)}]]]
 ];

 /* ---------- as 100 etapas, na ordem de construção ---------- */
 etapa('Chão do térreo',[26,0,50],()=>{for(let a=0;a<52;a+=2)for(let b=0;b<44;b+=2)C('calcada',a,0,b,2,.1,2,false);for(let a=22;a<30;a+=2)C('pedra',a,0,44,2,.1,2,false)});
 const corredor=[[26,26],[23,20],[29,38],[26,9],[24,16]];
 for(let a=0;a<4;a++){
  const nome=ANDARES[a],hall=k=>[corredor[k%5][0],a,corredor[k%5][1]],fora=k=>[[26,0,50],[12,0,49],[40,0,49],[20,0,48]][k%4];
  [['s','da frente'],['n','do fundo'],['o','do lado esquerdo'],['l','do lado direito']].forEach(([l,n],k)=>etapa(`Muralha ${n} (${nome})`,a?hall(k):fora(k),()=>externa(a,l)));
  etapa(`Parede esquerda do salão (${nome})`,hall(4),()=>divisoria(a,17));
  etapa(`Parede direita do salão (${nome})`,hall(1),()=>divisoria(a,34));
  etapa(`Paredes das salas (${nome})`,hall(2),()=>meio(a));
  SALAS[a].forEach(([sala,[cx,cz],[moveis,enfeites]])=>{etapa(`${sala}: móveis`,[cx,a,cz],moveis);etapa(`${sala}: enfeites`,[cx,a,cz],enfeites)});
  etapa(`Lustres (${nome})`,hall(3),()=>{for(const[p,q]of[[26,12],[26,32],[9,11],[9,32],[43,11],[43,32]])lustre(a,p,q)});
  etapa(a<3?`Piso do ${ANDARES[a+1]}`:'Laje do terraço',hall(0),()=>laje(nivel(a+1)-.4,a===3?'pedra':a===1?'calcada':'madeira',1,51,1,43,[vao(ESCADAS[a])]));
  etapa(a<3?`Escada para o ${ANDARES[a+1]}`:'Escada para o terraço',hall(2),()=>{const[ex,ez]=ESCADAS[a];escada(ex,ez,nivel(a));guarda(ex,ez,nivel(a+1),ex<26?1:-1)});
 }
 /* terraço, torres e mirante (y = 20) */
 const terraco=[[26,4,9],[12,4,22],[40,4,22],[13,4,33],[39,4,33]],T=k=>terraco[k%5];
 const ameia=(eixo,fixo,de,ate)=>{for(let i=de;i<ate;i++){eixo==='x'?C('pedra',i,20,fixo,1,1,1):C('pedra',fixo,20,i,1,1,1);if(i%2===0)eixo==='x'?C('ocre',i,21,fixo,1,.6,1):C('ocre',fixo,21,i,1,.6,1)}};
 etapa('Ameias da frente e do fundo',T(0),()=>{ameia('x',43,0,52);ameia('x',0,0,52)});
 etapa('Ameias dos lados',T(1),()=>{ameia('z',0,1,43);ameia('z',51,1,43)});
 const TORRES=[[0,0,'do fundo, à esquerda'],[44,0,'do fundo, à direita'],[0,36,'da frente, à esquerda'],[44,36,'da frente, à direita']];
 TORRES.forEach(([tx,tz,n],k)=>etapa(`Torre ${n}`,T(k+1),()=>{const dentroX=tx?0:7,dentroZ=tz?0:7;
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){if(i>0&&i<7&&j>0&&j<7)continue;for(let h=0;h<5;h++){const meioI=i>=3&&i<=4,meioJ=j>=3&&j<=4;
    if(h<3&&((i===dentroX&&meioJ)||(j===dentroZ&&meioI)))continue;if((h===1||h===2)&&(meioI||meioJ))continue;C(h===4?'ocre':'pedra',tx+i,20+h,tz+j,1,1,1)}}}));
 TORRES.forEach(([tx,tz,n],k)=>etapa(`Telhado da torre ${n}`,T(k+2),()=>{telhado(L,'telha',ox+tx-.5,oz+tz-.5,9,9,25);liso('metal',tx+3.9,29,tz+3.9,.2,2.4,.2);liso('bandeira',tx+4.1,30.2,tz+3.95,1.8,1.1,.1)}));
 etapa('Sala da torre principal',T(0),()=>{for(let i=19;i<33;i++)for(let j=18;j<34;j++){if(i>19&&i<32&&j>18&&j<33)continue;for(let h=0;h<5;h++){if(j===18&&i>=24&&i<28&&h<3)continue;const jan=(h===1||h===2)&&((j===33&&(i-19)%4>=2&&i<31)||((i===19||i===32)&&(j-18)%4>=2&&j<31));if(!jan)C(h===4?'ocre':'pedra',i,20+h,j,1,1,1)}}sofa(P.nomes.length,4,26,31,'n','bandeira',4)});
 etapa('Piso do mirante',[26,4,26],()=>laje(24.6,'madeira',19,33,18,34,[[20,22.5,26,32]]));
 etapa('Escada do mirante',[26,4,26],()=>{escada(20,32,20);guarda(20,32,25,1)});
 etapa('Guarda-corpo e colunas do mirante',[27,5,24],e=>{for(let i=19;i<33;i++){C('pedra',i,25,18,1,1,1);C('pedra',i,25,33,1,1,1)}for(let j=19;j<33;j++){C('pedra',19,25,j,1,1,1);C('pedra',32,25,j,1,1,1)}for(const[p,q]of[[19,18],[32,18],[19,33],[32,33]])C('branca',p,26,q,1,3,1);sofa(e,5,28,31,'n','azul',3);sofa(e,5,30,23,'o','azul',3)});
 etapa('Telhado do mirante',[27,5,24],()=>{telhado(L,'telha',ox+18,oz+17,16,18,29);for(let h=0;h<5;h++)liso('metal',25.9,35+h,25.9,.25,1,.25);liso('bandeira',26.15,38.4,25.95,3,1.6,.12)});
 etapa('Bancos e vasos do terraço',T(3),e=>{for(const b of[13,27]){sofa(e,4,3,b,'o','madeira',3);sofa(e,4,49,b,'l','madeira',3)}for(const a of[11,41])for(const b of[3,41])planta(4,a,b)});
 etapa('Jardim suspenso',T(4),()=>{for(const a of[10,38])for(const b of[12,28]){C('pedra',a,20,b,4,.6,3);for(let k=0;k<4;k++)liso('folhas',a+.3+k*.9,20.6,b+.6+(k%2),.8,.8,.8);liso('rosa',a+1.8,21.4,b+1.4,.4,.4,.4)}});
 etapa('Estandartes e tochas das muralhas',[30,0,48],()=>{for(const i of[4,14,39.2,44.2]){liso('bandeira',i,13,44,1.6,5,.12);liso('amarela',i+.5,15,44.13,.6,.9,.05)}for(const i of[2,11,19,32,40,49]){liso('metal',i,7.4,44,.14,.5,.14);liso('luz',i-.05,7.9,43.98,.24,.3,.24)}});
 etapa('Jardim da entrada e chafariz',[20,0,48],()=>{for(const a of[2,40]){for(let k=0;k<3;k++){C('pedra',a,0,46+k*4,10,.5,2.2);for(let n=0;n<7;n++)liso(['folhas','rosa','folhas','amarela'][n%4],a+.4+n*1.35,.5,46.4+k*4,.9,.7+(n%2)*.3,1.3)}}B(L,'pedra',ox+35,0,oz+50,4,.7,4);liso('mar',35.4,.7,50.4,3.2,.05,3.2);C('branca',36.6,.7,51.6,.8,1.8,.8);liso('mar',36.2,2.5,51.2,1.6,.25,1.6);for(const a of[18,32])for(const b of[47,53]){C('metal',a,0,b,.25,3.4,.25);C('luz',a-.2,3.4,b-.2,.65,.55,.65)}});
}
CATALOGO.push(['palacio','Grande Castelo',3,3,palacio]);
