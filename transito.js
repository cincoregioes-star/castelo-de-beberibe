/* Trânsito: mão dupla, faixas de pedestres, semáforos, carros que respeitam o sinal e o pedestre; nomes das ruas. */

/* ---------- semáforo: a cidade inteira no mesmo ciclo de 16 s ---------- */
const SINAL={fase:0,mats:[null,null,null],geo:null};
const COR_ON=[0xff2a1f,0xffc21f,0x2dff5a],COR_OFF=[0x3b0d0b,0x3b300b,0x0c3315];
function sinalIniciar(){if(SINAL.geo)return;SINAL.geo=new THREE.BoxGeometry(1,1,1);SINAL.mats=COR_OFF.map(c=>new THREE.MeshBasicMaterial({color:c}))}
function sinalQuadro(t){const u=t%16,f=u<9?2:u<11?1:0;/* 0 vermelho, 1 amarelo, 2 verde */SINAL.fase=f;SINAL.mats.forEach((m,k)=>m.color.setHex(k===f?COR_ON[k]:COR_OFF[k]))}
/* caixa do semáforo: fundo escuro e três luzes (lista de [x,z] dos postes) */
function focos(grupo,postes){sinalIniciar();if(!postes.length)return;
 const caixaM=new THREE.InstancedMesh(SINAL.geo,MAT.metal,postes.length),luzes=SINAL.mats.map(m=>new THREE.InstancedMesh(SINAL.geo,m,postes.length)),M=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();
 postes.forEach(([x,z],i)=>{M.compose(p.set(x,3.05,z),q,s.set(.34,1.02,.34));caixaM.setMatrixAt(i,M);luzes.forEach((m,k)=>{M.compose(p.set(x,3.37-k*.32,z),q,s.set(.4,.24,.4));m.setMatrixAt(i,M)})});
 for(const m of[caixaM,...luzes]){m.frustumCulled=false;grupo.add(m)}}

/* ---------- ruas das obras: faixas, linha amarela e postes dos semáforos ---------- */
const centros=(E,i,n)=>[...Array(n)].map((_,k)=>(E[i+k]+E[i+k+1])/2);
function postesDe(o,x0,z0,x1,z1){const P=[];for(const c of centros(XE,o.i,o.a))P.push([c-1.6,z0+3.3],[c+1.6,z1-3.3]);for(const c of centros(ZE,o.j,o.b))P.push([x1-3.3,c-1.6],[x0+3.3,c+1.6]);return P}
function marcarRuas(L,o,x0,z0,a,b){const x1=XE[o.i+a],z1=ZE[o.j+b],s={solid:false},cx=centros(XE,o.i,a),cz=centros(ZE,o.j,b);
 for(const c of cx)for(const z of[z0,z1-3])for(let k=0;k<4;k++)caixa(L,'branca',c-1,.045,z+.2+k*.75,2,.02,.42,s);
 for(const c of cz)for(const x of[x0,x1-3])for(let k=0;k<4;k++)caixa(L,'branca',x+.2+k*.75,.045,c-1,.42,.02,2,s);
 for(const z of[z0,z1-.1])for(let x=x0+3.5;x<x1-4.5;x+=3)if(!cx.some(c=>Math.abs(x+.7-c)<2.2))caixa(L,'amarela',x,.046,z,1.5,.02,.1,s);
 for(const x of[x0,x1-.1])for(let z=z0+3.5;z<z1-4.5;z+=3)if(!cz.some(c=>Math.abs(z+.7-c)<2.2))caixa(L,'amarela',x,.046,z,.1,.02,1.5,s);
 for(const[x,z]of postesDe(o,x0,z0,x1,z1))caixa(L,'metal',x-.07,0,z-.07,.14,2.6,.14)}

