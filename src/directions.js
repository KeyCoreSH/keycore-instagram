// A mesma ficha de direção abastece os prompts da página web e do arquivo portátil.
const orbitalScene = 'Use a direção 06 · Órbita. Fundo roxo profundo #0E002A, luz violeta difusa ao centro, reflexos magenta à esquerda e ciano à direita. Duas elipses finas, inclinadas, passam atrás e à frente do objeto sem esconder detalhes. Três esferas pequenas dão profundidade.';
const dailyObjects = [
  'Modele uma impressora térmica compacta de cantos arredondados em violeta brilhante, vista de cima e em três quartos. Mostre uma única via branca com linhas abstratas e código de barras. À direita, um selo ciano em relevo com um sinal de conferência roxo.',
  'Crie uma etiqueta branca elevada com borda violeta, marcador de localização magenta, linhas abstratas e código de barras. Sobre ela, uma lupa de aro violeta, lente translúcida e cabo inclinado para a direita. Deixe a ponta do cabo inteira dentro do quadro.',
  'Organize três balões de conversa tridimensionais. À esquerda, um violeta acima e um ciano abaixo, cada um com um relógio em relevo. À direita, um magenta com duas setas de troca brancas em sentidos opostos.',
  'Modele uma prancheta de bordas violetas, presilha de metal e folha clara, em leve rotação para a direita. Mostre três itens com marcas de conferência, o último em ciano. Um lápis magenta de ponteira ciano cruza a folha na diagonal.',
  'Uma caixa de presente lilás com tampa, laço grande de cetim magenta, fitas cruzadas e uma pequena estrela dourada pendurada. Modele as curvas da fita e os reflexos do tecido, com sombras suaves entre as camadas.',
  'Mostre uma encomenda de papel kraft claro em três quartos, fita violeta no topo, etiqueta branca com código de barras abstrato e duas setas curvas em relevo, uma magenta e outra violeta, formando um ciclo na face frontal.',
  'Crie uma xícara de porcelana branca com alça à direita em um pires violeta, vista levemente de cima. Mostre café escuro com uma borda fina de espuma e três fios de vapor translúcido.'
];
const dailyMotion = [
  'Até 2 s, recolha o selo e faça a folha descer pela fenda. De 2 a 3,8 s, avance uma única via e faça o selo reaparecer com leve acomodação. Até 6 s, estabilize o papel e recupere o ângulo inicial.',
  'Nos primeiros 3 s, conduza a lupa do marcador de localização até a linha do código de barras. Nos 3 s seguintes, faça o caminho inverso com desaceleração nas pontas e mantenha a lente alinhada à etiqueta.',
  'Entre 0,5 e 2,1 s, alinhe os dois relógios à esquerda e desloque o balão de troca para a direita. Segure o agrupamento até 3,8 s. Reabra a composição até 5,6 s.',
  'Retire a última marca, leve a ponta do lápis ao quadrado ciano e desenhe o sinal de conferência em dois traços entre 2,2 e 3,3 s. Afaste o lápis até a pose inicial, preservando as duas primeiras marcas.',
  'Mantenha o pacote fechado no início. Levante a tampa e o laço juntos até abrir uma fresta iluminada na metade do vídeo. Faça a estrela balançar levemente e deixe a tampa assentar no fim.',
  'Faça as duas setas girarem juntas, uma volta em 6 s no plano frontal da caixa. Mantenha a fita e a etiqueta presas à superfície. A caixa oscila poucos graus e retorna à posição de partida.',
  'Anime o vapor em curvas que sobem e se dissipam em tempos alternados. Faça a luz deslizar pela porcelana e o conjunto girar alguns graus. Preserve o café nivelado e feche o ciclo sem inverter o vapor.'
];
const samples = [
  {
    art:'Render de produto em estúdio claro. Modele uma impressora térmica violeta com cantos suaves e uma via branca, selo circular ciano de conferência ao lado. Luz de janela à esquerda, fundo gelo #F6F7FB, sombra de contato difusa. Centralize a assinatura positiva no topo e o objeto no meio. Título centralizado em duas linhas, roxo profundo e violeta #7142E8. Apoio escuro.',
    motion:'Use Three.js e câmera ortográfica. Entre 0 e 1,4 s, gire a impressora de três quartos para a frente, recolha o selo e baixe o papel. Até 3,2 s, emita uma única via e faça o selo saltar e se acomodar. Sublinhe “Uma vez só.” e retorne ao ângulo inicial até 6 s.',
    logo:'light'
  },
  {
    art:'Fotografia editorial de uma mulher adulta de camisa ameixa conferindo uma folha de pedido em uma pequena empresa. Expressão natural, rosto no terço superior direito, mãos e folha à esquerda, caneca escura na mesa. Iluminação quente de janela à esquerda e fundo desfocado. Escureça a base até #0E002A. Logo em faixa roxa no alto à esquerda, título branco em duas linhas, dois filetes magenta e ciano e apoio branco à esquerda.',
    motion:'Mantenha o retrato e as mãos imóveis. Até 1,7 s, desenhe um sinal de conferência seguindo a perspectiva do papel. Uma faixa de luz atravessa a mesa e os filetes se estendem. Anime o vapor do café suavemente. Nos últimos 1,3 s, retire a marca e restaure a luz original.',
    logo:'dark'
  },
  {
    art:'Cartaz tipográfico sobre #0E002A. Sem fotografia. Logo no alto à esquerda, seis barras diagonais ciano à direita. Use Poppins Bold em escala máxima e alinhamento à esquerda. Quebre o título em quatro linhas “Um” / “pedido.” / “Uma vez” / “só.”. As duas primeiras em branco, a terceira em ciano e a última em roxo profundo numa tarja magenta levemente inclinada. Apoio branco na base.',
    motion:'Anime as palavras em camadas de texto vetorial. No primeiro segundo, faça dois contornos ecoarem atrás de “pedido.”. Reúna-os numa só palavra. Revele “Uma vez” de baixo para cima e encaixe “só.” com uma breve expansão da tarja até 2,9 s. Três traços acompanham o acento. Reserve o restante para leitura.',
    logo:'dark'
  },
  {
    art:'Ilustração editorial em risografia, textura de papel creme, formas orgânicas e contornos roxo-escuros. À esquerda, uma mulher de cabelo cacheado e blusa ciano. À direita, um homem de óculos e barba. Mostre os dois à mesa, segurando as pontas de uma única folha. Caneca e mesas magenta. Título roxo centralizado acima, apoio escuro em faixa gelo e assinatura positiva abaixo.',
    motion:'Sobre a gravura fixa, anime um avião de papel em arco entre as duas pessoas, com rastro pontilhado de 0,2 a 3,2 s. Desenhe três linhas e uma marca magenta na folha, depois sublinhe “Uma vez só.”. Faça o rastro, as linhas e o sublinhado sumirem progressivamente até 5,6 s.',
    logo:'light'
  },
  {
    art:'Colagem editorial de alto contraste. Use um retrato em preto e branco de uma mulher adulta de camisa escura conferindo um pedido, rosto no alto à direita. Sobreponha retícula magenta no canto superior esquerdo, fita ciano listrada, borda rasgada e base roxa. Título em Poppins Bold roxo, sobre duas faixas diagonais, uma branca e outra ciano. Apoio branco e assinatura no rodapé à esquerda.',
    motion:'Anime os recortes separadamente. No primeiro segundo, uma janela diagonal revela em cores o detalhe da mão e do papel. Entre 1,1 e 2,3 s, faça as duas faixas do título entrarem por lados opostos e se alinharem. Desloque a retícula e os traços em ciclos curtos. Mantenha a composição legível até o retorno.',
    logo:'dark'
  },
  {
    art:orbitalScene+' '+dailyObjects[0],
    motion:'Modele a cena em Three.js. Faça dois pontos de luz percorrerem as órbitas em velocidades diferentes, com rastro curto. Gire a impressora cerca de 25 graus, recolha parcialmente o papel e avance uma única via. Entre 2,5 e 3,3 s, traga o selo para a frente e acenda o ciano. Volte ao ângulo inicial até 6 s.',
    logo:'dark'
  }
];
const captionIdeas = [
  'Abra antes do primeiro café, com a venda de sexta que o financeiro está redigitando. Encerre com uma pergunta sobre o tempo para ouvir o cliente.',
  'Comece com dois dígitos do CEP invertidos enquanto a caixa ainda está na mão de quem confere. Termine com o endereço seguindo da venda para a etiqueta.',
  'Resuma em três mensagens dois atrasos e uma troca de tamanho. Mostre como a equipe confere os relatos agrupados antes de responder.',
  'Situe a cena na véspera de Natal. Dê valor a quem anota uma entrega pendente e o horário de retorno combinado antes da passagem do plantão.',
  'Faça um agradecimento de Natal a quem cuidou da encomenda e a quem continua de plantão. Use a imagem do presente à mesa e encerre sem apelo comercial.',
  'Contraste a troca de tamanho com a de alguém que abriu o presente fora do prazo. Mostre que o cliente precisa ser ouvido antes da decisão.',
  'Convide o gestor a perguntar à equipe, no próximo café, qual dado precisou copiar. Termine com um convite para levar esse exemplo a uma conversa com a KeyCore.'
];

