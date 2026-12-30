/* Banco ampliado e sorteio. Entra DEPOIS de perguntas.js, explica.js e painel.js.
   As questões novas são geradas sempre iguais em qualquer computador (semente fixa), para o painel reconhecer cada uma pelo número.
   Quem sorteia é a partida: cada aluno recebe um conjunto e uma ordem próprios. */
(()=>{
/* ---------- Português: habilidade|pergunta|CERTA|errada|errada|explicação|dica ---------- */
const PT={2:`
INF|Duda pegou a toalha, o sabonete e foi para o banheiro. O que ela vai fazer?|Tomar banho|Fazer o almoço|Varrer a casa|Toalha e sabonete são coisas usadas no banho.|Pense para que servem os objetos que ela pegou.
INF|O galo cantou e o céu começou a clarear. Em que momento do dia isso acontece?|De manhã cedo|No meio da tarde|À meia-noite|O céu clareia quando o dia está começando.|O que acontece com o céu nessa hora?
INF|Téo soprou as velas e todos bateram palmas. Onde Téo estava?|Numa festa de aniversário|Numa fila de banco|Numa aula de natação|Soprar velas e receber palmas é costume de aniversário.|Quando a gente sopra velas?
CAU|A planta de Nina murchou porque ficou uma semana sem água. Por que a planta murchou?|Por falta de água|Por excesso de chuva|Por causa de um inseto|A frase diz que ela ficou uma semana sem água.|Procure a palavra "porque" e leia o que vem depois.
CAU|Leo chegou atrasado porque o pneu da bicicleta furou. O que causou o atraso?|O pneu furado|O sono de Leo|A chuva forte|O motivo vem depois da palavra "porque".|O que aconteceu com a bicicleta?
LOC|"O coelho se escondeu atrás da moita." Onde o coelho se escondeu?|Atrás da moita|Dentro da toca|Em cima da pedra|A frase mostra o lugar: atrás da moita.|Releia o final da frase.
LOC|"Sofia guardou o caderno na mochila depois da aula." Quando ela guardou o caderno?|Depois da aula|Antes do recreio|Durante o lanche|A frase diz "depois da aula".|Procure a parte que fala do tempo.
SOM|Qual palavra começa com o mesmo som de BOLA?|BOTA|PATO|DADO|BOLA e BOTA começam com BO.|Fale a primeira sílaba em voz alta.
SOM|Qual palavra rima com JANELA?|PANELA|JANEIRO|TELHADO|JANELA e PANELA terminam com NELA.|Compare o final das palavras.
SOM|Qual palavra termina com o mesmo som de PÃO?|MÃO|PATO|PÁ|PÃO e MÃO terminam com ÃO.|Ouça o último som.
SOM|Trocando o M de MALA por S, forma-se qual palavra?|SALA|SELA|MOLA|Tira o M e coloca o S: SALA.|Mude só a primeira letra.
SIL|Quantas sílabas tem a palavra BORBOLETA?|4|3|9|BOR-BO-LE-TA tem quatro pedaços.|Bata uma palma para cada pedaço.
SIL|Juntando PI + PO + CA, qual palavra se forma?|PIPOCA|PICOLÉ|PETECA|PI-PO-CA forma PIPOCA.|Leia os pedaços um depois do outro.
SIL|Qual é a última sílaba da palavra CAVALO?|LO|CA|VA|CA-VA-LO: a última é LO.|Separe a palavra em pedaços.
SIL|Qual palavra tem só 2 sílabas?|GATO|ESCOLA|TOMATE|GA-TO tem dois pedaços; as outras têm três.|Conte os pedaços de cada uma.
FRA|Qual frase está na ordem certa?|A menina leu um livro.|Livro leu a um menina.|Um a leu menina livro.|A frase começa por quem faz e depois diz o que fez.|Leia cada uma e veja qual faz sentido.
FRA|Qual frase está na ordem certa?|O cachorro correu no quintal.|Quintal o no correu cachorro.|Correu o quintal cachorro no.|Só essa dá para entender do começo ao fim.|Quem correu? Onde?
FIN|LISTA: arroz, feijão, leite, banana. Para que serve essa lista?|Para lembrar o que comprar|Para contar uma história|Para convidar para uma festa|São alimentos anotados para não esquecer na compra.|Quando alguém anota comidas assim?
FIN|Um cartaz mostra uma vacina e a frase "Proteja quem você ama!". Para que ele foi feito?|Para chamar as pessoas a se vacinar|Para vender um brinquedo novo|Para ensinar uma receita de bolo|O cartaz faz um convite para cuidar da saúde.|O que a figura mostra?
FIN|Um texto que começa com "Era uma vez" serve para:|contar uma história|dar uma receita|vender um produto|"Era uma vez" é o começo de muitas histórias.|Onde você já ouviu essas palavras?
VOC|Qual é o contrário de ALTO?|BAIXO|GRANDE|LARGO|O contrário de alto é baixo.|Pense numa pessoa alta e em outra que não é.
VOC|Qual palavra quer dizer quase o mesmo que BONITO?|LINDO|FEIO|VELHO|Bonito e lindo têm sentido parecido.|Qual delas também elogia?
VOC|Qual é o contrário de ABRIR?|FECHAR|EMPURRAR|ENTRAR|Abrir e fechar são ações contrárias.|O que se faz com a porta depois de abrir?
VOC|Qual palavra é o nome de um objeto da escola?|LÁPIS|GIRAFA|NUVEM|O lápis é usado para escrever na escola.|O que fica no estojo?
ORT|Qual palavra é o nome de um veículo, escrita corretamente?|CARRO|CARO|CAHRO|CARRO se escreve com dois R.|O som forte no meio da palavra pede duas letras.
ORT|Qual palavra está escrita corretamente?|QUEIJO|QEIJO|CEIJO|Depois do Q vem U: QUEIJO.|A letra Q quase nunca anda sozinha.
ORT|Qual palavra está escrita corretamente?|GUITARRA|GITARRA|GUITARA|Usa GU antes do I e dois R.|Olhe o começo e o meio da palavra.
GRA|Qual é o plural de ANIMAL?|ANIMAIS|ANIMALS|ANIMALES|Palavras terminadas em AL trocam o L por IS.|Diga: um animal, dois...
GRA|Qual sinal usamos no fim de uma pergunta?|Ponto de interrogação|Ponto final|Vírgula|A pergunta termina com "?".|É o sinal que parece um gancho.
GRA|Qual palavra deve começar com letra maiúscula?|fortaleza (a cidade)|cadeira (da sala)|sorvete (de coco)|Nome de cidade começa com letra maiúscula.|Qual delas é o nome próprio de um lugar?`,
5:`
INF|"Quando Joana abriu a geladeira, só encontrou uma garrafa de água." Pode-se concluir que:|estava na hora de fazer compras|Joana tinha acabado de lanchar|a geladeira estava quebrada|Uma geladeira só com água indica que a comida acabou.|O que falta numa geladeira assim?
INF|"Os pescadores olharam o mar agitado e amarraram os barcos." A atitude mostra que eles:|decidiram não sair para pescar|voltaram com muitos peixes|iam vender as embarcações|Amarrar o barco com mar agitado é desistir de sair.|Quem vai sair para o mar amarra o barco?
CAU|"Faltou energia no bairro porque um galho caiu sobre os fios." A causa da falta de energia foi:|a queda de um galho|o excesso de consumo|a troca dos postes|A causa vem depois de "porque".|O que aconteceu antes de a luz faltar?
CAU|"Choveu tanto que o açude sangrou." O que foi consequência da chuva?|O açude transbordar|O céu ficar nublado|As nuvens se juntarem|"Sangrar", no açude, é transbordar, e isso veio da chuva.|O que aconteceu depois de tanta chuva?
SEN|"Meu irmão é um foguete quando o assunto é almoço." A frase quer dizer que ele:|chega muito depressa para comer|gosta de brinquedos espaciais|cozinha usando muito fogo|"Foguete" foi usado para indicar rapidez.|Que qualidade um foguete tem?
SEN|"A notícia caiu como um balde de água fria." A expressão indica:|decepção|alívio|curiosidade|Um balde de água fria esfria a animação.|Como alguém se sente ao levar água fria sem esperar?
SEN|"Dona Lia tem um coração de manteiga." Isso significa que ela:|se emociona com facilidade|come muita gordura|é difícil de agradar|Manteiga amolece fácil, como o coração dela.|O que a manteiga faz com o calor?
OPI|Qual frase apresenta uma OPINIÃO?|Esse é o passeio mais divertido do ano.|O passeio saiu da escola às oito horas.|O ônibus levava quarenta alunos.|"Mais divertido" é um julgamento de quem fala.|Qual frase outra pessoa poderia discordar?
OPI|Qual frase apresenta um FATO?|A escola tem doze salas de aula.|A escola é a mais aconchegante.|O recreio deveria ser maior.|O número de salas pode ser conferido.|Qual dá para contar ou verificar?
COE|"Pedro e Ana plantaram mudas. Eles as regam todo dia." A palavra "as" substitui:|as mudas|Pedro e Ana|as regas|"As" retoma o que é regado: as mudas.|O que eles regam?
COE|"Fui à biblioteca, pois precisava de um atlas." A palavra "pois" indica:|explicação|oposição|dúvida|"Pois" apresenta o motivo de ter ido.|Troque por "porque" e veja.
COE|"Estudou bastante, portanto fez uma boa prova." A palavra "portanto" indica:|conclusão|condição|comparação|"Portanto" introduz o resultado do que veio antes.|Troque por "por isso".
COE|"Posso ir ao parque ou ao cinema." A palavra "ou" apresenta:|uma escolha|uma soma|uma causa|"Ou" oferece uma alternativa.|São os dois lugares ou um deles?
FIN|Um manual de instruções tem principalmente a finalidade de:|orientar como usar algo|divertir com piadas|narrar um acontecimento|O manual explica o funcionamento e os cuidados.|Quando você abre um manual?
FIN|A finalidade principal de uma notícia é:|informar sobre um fato|ensinar uma receita|convencer a comprar|A notícia conta o que aconteceu.|O que você procura num jornal?
FIN|"DOE SANGUE. Uma atitude sua salva vidas." Esse texto quer:|convencer as pessoas a doar|explicar como o sangue circula|contar a história de um hospital|É uma campanha que pede uma ação.|Repare no verbo que dá o pedido.
LIN|Em qual frase há linguagem informal?|E aí, beleza? Bora jogar bola?|Prezado senhor, solicito uma reunião.|Informamos que a aula começará às sete.|Gírias e abreviações marcam a conversa informal.|Qual você falaria com um amigo?
LIN|Numa carta ao diretor da escola, o mais adequado é escrever:|Solicitamos, por gentileza, um bebedouro.|Ei, arruma logo um bebedouro aí!|Mano, cadê o bebedouro da gente?|Pedido a uma autoridade pede linguagem formal e educada.|Como se fala com quem a gente não tem intimidade?
ORT|Qual palavra está escrita corretamente?|pesquisa|pesquiza|pesqüisa|"Pesquisa" se escreve com S.|O som de Z entre vogais nem sempre é Z.
ORT|Qual frase está escrita corretamente?|Há três dias não chove.|A três dias não chove.|Á três dias não chove.|Para tempo que já passou, usa-se "há".|Dá para trocar por "faz"?
GRA|Na frase "As crianças felizes cantaram", a palavra "felizes" é:|adjetivo|verbo|substantivo|Ela dá uma qualidade às crianças.|Ela diz como as crianças estavam.
GRA|Em qual frase o verbo está no futuro?|Amanhã plantaremos árvores.|Ontem plantamos árvores.|Agora estamos plantando árvores.|"Plantaremos" ainda vai acontecer.|Qual fala do dia que ainda não chegou?
TEMA|"Escovar os dentes após as refeições e usar fio dental evita cáries." O tema é:|cuidado com a saúde da boca|a escolha das refeições|a fabricação de fios|Todo o texto trata de cuidar dos dentes.|Sobre o que é o texto inteiro?
TEMA|"O jangadeiro sai antes do sol, enfrenta o vento e volta com o sustento da família." O assunto é:|a rotina de trabalho do jangadeiro|a previsão do tempo para a semana|a construção de barcos grandes|O texto acompanha o dia de trabalho dele.|Quem é o personagem e o que ele faz?
FRA|Qual frase mostra uma ordem?|Guardem os materiais agora.|Vocês guardaram os materiais?|Os materiais foram guardados.|"Guardem" manda fazer algo.|Qual delas pede uma ação imediata?
LOC|"A reunião será na quadra, na sexta-feira, às 9h." Onde será a reunião?|Na quadra|Na sexta-feira|Às nove horas|O lugar é a quadra.|A pergunta é "onde", não "quando".
VOC|"O caminho era íngreme, e todos subiam devagar." "Íngreme" quer dizer:|muito inclinado|bem iluminado|cheio de curvas|Subida difícil e lenta indica inclinação forte.|Por que alguém sobe devagar?
VOC|"A professora elogiou a turma pela pontualidade." "Pontualidade" é:|chegar na hora certa|fazer desenhos com pontos|falar sem parar|Quem é pontual respeita o horário.|A palavra lembra "ponto" do relógio.
FIN|Um bilhete na geladeira diz: "Mãe, fui à casa da Lu. Volto às 6." Ele serve para:|dar um aviso rápido|fazer um convite de festa|ensinar um caminho|É um recado curto para informar onde está.|O que a mãe fica sabendo?
INF|"Ao ouvir o sinal, os alunos fecharam os cadernos e sorriram." Provavelmente:|era a hora do recreio ou da saída|uma prova difícil ia começar|a aula tinha acabado de começar|Fechar o caderno e sorrir indica uma pausa esperada.|Que sinal costuma alegrar a turma?`,
9:`
SEN|"A burocracia é uma tartaruga de muletas." A imagem sugere que a burocracia é:|extremamente lenta|frágil e inofensiva|antiga e respeitada|Juntar tartaruga e muletas exagera a lentidão.|O que as duas imagens têm em comum?
SEN|"Ele leu o contrato com lupa." No contexto, a expressão significa que leu:|com muita atenção|com dificuldade de enxergar|apenas o que estava grande|"Com lupa" é sentido figurado para exame cuidadoso.|Para que se usa uma lupa?
SEN|"Que ótimo, o ônibus quebrou justo hoje!" O efeito produzido é de:|ironia|elogio|comparação|"Ótimo" diz o contrário do que a pessoa sente.|Alguém fica mesmo feliz com isso?
SEN|"A cidade acordou de olhos inchados depois do temporal." Há nessa frase:|personificação|antítese|onomatopeia|A cidade recebe ações de uma pessoa.|Cidades têm olhos?
COE|"Apesar de cansados, os voluntários continuaram." A expressão "apesar de" indica:|concessão|causa|finalidade|O cansaço não impediu a ação.|Era de esperar que continuassem?
COE|"Caso a verba chegue, a ponte será reformada." A palavra "caso" estabelece:|condição|tempo|conclusão|A reforma depende da chegada da verba.|Troque por "se".
COE|"Economizou tanto que comprou o computador." A oração "que comprou o computador" indica:|consequência|causa|comparação|Comprar foi o resultado de economizar tanto.|O que veio depois de quê?
COE|"Choveu pouco este ano; consequentemente, a safra caiu." O termo destacado poderia ser trocado por:|por isso|no entanto|mesmo que|Os dois introduzem um efeito.|A segunda parte é resultado da primeira.
ARG|Qual opção é o argumento mais forte a favor de ciclovias?|Dados mostram queda de acidentes onde há ciclovia.|Eu acho ciclovia uma coisa muito bonita.|Todo mundo que eu conheço gosta de pedalar.|Dado verificável sustenta melhor que gosto pessoal.|Qual pode ser conferido por outra pessoa?
ARG|"Se todos usam, deve ser bom." A falha desse raciocínio é:|tomar popularidade como prova|apresentar dados demais|citar uma autoridade no assunto|Ser muito usado não demonstra qualidade.|Muita gente fazendo algo garante que é certo?
ARG|Em um artigo de opinião, a conclusão costuma:|retomar a tese e fechar a defesa|apresentar um assunto sem relação|narrar uma aventura com personagens|A conclusão reafirma a posição, às vezes com proposta.|O que se faz no último parágrafo?
ARG|"Meu time é o melhor porque é o melhor." O problema do argumento é:|repetir a ideia sem justificar|usar palavras difíceis demais|comparar coisas diferentes|A justificativa só repete a afirmação.|O "porque" acrescentou alguma razão?
OPI|Qual trecho apresenta uma opinião?|A medida é, sem dúvida, a mais sensata.|A medida foi publicada na segunda-feira.|A medida vale para escolas e creches.|"A mais sensata" é um juízo de valor.|Procure palavras que avaliam.
OPI|Qual palavra revela o ponto de vista do autor em "Felizmente, o teatro reabriu"?|felizmente|teatro|reabriu|O advérbio mostra que o autor aprova o fato.|Qual palavra poderia ser retirada sem mudar o fato?
FIN|Uma resenha de filme tem como finalidade principal:|avaliar e apresentar a obra|ensinar a operar uma câmera|convocar atores para um teste|A resenha informa sobre a obra e opina.|O leitor quer saber se vale a pena.
FIN|Um abaixo-assinado serve para:|reunir apoio a um pedido coletivo|registrar as compras de uma casa|narrar a vida de uma pessoa|Várias assinaturas fortalecem uma reivindicação.|Por que juntar tantos nomes?
FIN|Um editorial de jornal se caracteriza por:|expor a posição do próprio veículo|listar ofertas de emprego|reproduzir falas sem comentário|O editorial traz a opinião da publicação.|Quem "fala" num editorial?
LIN|Em qual situação a linguagem formal é a mais adequada?|Num requerimento à direção da escola|Numa conversa entre irmãos no sofá|Num recado de brincadeira a um amigo|Documentos oficiais pedem registro formal.|Onde há menos intimidade?
LIN|"A gente vamo lá amanhã." Na norma-padrão, a frase fica:|Nós vamos lá amanhã.|A gente vamos lá amanhã.|Nós vai lá amanhã.|O verbo concorda com "nós" na primeira pessoa do plural.|Quem é o sujeito e como o verbo combina?
GRA|Qual frase está correta quanto à concordância?|Faz dois anos que me mudei.|Fazem dois anos que me mudei.|Fazem dois ano que me mudei.|"Fazer" indicando tempo fica no singular.|Esse verbo tem sujeito?
GRA|Qual frase usa a crase corretamente?|Entreguei o livro à bibliotecária.|Entreguei o livro à ele.|Começou à chover cedo.|Há preposição "a" mais artigo "a" antes de palavra feminina.|Troque pela forma masculina e veja se vira "ao".
GRA|Em "Os alunos organizaram a feira", o termo "a feira" é:|objeto direto|sujeito|adjunto adverbial|Completa o verbo sem preposição.|Organizaram o quê?
GRA|Em qual frase há um adjunto adverbial de tempo?|Voltaremos na próxima semana.|Voltaremos com os colegas.|Voltaremos para a praça.|"Na próxima semana" diz quando.|Qual responde à pergunta "quando"?
FRA|Na frase "Silêncio!", temos:|uma frase sem verbo|duas orações coordenadas|uma oração subordinada|É uma frase nominal: tem sentido sem verbo.|Procure um verbo.
TEMA|"Telas antes de dormir atrasam o sono, e o cansaço atrapalha os estudos." O tema central é:|efeitos das telas no sono e no estudo|a história da invenção das telas|os tipos de curso a distância|As duas ideias tratam do impacto do uso de telas.|Que assunto liga as duas partes?
SEN|"O silêncio da sala era ensurdecedor." A combinação de palavras cria:|um paradoxo|uma rima|uma gíria|Junta ideias que parecem contrárias para intensificar.|Silêncio costuma fazer barulho?
COE|"A escritora, cujo livro premiaram, visitou a escola." "Cujo" indica relação de:|posse|lugar|modo|O livro é da escritora.|De quem é o livro?
ARG|Para contestar "ninguém lê mais", o melhor é apresentar:|números de empréstimos da biblioteca|a sua cor de capa preferida|o horário em que a biblioteca abre|Um dado sobre leitura confronta a afirmação.|O que mostraria que há leitores?
OPI|Numa crítica, a frase "o roteiro arrasta-se sem rumo" expressa:|avaliação negativa|informação neutra|instrução de montagem|"Arrasta-se sem rumo" reprova o roteiro.|O autor gostou?
SEN|"Ela engoliu o choro e seguiu falando." "Engoliu o choro" quer dizer:|conteve a emoção|sentiu muita sede|mudou de assunto|É o esforço para não chorar.|O que ela evitou fazer?`};

/* ---------- Matemática: cada modelo gera várias contas diferentes ---------- */
let semente=20261230;const rnd=()=>(semente=(semente*1103515245+12345)%2147483648)/2147483648;
const n=(a,b)=>a+Math.floor(rnd()*(b-a+1)),um=l=>l[n(0,l.length-1)];
const br=x=>Number(x).toLocaleString('pt-BR',{maximumFractionDigits:2}),reais=x=>'R$ '+x.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),sup=x=>String(x).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const NOMES=['Ana','Davi','Lia','Caio','Bia','Rui','Nina','Téo','Sofia','Iago','Clara','Levi'];
const COISAS=[['blocos','blocos'],['telhas','telhas'],['figurinhas','figurinhas'],['conchas','conchas'],['lápis','lápis'],['tijolos','tijolos'],['cajus','cajus']];
/* cada modelo devolve [pergunta, certa, errada, errada, explicação, dica] */
const MAT={
2:[
['ADI',()=>{const a=n(12,48),b=n(6,39),c=um(COISAS)[0],q=um(NOMES);return[`${q} tinha ${a} ${c} e ganhou mais ${b}. Quantos tem agora?`,a+b,a+b-10,a-b>0?a-b:a+b+1,`Ganhar é juntar: ${a} + ${b} = ${a+b}.`,'Junte o que tinha com o que ganhou.']}],
['ADI',()=>{const a=n(25,70),b=n(7,a-6),c=um(COISAS)[0],q=um(NOMES);return[`${q} tinha ${a} ${c} e deu ${b}. Com quantos ficou?`,a-b,a+b,a-b+10,`Dar é tirar: ${a} − ${b} = ${a-b}.`,'A quantidade diminuiu.']}],
['ADI',()=>{const a=n(14,45),d=n(5,18),c=um([['blocos','Quantos'],['telhas','Quantas'],['figurinhas','Quantas'],['conchas','Quantas'],['tijolos','Quantos']]);return[`Uma caixa tem ${a+d} ${c[0]} e outra tem ${a}. ${c[1]} ${c[0]} a mais há na primeira?`,d,2*a+d,d+10,`A diferença é ${a+d} − ${a} = ${d}.`,'Compare: quanto sobra quando se tira a menor da maior?']}],
['ADI',()=>{const a=n(2,6)*10,b=n(4,a-8);return[`Faltam quantos para ${b} chegar a ${a}?`,a-b,a+b,a-b+1,`${b} + ${a-b} = ${a}.`,'Conte a partir do número menor.']}],
['MUL',()=>{const a=n(2,5),b=n(2,6),c=um([['bancos','pessoas'],['caixas','bolas'],['pratos','biscoitos'],['vasos','flores'],['fileiras','cadeiras']]);return[`Há ${a} ${c[0]} com ${b} ${c[1]} em cada. Quant${/as$/.test(c[1])?'as':'os'} ${c[1]} há ao todo?`,a*b,a+b,a*b+a,`São ${a} grupos de ${b}: ${a*b}.`,'Desenhe os grupos e conte.']}],
['MUL',()=>{const q=n(2,4),p=n(2,7);return[`${q*p} balas são repartidas igualmente entre ${q} crianças. Quantas recebe cada uma?`,p,q*p-q,p+1,`${q*p} divididas em ${q} partes iguais dá ${p}.`,'Distribua uma de cada vez.']}],
['MUL',()=>{const a=n(6,24);return[`Qual é o dobro de ${a}?`,2*a,a+2,2*a+2,`Dobro é duas vezes: ${a} + ${a} = ${2*a}.`,'Some o número com ele mesmo.']}],
['MUL',()=>{const a=n(5,20);return[`Qual é a metade de ${2*a}?`,a,4*a,a+2,`${a} + ${a} = ${2*a}.`,'Reparta em dois montes iguais.']}],
['NUM',()=>{const d=n(2,9),u=n(1,9);if(d===u)return null;return[`Qual número tem ${d} dezenas e ${u} unidades?`,d*10+u,u*10+d,d+u,`${d} dezenas são ${d*10}; com ${u} fica ${d*10+u}.`,'Cada dezena vale 10.']}],
['NUM',()=>{const a=n(11,98);return[`Qual número vem logo antes de ${a*10}?`,a*10-1,a*10+1,a*10-10,`Antes de ${a*10} vem ${a*10-1}.`,'Conte para trás um número.']}],
['NUM',()=>{const a=n(31,89),b=a-n(2,20),c=a+n(2,9);return[`Qual é o maior número: ${a}, ${b} ou ${c}?`,c,a,b,`${c} é o que tem maior valor.`,'Compare primeiro as dezenas.']}],
['SEQ',()=>{const p=um([2,3,4,5,10]),a=n(1,20);return[`Complete a sequência: ${a}, ${a+p}, ${a+2*p}, ___.`,a+3*p,a+2*p+1,a+4*p,`A sequência aumenta de ${p} em ${p}.`,'Quanto muda de um número para o outro?']}],
['SEQ',()=>{const p=um([2,3,5,10]),a=n(5,9)*p;return[`Complete a sequência: ${a}, ${a-p}, ${a-2*p}, ___.`,a-3*p,a-p,a-4*p,`A sequência diminui de ${p} em ${p}.`,'Os números estão subindo ou descendo?']}],
['MED',()=>{const h=n(6,15),d=n(2,4);return[`A aula de reforço começa às ${h} horas e dura ${d} horas. A que horas termina?`,`${h+d} horas`,`${h-d} horas`,`${h+d+1} horas`,`${h} + ${d} = ${h+d}.`,'Conte uma hora de cada vez.']}],
['MED',()=>{const a=n(2,6),b=n(1,a-1);return[`${um(NOMES)} tem ${a} moedas de 1 real e gastou ${b} ${b>1?'reais':'real'}. Quanto sobrou?`,`${a-b} rea${a-b>1?'is':'l'}`,`${a+b} reais`,`${a-b+1} reais`,`${a} − ${b} = ${a-b}.`,'Gastar é tirar.']}],
['GEO',()=>{const f=um([['triângulos',3],['quadrados',4],['retângulos',4]]),q=n(2,6);return[`Quantos lados têm, juntos, ${q} ${f[0]}?`,q*f[1],q+f[1],q*f[1]+f[1],`Cada um tem ${f[1]} lados: ${q} vezes ${f[1]} = ${q*f[1]}.`,'Pense nos lados de um só e depois some.']}]
],
5:[
['OPE',()=>{const a=n(12,48),b=n(6,24);return[`Uma escola recebeu ${a} caixas com ${b} livros em cada. Quantos livros são?`,br(a*b),br(a+b),br(a*b-b),`${a} × ${b} = ${br(a*b)}.`,'São grupos iguais: multiplique.']}],
['OPE',()=>{const d=n(6,18),q=n(14,60);return[`${br(d*q)} mudas serão plantadas igualmente em ${d} ruas. Quantas mudas por rua?`,q,q+d,q-2,`${br(d*q)} ÷ ${d} = ${q}.`,'Reparta em partes iguais.']}],
['OPE',()=>{const a=n(20,90),b=n(3,12),c=n(3,9);return[`Quanto é ${a} + ${b} × ${c}?`,a+b*c,(a+b)*c,a+b+c,`Primeiro a multiplicação: ${b} × ${c} = ${b*c}; depois some ${a}.`,'Há uma ordem entre as operações.']}],
['OPE',()=>{const a=n(1200,6800),b=n(150,900);return[`Um reservatório tinha ${br(a)} litros e foram usados ${br(b)}. Quantos litros restaram?`,br(a-b),br(a+b),br(a-b+100),`${br(a)} − ${br(b)} = ${br(a-b)}.`,'Usar é subtrair.']}],
['FRC',()=>{const d=um([3,4,5,6,8]),k=n(1,d-1),m=n(6,30);return[`Quanto é ${k}/${d} de ${d*m}?`,k*m,m,d*m-k,`${d*m} ÷ ${d} = ${m}; vezes ${k} = ${k*m}.`,'Descubra primeiro quanto vale uma parte.']}],
['FRC',()=>{const p=um([10,20,25,50,75]),base=n(3,20)*20;return[`Quanto é ${p}% de ${base}?`,br(base*p/100),br(base-base*p/100===base*p/100?base*p/100+5:base-base*p/100),br(base*p/100+10),`${p}% de ${base} = ${br(base*p/100)}.`,'Porcentagem é uma parte de 100.']}],
['FRC',()=>{const d=um([6,8,10,12]),k=n(1,d-2);return[`Uma torta foi cortada em ${d} pedaços iguais e comeram ${k}. Que fração sobrou?`,`${d-k}/${d}`,`${k}/${d}`,`${d-k}/${d+k}`,`Sobraram ${d-k} de ${d} pedaços.`,'A pergunta é sobre o que sobrou.']}],
['PRO',()=>{const q=n(2,5),u=n(2,9),p=q+n(2,6);return[`${q} cadernos custam ${reais(q*u)}. Quanto custam ${p} cadernos?`,reais(p*u),reais(q*u+p),reais((p+1)*u),`Cada um custa ${reais(u)}; ${p} custam ${reais(p*u)}.`,'Ache o preço de um só.']}],
['PRO',()=>{const e=um([20,50,100,200]),c=n(3,9);return[`Num mapa, 1 cm representa ${e} m. Um caminho de ${c} cm no mapa mede:`,`${br(e*c)} m`,`${br(e+c)} m`,`${br(e*c*10)} m`,`${c} × ${e} = ${br(e*c)} m.`,'Cada centímetro vale o mesmo tanto.']}],
['MED',()=>{const h=n(7,16),m=um([10,20,35,40,50]),dh=n(1,3),dm=um([15,25,30,45]),t=(h+dh)*60+m+dm,f=x=>`${Math.floor(x/60)}h${String(x%60).padStart(2,'0')}`;return[`Um filme começa às ${f(h*60+m)} e dura ${dh}h${dm}. Termina às:`,f(t),f(t-60),f(t+10),`Some as horas e depois os minutos: ${f(t)}.`,'Cuidado: 60 minutos formam 1 hora.']}],
['MED',()=>{const c=um([['metros','centímetros',100],['quilômetros','metros',1000],['quilogramas','gramas',1000],['litros','mililitros',1000]]),v=n(12,95)/10;return[`Quantos ${c[1]} há em ${br(v)} ${c[0]}?`,br(Math.round(v*c[2])),br(Math.round(v*c[2]/10)),br(Math.round(v*c[2]*10)),`${br(v)} × ${br(c[2])} = ${br(Math.round(v*c[2]))}.`,`Lembre quanto vale 1 dos ${c[0]}.`]}],
['MED',()=>{const nota=um([20,50,100]),v=n(3,nota-3)+um([.25,.5,.75]);return[`Uma compra deu ${reais(v)} e foi paga com ${reais(nota)}. Qual é o troco?`,reais(nota-v),reais(nota-v+1),reais(nota-Math.floor(v)),`${reais(nota)} − ${reais(v)} = ${reais(nota-v)}.`,'Quanto falta do preço até a nota?']}],
['GEO',()=>{const a=n(6,30),b=n(3,a-1);return[`Um terreno retangular mede ${a} m por ${b} m. Qual é o perímetro?`,`${2*(a+b)} m`,`${a+b} m`,`${a*b} m`,`Some os quatro lados: ${2*(a+b)} m.`,'Perímetro é a volta completa.']}],
['GEO',()=>{const a=n(5,18),b=n(3,12);return[`Uma sala mede ${a} m por ${b} m. Qual é a área?`,`${a*b} m²`,`${2*(a+b)} m²`,`${a*b+a} m²`,`Área do retângulo: ${a} × ${b} = ${a*b} m².`,'Área é o que cobre o piso.']}],
['EST',()=>{const m=n(8,30),d=n(1,6);return[`A média de ${m-d}, ${m} e ${m+d} é:`,m,3*m,m+d,`Soma ${3*m}, dividida por 3, dá ${m}.`,'Some tudo e reparta pela quantidade de números.']}],
['SEQ',()=>{const a=n(2,7),r=um([2,3]);return[`O próximo número da sequência ${a}, ${a*r}, ${a*r*r}, ___ é:`,a*r*r*r,a*r*r+a*r,a*r*r+r,`Cada número é o anterior vezes ${r}.`,'Divida um número pelo de antes.']}]
],
9:[
['ALG',()=>{const x=n(2,15),a=n(3,9),b=n(1,30);return[`Resolva: ${a}x + ${b} = ${a*x+b}. O valor de x é:`,x,x+1,a*x,`${a}x = ${a*x}, então x = ${x}.`,'Isole o termo com x.']}],
['ALG',()=>{const x=n(3,14),c=n(2,4),a=c+n(1,4),b=n(1,20);return[`Resolva: ${a}x − ${b} = ${c}x + ${(a-c)*x-b}.`.replace('+ -','− '),`x = ${x}`,`x = ${x+2}`,`x = ${x*(a-c)===x?x+1:x*(a-c)}`,`Junte os x de um lado: ${a-c}x = ${(a-c)*x}.`,'Passe os termos com x para o mesmo lado.']}],
['ALG',()=>{const r=n(1,6),s=r+n(1,5);return[`As raízes de x² − ${r+s}x + ${r*s} = 0 são:`,`${r} e ${s}`,`−${r} e −${s}`,`${r} e ${s+1}`,`Somam ${r+s} e o produto é ${r*s}.`,'Procure dois números pela soma e pelo produto.']}],
['ALG',()=>{const a=n(2,6),b=n(1,9),x=n(3,9);return[`Se f(x) = ${a}x + ${b}, então f(${x}) vale:`,a*x+b,a+x+b,a*(x+b),`${a} × ${x} + ${b} = ${a*x+b}.`,'Troque x pelo número.']}],
['ALG',()=>{const y=n(1,9),x=y+n(1,9);return[`A soma de dois números é ${x+y} e a diferença é ${x-y}. O maior é:`,x,y,x+1,`(${x+y} + ${x-y}) ÷ 2 = ${x}.`,'Teste: somando as duas informações, o que sobra?']}],
['PRO',()=>{const k=um([2,3,4]),o=n(2,6)*k,d=n(2,6)*2,o2=o/k;return[`${o2} operários fazem um serviço em ${d*k} dias. No mesmo ritmo, ${o} operários levam:`,`${d} dias`,`${d*k*k} dias`,`${d+k} dias`,`Com ${k} vezes mais gente, o tempo divide por ${k}.`,'Mais gente trabalhando: o tempo aumenta ou diminui?']}],
['PRO',()=>{const e=um([50,100,200]),c=n(2,9);return[`Numa planta em escala 1:${e}, uma parede mede ${c} cm. No real, ela mede:`,`${br(c*e/100)} m`,`${br(c*e/10)} m`,`${br(c*e/1000)} m`,`${c} × ${e} = ${c*e} cm = ${br(c*e/100)} m.`,'Multiplique pela escala e converta cm em m.']}],
['FRC',()=>{const v=n(4,40)*50,p=um([10,15,20,30]);return[`Um produto de ${reais(v)} teve aumento de ${p}%. O novo preço é:`,reais(v*(1+p/100)),reais(v+p),reais(v*(1-p/100)),`${p}% de ${v} é ${br(v*p/100)}; some ao preço.`,'Calcule o aumento e depois junte.']}],
['FRC',()=>{const v=n(5,30)*100,i=n(2,5),t=n(3,10);return[`${reais(v)} a juros simples de ${i}% ao mês, por ${t} meses, rendem:`,reais(v*i*t/100),reais(v*i/100),reais(v+v*i*t/100),`${v} × ${i}% × ${t} = ${br(v*i*t/100)}.`,'Juros simples: o mesmo valor a cada mês.']}],
['GEO',()=>{const t=um([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=n(1,4),[a,b,c]=t.map(x=>x*k);return[`Os catetos de um triângulo retângulo medem ${a} m e ${b} m. A hipotenusa mede:`,`${c} m`,`${a+b} m`,`${c+k} m`,`${a}² + ${b}² = ${c}².`,'Lembre de Pitágoras.']}],
['GEO',()=>{const a=n(2,8),b=n(2,6),h=n(2,5);return[`Um tanque de ${a} m × ${b} m × ${h} m comporta, em litros:`,br(a*b*h*1000),br(a*b*h*100),br((a+b+h)*1000),`Volume ${a*b*h} m³; cada m³ tem 1.000 L.`,'Ache o volume e converta.']}],
['GEO',()=>{const a=n(35,80),b=n(30,70);return[`Num triângulo, dois ângulos medem ${a}° e ${b}°. O terceiro mede:`,`${180-a-b}°`,`${a+b}°`,`${200-a-b}°`,`Os três somam 180°: ${180-a-b}°.`,'Qual é a soma dos ângulos de um triângulo?']}],
['GEO',()=>{const e=n(2,4),h=n(3,9),k=n(3,9);return[`Uma estaca de ${e} m faz sombra de ${e*2} m. No mesmo instante, um poste com sombra de ${h*2*k} m mede:`,`${h*k} m`,`${h*2*k*2} m`,`${h*2*k+e} m`,`A altura é metade da sombra: ${h*k} m.`,'Compare a altura da estaca com a sombra dela.']}],
['NUM',()=>{const a=n(2,5),b=n(5,12);return[`O valor de ${a}³ + √${b*b} é:`,a**3+b,a*3+b,a**3+b*b,`${a}³ = ${a**3} e √${b*b} = ${b}.`,'Resolva a potência e a raiz separadamente.']}],
['NUM',()=>{const m=n(12,98)/10,e=n(3,6);return[`Em notação científica, ${br(m*10**e)} é:`,`${br(m)} × 10${sup(e)}`,`${br(m)} × 10${sup(e+1)}`,`${br(m*10)} × 10${sup(e)}`,`A vírgula anda ${e} casas.`,'O primeiro fator fica entre 1 e 10.']}],
['EST',()=>{const a=n(2,7),b=n(2,9),g=((x,y)=>{while(y)[x,y]=[y,x%y];return x})(a,a+b);return[`Numa urna há ${a} fichas verdes e ${b} brancas. A chance de sair verde é:`,`${a/g}/${(a+b)/g}`,`${a}/${b}`,`${b}/${a+b}`,`São ${a} verdes em ${a+b} fichas.`,'Favoráveis sobre o total.']}],
['EST',()=>{const b=n(3,20),v=[b,b+n(0,2),b+n(3,5),b+n(6,9),b+n(10,14)];const mist=[v[3],v[0],v[4],v[2],v[1]];return[`A mediana de ${mist.join(', ')} é:`,v[2],mist[2]===v[2]?v[3]:mist[2],Math.round(v.reduce((s,x)=>s+x)/5)===v[2]?v[1]:Math.round(v.reduce((s,x)=>s+x)/5),`Em ordem, o valor do meio é ${v[2]}.`,'Coloque os números em ordem antes.']}]
]};
const POR_MODELO=12;
for(const ano of[2,5,9]){
 const junta=(q,expl,hab,g)=>{Object.defineProperty(q,'g',{value:g});BANCO[ano].push(q);EXPLICA[ano].push(expl);HABQ[ano].push(hab)};
 PT[ano].trim().split('\n').forEach(l=>{const[h,p,c,e1,e2,x,d]=l.split('|');junta(['P',p,c,e1,e2],x+'|'+d,h,p)});
 MAT[ano].forEach(([hab,faz],m)=>{const vistos=new Set();let feitos=0;for(let t=0;t<300&&feitos<POR_MODELO;t++){const r=faz();if(!r)continue;const[p,c,e1,e2,x,d]=r,ops=[c,e1,e2].map(String);
   if(vistos.has(p)||BANCO[ano].some(q=>q[1]===p)||new Set(ops).size<3||/undefined|NaN/.test(p+ops))continue;vistos.add(p);feitos++;junta(['M',p,...ops],x+'|'+d,hab,ano+'m'+m)}});
}
})();

/* ---------- sorteio da partida ----------
   Cada aluno recebe perguntas e ordem próprias. No mesmo computador, saem primeiro as que foram menos usadas;
   em Matemática, os tipos de conta se alternam antes de repetir. */
function sortearFila(ano,mat){const uso={};for(const a of Object.values(REG.ler().alunos))if(a.ano==ano)for(const r of a.resp)uso[r[0]]=(uso[r[0]]||0)+1;
 const acaso=()=>window.crypto?crypto.getRandomValues(new Uint32Array(1))[0]/4294967296:Math.random();
 const grupos={};daMateria(ano,mat).forEach(i=>{const g=BANCO[ano][i].g||'base'+i;(grupos[g]=grupos[g]||[]).push({i,p:(uso[i]||0)+acaso()})});
 const fila=[];Object.values(grupos).forEach(l=>l.sort((a,b)=>a.p-b.p).forEach((o,k)=>fila.push({i:o.i,r:k,u:Math.floor(o.p),s:acaso()})));
 return fila.sort((a,b)=>a.r-b.r||a.u-b.u||a.s-b.s).map(o=>o.i)}