/* ---------- nomes das ruas: personagens da história de Beberibe e do Ceará ---------- */
const RUAS_LO=['Anna Facó','Dragão do Mar','José de Alencar','Bárbara de Alencar','Rachel de Queiroz','Patativa do Assaré','Capistrano de Abreu','Clóvis Beviláqua','Jovita Feitosa','Antônio Sales','General Sampaio','Tristão Gonçalves','Alberto Nepomuceno','Martim Soares Moreno'];
const RUAS_NS=['Pedro de Queiroz Lima','Baltazar Ferreira do Vale','Des. José Maria de Queirós','Domingos Ferreira Chaves','Juvenal Galeno','Rodolfo Teófilo','Farias Brito','Adolfo Caminha','Domingos Olímpio','Barão de Studart','Antônio Bezerra','Francisca Clotilde','Emília Freitas','Alba Valdez','Padre Ibiapina','Oliveira Paiva'];
const TXR={};
function texRua(nome){if(TXR[nome])return TXR[nome];const c=document.createElement('canvas');c.width=512;c.height=112;const g=c.getContext('2d');g.fillStyle='#12406e';g.fillRect(0,0,512,112);g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(6,6,500,100);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
 let px=46;do{g.font='bold '+px+'px system-ui,Arial';px-=2}while(g.measureText('Rua '+nome).width>470);g.fillText('Rua '+nome,256,58);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return TXR[nome]=t}
let GPLACA=null;const MPLACA={};
function placaRua(grupo,x,z,lo,ns){if(!GPLACA)GPLACA=new THREE.PlaneGeometry(2.5,.55);sinalIniciar();
 const poste=new THREE.Mesh(SINAL.geo,MAT.metal);poste.position.set(x,1.55,z);poste.scale.set(.12,3.1,.12);grupo.add(poste);
 [[lo,0,3.2],[ns,Math.PI/2,2.6]].forEach(([nome,ry,y])=>{if(!nome)return;const m=MPLACA[nome]||(MPLACA[nome]=new THREE.MeshBasicMaterial({map:texRua(nome)}));for(const k of[0,1]){const p=new THREE.Mesh(GPLACA,m);p.rotation.y=ry+k*Math.PI;p.position.set(x+(ry?(k?-.02:.02):0),y,z+(ry?0:(k?-.02:.02)));grupo.add(p)}})}
/* a mesma rua tem o mesmo nome de uma quadra para a outra */
function placasObra(grupo,o,x0,z1){placaRua(grupo,x0+3.5,z1-3.5,RUAS_LO[(o.j+o.b)%RUAS_LO.length],RUAS_NS[o.i%RUAS_NS.length])}

/* ---------- quem anda na pista ---------- */
function naFrente(g,meio){if(VOO||J.y>1.9)return false;const r=g.rotation.y,fx=-Math.sin(r),fz=-Math.cos(r),dx=J.x-g.position.x,dz=J.z-g.position.z,f=dx*fx+dz*fz;return f>0&&f<meio+2.8&&Math.abs(dx*fz-dz*fx)<1.6}
/* avança s num circuito de comprimento P, parando nas faixas quando o sinal não está verde */
function avancar(s,passo,P,paradas){if(SINAL.fase!==2)for(const p of paradas){const d=((p-s)%P+P)%P;if(d<passo+.02||d>P-.02)return p}return(s+passo)%P}
function paradasQuadra(o,ax,az,bx,bz){const W=bx-ax,D=bz-az,R=[];for(const c of centros(XE,o.i,o.a))R.push(c-ax-2.7,W+D+(bx-c)-2.7);for(const c of centros(ZE,o.j,o.b))R.push(W+(c-az)-2.7,2*W+D+(bz-c)-2.7);return R}
/* carro dando a volta no quarteirão */
function carroQuadra(ob,dt){const ax=ob.x0+1.5,bx=ob.x1-1.5,az=ob.z0+1.5,bz=ob.z1-1.5,W=bx-ax,D=bz-az,P=2*(W+D);
 if(ob.s===undefined){ob.s=(ob.o.i*17+ob.o.j*29)%P;ob.paradas=paradasQuadra(ob.o,ax,az,bx,bz)}
 if(!naFrente(ob.carro,1.4))ob.s=avancar(ob.s,5*dt,P,ob.paradas);
 const s=ob.s;let x,z,r;if(s<W){x=ax+s;z=az;r=-1.5708}else if(s<W+D){x=bx;z=az+s-W;r=3.1416}else if(s<2*W+D){x=bx-(s-W-D);z=bz;r=1.5708}else{x=ax;z=bz-(s-2*W-D);r=0}
 ob.carro.position.set(x,0,z);ob.carro.rotation.y=r}