function makePrompt(kind,index,format,posts,styleList,fullDate) {
  const isStyle=kind==='style', post=posts[isStyle?0:index];
  const styleName=isStyle?styleList[index][0]+' · '+styleList[index][1]:'06 · Órbita';
  const subject=isStyle?'comparação visual da campanha de 21 a 27 de dezembro de 2026':fullDate+' de 2026';
  const title=post.title.join(' '),support=post.sub.join(' ');
  const txt='Título exato\n“'+title+'”\n\nLinha de apoio exata\n“'+support+'”';
  const frame=isStyle?samples[index]:{art:orbitalScene+' '+dailyObjects[index],motion:dailyMotion[index],logo:'dark'};
  if(format==='text')return [
    'Escreva uma legenda de Instagram e um texto alternativo para a KeyCore Tech Hub em português do Brasil. Publicação de '+subject+'.',
    'Público e intenção\n'+post.aud+'. '+post.intent+' '+post.feeling,
    'Roteiro\n'+captionIdeas[index]+' Apoie-se nesta atuação da marca. '+post.help,
    txt,
    'Redação\nUse dois ou três parágrafos curtos. Fale diretamente com quem faz esse trabalho. Comece por uma ação observável e amplie a cena sem repetir a arte. Mantenha o tom claro, humano e preciso. Evite promessas de resultado, métricas, depoimentos, nomes de clientes, jargão e hashtags genéricas.',
    'Acessibilidade\nEm um bloco separado, descreva em poucas frases a composição de fundo roxo e o objeto em destaque. '+post.art+' Inclua a assinatura KeyCore Tech Hub, o título e o apoio sem mudar as palavras.'
  ].join('\n\n');
  const movie=format==='video', tall=format!=='feed';
  const output=movie?'um vídeo MP4 H.264 vertical de 1080 × 1920 px (9:16), com 6 segundos, 30 fps, 180 quadros e sem áudio':tall?'uma capa JPG vertical de 1080 × 1920 px (9:16)':'uma arte de feed JPG de 1080 × 1350 px (4:5)';
  const isOrbit=!isStyle||index===5;
  const layout=isOrbit?
    ('Use Three.js, câmera ortográfica, materiais acetinados, cantos arredondados e luz suave de estúdio. '+(tall?'Posicione o logo a 87 px da esquerda e 286 px do topo. Centralize a cena em torno de y = 765 px e comece o título perto de y = 1160 px.':'Logo a 87 px da esquerda e 72 px do topo. Centralize a cena em torno de y = 510 px e comece o título perto de y = 890 px.')+' Dois filetes curtos no alto à direita, magenta e ciano. Título à esquerda em duas linhas, “'+post.title[0]+'” em branco e “'+post.title[1]+'” em ciano. Apoio branco abaixo.')
    :(tall?'Recomponha a arte em 9:16. Estenda o fundo acima e abaixo. Preserve o enquadramento dos elementos principais e a hierarquia do cartaz.':'Distribua os elementos no quadro 4:5, com respiro entre título, cena, texto de apoio e assinatura.');
  const rules=(tall?'Reserve 250 px no topo, 340 px na base e cerca de 85 px nas laterais para proteger os textos e o logo.':'Reserve margens de pelo menos 75 px para os textos e a marca.')+
    ' Use Poppins '+(isStyle&&[2,4].includes(index)?'Bold':'SemiBold')+' para o título e Inter Medium de 42 a 46 px para o apoio. Componha o texto em camada separada e confira os acentos. Use o PNG oficial da KeyCore Tech Hub para fundo '+(frame.logo==='light'?'claro':'escuro')+' sem deformar nem redesenhar. Na falta do arquivo, assine em texto simples.';
  return [
    'Crie '+output+' para o Instagram da KeyCore Tech Hub, em português do Brasil. Direção '+styleName+' • '+subject+'.',
    'Ideia\n'+post.intent+' '+post.scene,
    'Cena\n'+frame.art,
    'Composição\n'+layout,
    txt,
    movie?'Movimento\n'+frame.motion+' Preserve a legibilidade do apoio. Termine na mesma pose, luz e composição do início para criar um ciclo suave.':null,
    'Acabamento\n'+rules+' Paleta principal #0E002A, #FE00CD, #00DEFE e #FFFFFF. Não acrescente outras frases, marcas, interfaces ou dados reais.'
  ].filter(Boolean).join('\n\n');
}

