/* =========================================================
   CONFIGURAÇÃO DO SITE — é só editar este arquivo.
   Tudo que estiver marcado [PREENCHER] ainda falta.
   ========================================================= */
window.CASA = {
  casal: { nome1: "Marina", nome2: "Marco Túlio", monograma: "M & MT" },

  // Endereço da planilha/automação (Google Apps Script). Vazio = modo demonstração.
  API_URL: "https://script.google.com/macros/s/AKfycbzyvUYm7kRtX5850kUF_1ECZ1W__mBM6CM6gOfpFQXo5Pk_-KuY590gnqCXlGVRXZmRpQ/exec",

  evento: {
    data: "2027-02-13T00:00:00-03:00", // [PREENCHER] ex.: "2027-01-23T12:30:00-03:00". Vazio mostra "data em breve".
    formato: "Chá de casa nova",
    horario: "a confirmar", // [PREENCHER] ex.: "a partir das 12h30"
    local: "Local a confirmar",
    endereco: "", // endereço completo (aparece no site)
    mapsQuery: "", // texto pra busca no Google Maps (normalmente o endereço)
    brincadeiras: "Claro que tem! Vai ter brincadeira de chá, com prenda, risada e muita torcida. Só pedimos uma coisa: deixa a vergonha do lado de fora da porta.",
    prazoConfirmacao: "2027-01-30" // [PREENCHER] ex.: "2027-01-10". Depois dessa data o formulário fecha.
  },

  whatsapp: "5531988385571", // número do casal com DDI, só dígitos. Ex.: "5531999999999"

  pix: {
    chave: "70415824699",  // chave Pix (CPF, só números)
    nome: "Marina",        // nome do recebedor (até 25 letras, sem acento)
    cidade: "BELO HORIZONTE" // cidade do recebedor (até 15 letras, sem acento)
  },

  // Cartão de crédito: link de pagamento com valor aberto (ex.: Mercado Pago "Link de pagamento" ou InfinitePay).
  // Cada presente também pode ter o seu próprio link com valor fixo (coluna link_cartao na planilha).
  // Links da InfinitePay por valor (cada presente abre o link do seu preço).
  cartao: { link: "", links: {
    30: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-AC20SINq8G-30,00",
    50: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-f25x1VG3LW-50,00",
    60: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-We6pwV8SQD-60,00",
    70: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-JlJ3JneBZS-70,00",
    80: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-i7IX1TIrMH-80,00",
    90: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-OhpU7EXbkn-90,00",
    100: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-HWsQ8hA2Ja-100,00",
    110: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-3wm5E6OBoa-110,00",
    120: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-BjIZQgJfZ6-120,00",
    130: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-dIXDEvE3ZL-130,00",
    140: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-8bShWsM6Uc-140,00",
    150: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-xHrwsB3ir7-150,00",
    160: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-aznXN10l8M-160,00",
    170: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-fqJxj3aojt-170,00",
    180: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-rydRfqhJ8q-180,00",
    200: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-wTGL8R8Ely-200,00",
    220: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-IhgszyH3Nm-220,00",
    250: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-ef9grsr4V6-250,00",
    280: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-WqVSR8aWmE-280,00",
    300: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-uWRrQAe8n6-300,00",
    350: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-YrbUkk8dfI-350,00",
    400: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-Vpa3AHVsgx-400,00",
    500: "https://link.infinitepay.io/marina-afonso-a4g/VC1D-UaoVdltZUq-500,00",
  } },     // [PREENCHER]

  musica: "assets/musica.mp3", // a música de entrada (Jorge Ben Jor). Enquanto o arquivo não existir, toca a caixinha de música.

  // Depois da festa: true mostra a galeria de fotos do evento.
  posFesta: false,
  galeria: [],             // ex.: ["assets/fotos/festa1.jpg", ...]

  fotos: {
    capa: "assets/fotos/capa.jpg",
    capaPos: "40% 26%"
  },

  // Texto de gratidão que abre a sala, antes dos capítulos. Editem à vontade.
  gratidao: {
    versiculo: "Se o Senhor não edificar a casa, em vão trabalham os que a edificam.",
    referencia: "Salmos 127:1",
    titulo: "Antes de tudo, gratidão",
    pais: [["Shirlene", "Wanderson"], ["Iranã", "Francisco"]],
    paragrafos: [
      "Antes de contar a nossa história, a gente precisa agradecer a quem escreveu cada capítulo dela.",
      "Obrigado, Deus, por ter cruzado os nossos caminhos quando a gente menos esperava, por cuidar de cada detalhe e por nos dar muito mais do que um dia pedimos. Essa casa é fruto da Sua bondade, de muito trabalho e de muita fé.",
      "E obrigado, Nossa Senhora Aparecida, nossa mãe, por passar à frente de cada passo nosso, por interceder por nós nos dias difíceis e por cobrir esse sonho com o Seu manto. Foi de mãos dadas com a senhora que a gente chegou até aqui.",
      "Aos nossos pais, Shirlene e Wanderson, Iranã e Francisco: antes de existir essa casa, existiram vocês. Vocês foram a nossa primeira casa, o primeiro colo, o abraço que esperava a gente depois de um dia difícil. Abriram mão de tantos sonhos pra que os nossos coubessem no mundo, e oraram por nós em tantas noites que a gente nem ficou sabendo.",
      "Cada parede daqui carrega um pouquinho do que vocês plantaram: a fé, o cuidado, o jeito de receber bem quem chega. Se hoje a gente tem coragem de começar um lar, é porque aprendeu com vocês o que é amor de verdade. Obrigado por tudo, por tanto e por sempre. Essa casa também é de vocês, e aqui sempre vai ter lugar à mesa, café passado e um abraço apertado esperando.",
      "Obrigado também à nossa família e aos amigos que torceram, ajudaram e vibraram com cada conquista. Vocês fazem parte de cada tijolo dessa história.",
      "Que essa casa seja sempre lugar de paz, de mesa cheia, de portas abertas e de muito amor. E que Deus continue sendo o alicerce de tudo o que a gente construir aqui dentro."
    ]
  },

  // Fotinhos de criança espalhadas pelo site (secao = id da seção).
  fotosPresentesV: 1,
  // Fotos de presentes vindas da internet (quando não há arquivo em assets/presentes/).
  fotosExternas: {
    c90: "https://m.media-amazon.com/images/I/51xXRnYsX4L._AC_SL1000_.jpg",
    p20: "https://www.nespresso.com/ecom/medias/sys_master/public/45930911793182/EssenzaMiniPretaFrontal-Gallery.png?impolicy=medium&imwidth=800&imdensity=1",
    p100: "https://i5.walmartimages.com/asr/e1024dd1-ffaf-43f5-8e77-7d2cc2e02709.2ddf6e546d0a82e2eb668de880aed2e7.jpeg"
  },
  // Cotas "a partir de": quem presenteia escolhe o valor, com esse mínimo (vale por cima do valor da planilha).
  cotaAPartir: { p17: 180, p26: 180, p28: 180 }, // micro-ondas, purificador, robô aspirador
  valorLivreMinimo: 250,   // presente em valor livre (aba "Pix ou cartão"): a partir de quanto
  minis: [
    { secao: "sala", foto: "assets/fotos/mini-marina-boias.jpg", legenda: "Marina mergulhando na nossa história" },
    { secao: "jantar", foto: "assets/fotos/mini-marina-sorvete.jpg", legenda: "Marina já de olho na sobremesa" },
    { secao: "cozinha", foto: "assets/fotos/mini-tulio-oculos.jpg", legenda: "Túlio vendo quem ainda não deu presente" },
    { secao: "quarto", foto: "assets/fotos/mini-tulio-gorro.jpg", legenda: "Túlio quando você confirma" },
    { secao: "geladeira", foto: "assets/fotos/mini-tulio-laranja.jpg", legenda: "Túlio esperando seu recado" },
    { secao: "terraco", foto: "assets/fotos/mini-tulio-aviao.jpg", legenda: "Túlio embarcando pro futuro" },
    { secao: "conselhos", foto: "assets/fotos/mini-marina-pensativa.jpg", legenda: "Marina pensando num bom conselho" },
    { secao: "album", foto: "assets/fotos/mini-marina-pose.jpg", legenda: "Marina ensaiando a pose" },
    { secao: "rodape", foto: "assets/fotos/mini-tulio-bebe.jpg", legenda: "...viu?" },
    { secao: "rodape", foto: "assets/fotos/mini-marina-sorriso.jpg", legenda: "Te esperamos..." }
  ],

  // Nossa história em capítulos. Textos são rascunhos: editem à vontade.
  historia: [
    { titulo: "Do match ao réveillon", quando: "", foto: "assets/fotos/reveillon.jpg", pos: "40% 22%",
      texto: "Um aplicativo, uma conversa que não acabava e aquela sensação de que ia dar em alguma coisa. Com duas semanas de conversa, a gente fez o que ninguém sensato faria: viajou junto no ano novo. Foram 9 dias de viagem, e a gente voltou sabendo que era pra valer. A decisão mais imprudente e mais certa das nossas vidas." },
    { titulo: "No Topo do Mundo", quando: "13 de fevereiro de 2026", foto: "assets/fotos/topo-do-mundo.jpg", pos: "50% 36%",
      texto: "O pedido de namoro veio em 13 de fevereiro, lá no alto, no restaurante Topo do Mundo, com a cidade inteira brilhando lá embaixo e as alianças na mão. E a data não foi à toa: 13 é Galo. O sim veio mais rápido que a sobremesa." },
    { titulo: "São Thomé das Letras", quando: "", foto: "assets/fotos/sao-thome.jpg", pos: "50% 58%",
      texto: "Pedra, pôr do sol e um céu que não cabia na foto. Foi lá que a gente começou a sonhar com um lugar só nosso." },
    { titulo: "Ouro Preto", quando: "", foto: "assets/fotos/ouro-preto.jpg", pos: "32% 26%",
      texto: "Ladeiras, igrejas barrocas e perna doendo. Descobrimos que somos ótimos de viagem e péssimos de subida." },
    { titulo: "Na arquibancada", quando: "", foto: "assets/fotos/arquibancada.jpg", pos: "50% 18%",
      texto: "Tem coisa que a gente divide sem discutir: o hambúrguer, o sofá e o Galo. Ganhando ou perdendo, a gente grita junto." },
    { titulo: "A primeira casa", quando: "", foto: "assets/fotos/ape-novo.jpg", pos: "60% 42%",
      texto: "E agora ela existe: nosso primeiro lar juntos, do jeitinho da gente. Só falta encher de gente querida. Ou seja, falta você." }
  ],

  // Usado só no modo demonstração (sem API_URL). Com a planilha, os presentes vêm da aba "Presentes".
  // Cápsula do tempo: abre no 1º aniversário da casa. Vazio = um ano depois da data do evento.
  capsula: { abre: "" },     // ex.: "2027-12-05"

  conselhosExemplo: [
    { tema: "Briga boa", texto: "Nunca durmam brigados. Se precisar, briguem de pijama, mas façam as pazes.", nome: "Exemplo" },
    { tema: "Cozinha", texto: "Quem cozinha não lava a louça. Essa regra salva casamentos.", nome: "Exemplo" }
  ],

  // Lista base. Com a planilha ligada, os presentes vêm da aba "Presentes" (e este bloco é ignorado).
  presentesExemplo: [
    { id: "p1", tipo: "item", categoria: "Cozinha", nome: "Jogo de panelas antiaderente", descricao: "5 peças, pro dia a dia", valor: 450, link: "" },
    { id: "p2", tipo: "item", categoria: "Cozinha", nome: "Panela de pressão", descricao: "4,5 litros, pro feijão de toda semana", valor: 180, link: "" },
    { id: "p3", tipo: "item", categoria: "Cozinha", nome: "Frigideira grande", descricao: "Antiaderente, 28 cm", valor: 120, link: "" },
    { id: "p4", tipo: "item", categoria: "Cozinha", nome: "Jogo de facas", descricao: "Com cepo", valor: 180, link: "" },
    { id: "p5", tipo: "item", categoria: "Cozinha", nome: "Tábuas de corte", descricao: "Kit de bambu", valor: 80, link: "" },
    { id: "p6", tipo: "item", categoria: "Cozinha", nome: "Kit utensílios de silicone", descricao: "Espátulas, conchas e pegadores", valor: 110, link: "" },
    { id: "p7", tipo: "item", categoria: "Cozinha", nome: "Potes herméticos", descricao: "Kit de vidro pra organizar a despensa", valor: 150, link: "" },
    { id: "p8", tipo: "item", categoria: "Cozinha", nome: "Refratários de vidro", descricao: "Kit com tampa, do forno pra mesa", valor: 130, link: "" },
    { id: "p9", tipo: "item", categoria: "Cozinha", nome: "Formas de bolo e pudim", descricao: "Pro bolo de domingo", valor: 90, link: "" },
    { id: "p10", tipo: "item", categoria: "Cozinha", nome: "Escorredor de louça", descricao: "Inox, de bancada", valor: 120, link: "" },
    { id: "p11", tipo: "item", categoria: "Cozinha", nome: "Lixeira de cozinha", descricao: "Inox, com pedal", valor: 140, link: "" },
    { id: "p12", tipo: "item", categoria: "Cozinha", nome: "Garrafa térmica", descricao: "Pro café passado ficar quentinho", valor: 90, link: "" },
    { id: "p13", tipo: "item", categoria: "Cozinha", nome: "Porta-temperos giratório", descricao: "Com potes", valor: 80, link: "" },
    { id: "p14", tipo: "item", categoria: "Cozinha", nome: "Panos de prato", descricao: "Kit com 12", valor: 90, link: "" },
    { id: "p15", tipo: "item", categoria: "Cozinha", nome: "Kit ralador, peneiras e escorredor", descricao: "O básico que ninguém lembra de comprar", valor: 70, link: "" },
    { id: "p16", tipo: "item", categoria: "Eletros", nome: "Air fryer", descricao: "Pra batata frita sem culpa", valor: 400, link: "" },
    { id: "p17", tipo: "item", categoria: "Eletros", nome: "Micro-ondas", descricao: "Pra esquentar a marmita", valor: 650, link: "" },
    { id: "p18", tipo: "item", categoria: "Eletros", nome: "Liquidificador", descricao: "Pra vitamina de domingo", valor: 200, link: "" },
    { id: "p19", tipo: "item", categoria: "Eletros", nome: "Batedeira", descricao: "Pra bolo de aniversário", valor: 300, link: "" },
    { id: "p20", tipo: "item", categoria: "Eletros", nome: "Cafeteira elétrica", descricao: "Café é item de primeira necessidade", valor: 200, link: "" },
    { id: "p21", tipo: "item", categoria: "Eletros", nome: "Panela elétrica de arroz", descricao: "Arroz soltinho sem vigiar o fogão", valor: 180, link: "" },
    { id: "p22", tipo: "item", categoria: "Eletros", nome: "Sanduicheira e grill", descricao: "Pro misto quente da madrugada", valor: 150, link: "" },
    { id: "p23", tipo: "item", categoria: "Eletros", nome: "Mixer de mão", descricao: "Com copo e batedor", valor: 180, link: "" },
    { id: "p24", tipo: "item", categoria: "Eletros", nome: "Processador de alimentos", descricao: "Pica, rala e fatia", valor: 300, link: "" },
    { id: "p25", tipo: "item", categoria: "Eletros", nome: "Chaleira elétrica", descricao: "Pro chá e pro café coado", valor: 140, link: "" },
    { id: "c90", tipo: "cota", categoria: "Sala", nome: "Sofá novo", descricao: "Sua cota = um pedacinho do sofá onde a gente vai ver todo jogo do Galo (e cochilar no meio do filme) 🛋️", valor: 200, link: "" },
    { id: "p27", tipo: "item", categoria: "Eletros", nome: "Aspirador de pó vertical", descricao: "Pra casa ficar brilhando", valor: 450, link: "" },
    { id: "p28", tipo: "item", categoria: "Eletros", nome: "Robô aspirador", descricao: "O sonho de qualquer casa", valor: 1200, link: "" },
    { id: "p29", tipo: "item", categoria: "Eletros", nome: "Ferro de passar", descricao: "A vapor", valor: 180, link: "" },
    { id: "p30", tipo: "item", categoria: "Eletros", nome: "Ventilador de coluna", descricao: "Pro calor de BH", valor: 250, link: "" },
    { id: "p31", tipo: "item", categoria: "Mesa posta", nome: "Aparelho de jantar", descricao: "42 peças, 12 lugares", valor: 600, link: "" },
    { id: "p32", tipo: "item", categoria: "Mesa posta", nome: "Faqueiro", descricao: "72 peças, 12 lugares, inox", valor: 350, link: "" },
    { id: "p33", tipo: "item", categoria: "Mesa posta", nome: "Jogo de taças", descricao: "12 taças de vinho", valor: 250, link: "" },
    { id: "p34", tipo: "item", categoria: "Mesa posta", nome: "Jogo de copos", descricao: "12 copos de vidro", valor: 90, link: "" },
    { id: "p35", tipo: "item", categoria: "Mesa posta", nome: "Jogo de xícaras", descricao: "6 xícaras de café com pires", valor: 80, link: "" },
    { id: "p36", tipo: "item", categoria: "Mesa posta", nome: "Jogo americano", descricao: "8 lugares", valor: 100, link: "" },
    { id: "p37", tipo: "item", categoria: "Mesa posta", nome: "Travessas de servir", descricao: "Kit pra receber a família", valor: 150, link: "" },
    { id: "p38", tipo: "item", categoria: "Mesa posta", nome: "Toalha de mesa", descricao: "8 lugares, pro dia a dia", valor: 120, link: "" },
    { id: "p39", tipo: "item", categoria: "Mesa posta", nome: "Jarra de vidro", descricao: "Pro suco de todo dia", valor: 60, link: "" },
    { id: "p40", tipo: "item", categoria: "Mesa posta", nome: "Tábua de frios", descricao: "Pro queijo e vinho com os amigos", valor: 120, link: "" },
    { id: "p41", tipo: "item", categoria: "Quarto", nome: "Jogo de cama queen", descricao: "Percal 200 fios", valor: 280, link: "" },
    { id: "p42", tipo: "item", categoria: "Quarto", nome: "Segundo jogo de cama", descricao: "Pra dia de lavar o outro", valor: 250, link: "" },
    { id: "p43", tipo: "item", categoria: "Quarto", nome: "Edredom queen", descricao: "Pras noites frias de Minas", valor: 300, link: "" },
    { id: "p44", tipo: "item", categoria: "Quarto", nome: "Travesseiros", descricao: "Par, viscoelástico", valor: 250, link: "" },
    { id: "p45", tipo: "item", categoria: "Quarto", nome: "Protetor de colchão", descricao: "Impermeável", valor: 150, link: "" },
    { id: "p46", tipo: "item", categoria: "Quarto", nome: "Manta pra cama", descricao: "Pro pé da cama ficar bonito", valor: 180, link: "" },
    { id: "p47", tipo: "item", categoria: "Quarto", nome: "Cabides", descricao: "Kit com 80, de veludo", valor: 110, link: "" },
    { id: "p48", tipo: "item", categoria: "Quarto", nome: "Organizadores de armário", descricao: "Colmeias e caixas", valor: 90, link: "" },
    { id: "p49", tipo: "item", categoria: "Quarto", nome: "Abajur", descricao: "Luz quentinha pra ler antes de dormir", valor: 150, link: "" },
    { id: "p50", tipo: "item", categoria: "Banheiro", nome: "Jogo de toalhas", descricao: "6 toalhas de banho e 4 de rosto", valor: 350, link: "" },
    { id: "p51", tipo: "item", categoria: "Banheiro", nome: "Toalhas de lavabo", descricao: "Pras visitas", valor: 80, link: "" },
    { id: "p52", tipo: "item", categoria: "Banheiro", nome: "Tapetes de banheiro", descricao: "Kit com 2, antiderrapante", valor: 80, link: "" },
    { id: "p53", tipo: "item", categoria: "Banheiro", nome: "Kit acessórios de bancada", descricao: "Saboneteira, porta-escovas e dispenser", valor: 120, link: "" },
    { id: "p54", tipo: "item", categoria: "Banheiro", nome: "Cesto de roupa suja", descricao: "Com tampa", valor: 120, link: "" },
    { id: "p55", tipo: "item", categoria: "Sala", nome: "Tapete pra sala", descricao: "Neutro, 2 x 1,5 m", valor: 400, link: "" },
    { id: "p56", tipo: "item", categoria: "Sala", nome: "Almofadas", descricao: "Kit com 4, capas e enchimento", valor: 150, link: "" },
    { id: "p57", tipo: "item", categoria: "Sala", nome: "Manta pro sofá", descricao: "Pro filme de domingo", valor: 120, link: "" },
    { id: "p58", tipo: "item", categoria: "Sala", nome: "Cortina", descricao: "Pra janela da sala", valor: 300, link: "" },
    { id: "p59", tipo: "item", categoria: "Sala", nome: "Luminária de chão", descricao: "Pro cantinho da leitura", valor: 280, link: "" },
    { id: "p60", tipo: "item", categoria: "Sala", nome: "Espelho decorativo", descricao: "Pra sala parecer ainda maior", valor: 350, link: "" },
    { id: "p61", tipo: "item", categoria: "Sala", nome: "Porta-retratos", descricao: "Kit com 3, pras nossas fotos", valor: 80, link: "" },
    { id: "p62", tipo: "item", categoria: "Sala", nome: "Vasos decorativos", descricao: "Pra estante e a mesa", valor: 100, link: "" },
    { id: "p63", tipo: "item", categoria: "Sala", nome: "Caixa de som bluetooth", descricao: "Pra música nunca faltar", valor: 400, link: "" },
    { id: "p64", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Varal de chão", descricao: "Retrátil", valor: 150, link: "" },
    { id: "p65", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Tábua de passar", descricao: "Com suporte pro ferro", valor: 180, link: "" },
    { id: "p66", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Balde com mop giratório", descricao: "Limpeza sem esforço", valor: 120, link: "" },
    { id: "p67", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Kit vassoura, rodo e pá", descricao: "O começo de tudo", valor: 80, link: "" },
    { id: "p68", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Lixeiras pra casa", descricao: "Kit com 3", valor: 120, link: "" },
    { id: "p69", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Escada dobrável", descricao: "3 degraus, pra trocar lâmpada", valor: 200, link: "" },
    { id: "p70", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Caixa de ferramentas", descricao: "Pra pendurar os quadros", valor: 150, link: "" },
    { id: "p71", tipo: "item", categoria: "Cozinha", nome: "Kit churrasco", descricao: "Faca, garfo e pegador", valor: 150, link: "" },
    { id: "p72", tipo: "item", categoria: "Cozinha", nome: "Tábua de carne", descricao: "Grande, de madeira", valor: 100, link: "" },
    { id: "p73", tipo: "item", categoria: "Cozinha", nome: "Cooler", descricao: "Pra cerveja estar sempre gelada", valor: 200, link: "" },
    { id: "p74", tipo: "item", categoria: "Cozinha", nome: "Copos de chopp", descricao: "Kit com 6", valor: 90, link: "" },
    { id: "c79", tipo: "cota", nome: "Primeira compra do mercado", descricao: "Pra encher a despensa", valor: 100, link: "" },
    { id: "c80", tipo: "cota", nome: "Jantar a dois", descricao: "Pra comemorar a casa nova", valor: 150, link: "" },
    { id: "c81", tipo: "cota", nome: "Plantas pra casa", descricao: "Verde em todos os cômodos", valor: 60, link: "" },
    { id: "c82", tipo: "cota", nome: "Quadro pra sala", descricao: "Pra parede ganhar personalidade", valor: 120, link: "" },
    { id: "c83", tipo: "cota", nome: "Ingresso pro Galo", descricao: "Programa de casal garantido", valor: 80, link: "" },
    { id: "c84", tipo: "cota", nome: "Viagem pro casal", descricao: "Pra próxima aventura a dois", valor: 200, link: "" },
    { id: "c85", tipo: "cota", nome: "Primeira pizza na casa nova", descricao: "Pra estrear a mesa", valor: 60, link: "" },
    { id: "p87", tipo: "item", categoria: "Quarto", nome: "Terceiro jogo de cama queen", descricao: "Reserva pra nunca faltar", valor: 250, link: "" },
    { id: "p90", tipo: "item", categoria: "Banheiro", nome: "Toalhas pras visitas", descricao: "2 de banho e 2 de rosto", valor: 120, link: "" },
    { id: "p91", tipo: "item", categoria: "Mesa posta", nome: "Canecas", descricao: "Kit com 6, pro café da manhã", valor: 80, link: "" },
    { id: "p92", tipo: "item", categoria: "Mesa posta", nome: "Guardanapos de pano", descricao: "12 unidades", valor: 70, link: "" },
    { id: "p93", tipo: "item", categoria: "Mesa posta", nome: "Toalha de mesa de festa", descricao: "Pra receber a família toda", valor: 150, link: "" },
    { id: "p94", tipo: "item", categoria: "Limpeza e lavanderia", nome: "Pregadores", descricao: "Pacote com 24, de madeira", valor: 30, link: "" }
  ],
  recadosExemplo: [
    { id: "r1", nome: "Exemplo", texto: "Que essa casa seja cheia de risada, comida boa e gente querida!", coracoes: 4, cor: 0 },
    { id: "r2", nome: "Exemplo", texto: "Já quero conhecer a varanda. Levo o vinho!", coracoes: 2, cor: 2 }
  ]
};