/* ---------- avenida da cidade antiga: mão dupla, carros e ônibus ---------- */
const AV_={ax:-77,bx:76.5,az:-131,bz:-129,faixas:[-30,5,40]};
let TRAF=null;
function peca3(g,mat,x,y,z,w,h,d){const m=new THREE.Mesh(SINAL.geo,tinta(mat));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m}
/* pintura lisa (sem textura) para a lataria, os vidros e os pneus */
const TINTA={},CORES={bandeira:0xc62f2a,azul:0x1f6fc4,amarela:0xf2b417,branca:0xf1f1ea,vidro:0x22384c,asfalto:0x17181b,porta:0x2b3a47};
function tinta(n){return CORES[n]===undefined?MAT[n]:TINTA[n]||(TINTA[n]=new THREE.MeshLambertMaterial({color:CORES[n]}))}
/* o comprimento fica no eixo z e a frente aponta para -z */
function fazerCarro(cor){const g=new THREE.Group();peca3(g,cor,0,.72,0,1.5,.55,2.8);peca3(g,'vidro',0,1.24,.15,1.32,.5,1.4);peca3(g,cor,0,1.54,.15,1.36,.1,1.3);
 for(const x of[-.75,.75])for(const z of[-.9,.9])peca3(g,'asfalto',x,.35,z,.25,.55,.55);for(const x of[-.5,.5]){peca3(g,'luz',x,.75,-1.42,.3,.2,.06);peca3(g,'bandeira',x,.75,1.42,.3,.18,.06)}return g}
function fazerOnibus(cor){const g=new THREE.Group();peca3(g,cor,0,1.02,0,1.9,1.05,6.4);peca3(g,'branca',0,1.6,0,1.92,.12,6.42);peca3(g,'vidro',0,2.05,0,1.82,.8,6.3);for(let k=0;k<=5;k++)peca3(g,cor,0,2.05,-3.1+k*1.24,1.92,.82,.14);
 peca3(g,cor,0,2.6,0,1.9,.3,6.4);peca3(g,'branca',0,2.8,.2,1.5,.12,5);peca3(g,'porta',.96,1.2,-2.2,.06,1.6,.9);for(const x of[-.95,.95])for(const z of[-2.1,2.1])peca3(g,'asfalto',x,.45,z,.3,.85,.95);for(const x of[-.6,.6])peca3(g,'luz',x,.85,-3.22,.35,.24,.06);return g}
function transitoMontar(){sinalIniciar();const g=new THREE.Group(),W=AV_.bx-AV_.ax,P=2*W+4,postes=[];
 for(const c of AV_.faixas){for(let k=0;k<5;k++)peca3(g,'branca',c,.25,-131.6+k*.8,2.2,.02,.45);postes.push([c+1.7,-127.6],[c-1.7,-132.4])}
 for(let x=-76;x<76;x+=3)if(!AV_.faixas.some(c=>Math.abs(x-c)<2.5))peca3(g,'amarela',x,.25,-130,1.6,.02,.14);
 for(const[x,z]of postes)peca3(g,'metal',x,1.3,z,.14,2.6,.14);focos(g,postes);
 [[-72,-133,'Dragão do Mar','Alba Valdez'],[-44,-127,'Dragão do Mar','Pedro de Queiroz Lima'],[-20,-133,'Dragão do Mar','Baltazar Ferreira do Vale'],[30,-127,'Dragão do Mar','Des. José Maria de Queirós'],[47,-133,'Dragão do Mar','Domingos Ferreira Chaves'],
  [-23,-74,'Anna Facó','Baltazar Ferreira do Vale'],[22,-74,'Anna Facó','Des. José Maria de Queirós'],[-47,-74,'Anna Facó','Pedro de Queiroz Lima'],[64,-74,'Anna Facó','Domingos Ferreira Chaves'],[-7.6,-8,'José de Alencar',null],[-7.6,-38,'Bárbara de Alencar','José de Alencar']].forEach(a=>placaRua(g,...a));
 const carros=[];[['bandeira',0],['amarela',P*.2],['bus',P*.4],['azul',P*.62],['bus2',P*.82]].forEach(([c,s])=>{const onibus=c.startsWith('bus'),m=onibus?fazerOnibus(c==='bus'?'azul':'amarela'):fazerCarro(c),meio=onibus?3.3:1.5,recuo=meio+1.5,paradas=[];
  for(const f of AV_.faixas)paradas.push(f-AV_.ax-recuo,W+2+(AV_.bx-f)-recuo);g.add(m);carros.push({g:m,s,meio,paradas,onibus,espera:0,ponto:false})});
 g.visible=false;cena.add(g);
 /* ônibus estacionados na rodoviária */
 const rodo=new THREE.Group(),parados=[[54.4,-137,'azul'],[63,-137,'amarela'],[71.6,-137,'bandeira']].map(([x,z,c])=>{const m=fazerOnibus(c);m.position.set(x,0,z);m.rotation.y=-1.5708;rodo.add(m);return{g:m,meio:3.3}});rodo.visible=false;cena.add(rodo);
 TRAF={g,carros,W,P,rodo,parados,ponto:W+2+(AV_.bx-61)}}