// Os exemplos têm briefing próprio. O comparativo preserva a mesma frase nas 12 direções.
function makeExamplePrompt(styleIndex,exampleIndex,format,collection){
 const style=collection[styleIndex];
 const compare=exampleIndex<0;
 const post=compare?{
   title:'Um pedido. Uma vez só.', sub:'A KeyCore conecta vendas e financeiro para evitar a digitação em dobro.',
   art:style.art,motion:style.motion,labels:style.labels
 }:style.posts[exampleIndex];
 const ref=style.id+' · '+style.name+' · '+(compare?'comparação':('exemplo '+(exampleIndex+1)));
 const exact='Texto exato da arte\n“'+post.title+'”\n“'+post.sub+'”';
 const labels=(post.labels||[]).filter(Boolean);
 const notes=labels.length?'\n\nInscrições no desenho\n'+(style.id==='11'?labels.slice(0,3).map((s,k)=>s+' — '+labels[k+3]).join('\n'):labels.join(' · ')):'';
 const theme='Direção visual\n'+style.direction+'\n\nCena\n'+post.art+notes;
 const brand='Marca e legibilidade\nUse o logotipo oficial da KeyCore Tech Hub, positivo no fundo claro e negativo no escuro. Preserve o desenho e as proporções. Use Poppins SemiBold ou Bold no título e Inter no apoio. Confira acentos e quebras na tela de um celular.';
 const action='Animação\n'+post.motion+' Mantenha espaço para a leitura. Use camadas independentes, movimento fluido e um ciclo contínuo de seis segundos. O último quadro deve conduzir ao primeiro sem corte ou salto.';
 const vertical='Recomponha a cena no formato vertical. Mantenha o texto entre 230 e 1580 px de altura, sem sobreposição com os controles laterais. Preserve margens e a proporção original dos elementos.';
 const caption='Legenda de referência\n'+post.cap;
 const copy='Redação\nEscreva dois ou três parágrafos breves em português do Brasil. Comece pelo gesto de quem trabalha nessa situação. Mostre qual registro ou decisão falta e como a KeyCore pode ajudar. Termine com uma observação ou pergunta específica. Evite depoimentos, promessas numéricas, hashtags genéricas e linguagem de anúncio.\n\nTexto alternativo\nDescreva a cena em linguagem direta e transcreva as duas frases da arte. Para o vídeo, acrescente o movimento principal.';
 const intro=' para o Instagram da KeyCore Tech Hub em português do Brasil. Referência '+ref+'.';
 if(format==='text')return ['Escreva uma legenda e um texto alternativo'+intro,exact,'Cena\n'+post.art+' '+post.motion,copy,caption].join('\n\n');
 if(format==='kit')return ['Crie um post completo'+intro,exact,theme,brand,
  'Arquivos\nExporte o feed em JPG 1080 × 1350 px (4:5), a capa em JPG 1080 × 1920 px (9:16) e o vídeo vertical em MP4 H.264 a 30 fps, 180 quadros e sem som. '+vertical,action,copy,caption].join('\n\n');
 const output={feed:'uma arte de feed JPG de 1080 × 1350 px (4:5)',cover:'uma capa de Reel JPG de 1080 × 1920 px (9:16)',video:'um vídeo MP4 H.264 de 1080 × 1920 px (9:16), 30 fps, 180 quadros e sem áudio'}[format];
 return ['Crie '+output+intro,exact,theme,brand,format==='feed'?'Enquadramento\nTrabalhe com margens de cerca de 85 px e entregue a composição final em 4:5.':vertical,format==='video'?action:'Use o instante mais legível da ação como referência para a imagem estática. '+post.motion].join('\n\n');
}