function posicaoAv(c){const{W}=TRAF,s=c.s;let x,z,r;if(s<W){x=AV_.ax+s;z=AV_.bz;r=-1.5708}else if(s<W+2){x=AV_.bx;z=AV_.bz-(s-W);r=0}else if(s<2*W+2){x=AV_.bx-(s-W-2);z=AV_.az;r=1.5708}else{x=AV_.ax;z=AV_.az+(s-2*W-2);r=3.1416}c.g.position.set(x,0,z);c.g.rotation.y=r}
function transitoQuadro(t,dt){sinalQuadro(t);if(!TRAF)return;TRAF.rodo.visible=!!S&&pronta(54);TRAF.g.visible=!!S&&pronta(50);if(!TRAF.g.visible)return;const{P}=TRAF;
 for(const c of TRAF.carros){let anda=!naFrente(c.g,c.meio);
  /* distância até quem vai à frente */
  for(const o of TRAF.carros)if(o!==c){const d=((o.s-c.s)%P+P)%P;if(d>0&&d<c.meio+o.meio+2.2)anda=false}
  if(c.espera>0){c.espera-=dt;anda=false}
  if(anda){const antes=c.s;c.s=avancar(c.s,(c.onibus?4.5:5.5)*dt,P,c.paradas);
   if(c.onibus&&antes<TRAF.ponto&&c.s>=TRAF.ponto)c.espera=5}
  posicaoAv(c)}}

/* ---------- ninguém atravessa um carro nem passa por cima ---------- */
function dentro(g,meio,larg,x,z){const r=g.rotation.y,fx=-Math.sin(r),fz=-Math.cos(r),dx=x-g.position.x,dz=z-g.position.z;return Math.abs(dx*fx+dz*fz)<meio+.3&&Math.abs(dx*fz-dz*fx)<larg+.3}
function carroBate(x,z,antes){const testar=(g,meio,larg)=>Math.abs(x-g.position.x)<5&&Math.abs(z-g.position.z)<5&&dentro(g,meio,larg,x,z)&&!(antes&&dentro(g,meio,larg,antes.x,antes.z));
 let achou=false;if(typeof OBRAS!=='undefined')for(const ob of OBRAS)if(ob.carro&&ob.carro.visible&&testar(ob.carro,1.45,.8)){achou=true;break}
 if(!achou&&TRAF&&TRAF.g.visible)for(const c of TRAF.carros)if(testar(c.g,c.meio,c.onibus?1:.8)){achou=true;break}
 if(!achou&&TRAF&&TRAF.rodo.visible)for(const c of TRAF.parados)if(testar(c.g,c.meio,1)){achou=true;break}
 return achou?{x,y:1.5,z,w:0,h:3,d:0}:null}
