// Tudo que você edita no dia a dia da loja está neste arquivo.

const LOJA = {
  // Número com DDI e DDD, só dígitos. Ex.: "5511999999999".
  // Vazio: o cliente copia o pedido em vez de abrir o WhatsApp.
  whatsapp: "",
  // Mude para false quando preços, medidas e materiais forem os reais.
  demonstracao: true,
};

const CORES = {
  preto: { nome: "Preto", hex: "#17171a" },
  osso: { nome: "Osso", hex: "#efe8dc" },
  pasto: { nome: "Verde pasto", hex: "#2c6340" },
  vinho: { nome: "Vinho", hex: "#6b1a2b" },
};

const PASSAGENS = {
  joao129: { ref: "João 1:29", texto: "Eis o Cordeiro de Deus, que tira o pecado do mundo.",
    nota: "João Batista diz isso ao ver Jesus chegando. É desta frase que vem o nome Agnus, cordeiro em latim." },
  lucas154: { ref: "Lucas 15:4", texto: "Que homem dentre vós, tendo cem ovelhas, e perdendo uma delas, não deixa no deserto as noventa e nove, e não vai após a perdida até que venha a achá-la?",
    nota: "Jesus conta esta parábola a quem reclamava que ele recebia pecadores e comia com eles." },
  joao1011: { ref: "João 10:11", texto: "Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas.",
    nota: "Jesus se compara ao empregado, que foge quando vê o lobo. O pastor fica." },
  salmo231: { ref: "Salmo 23:1", texto: "O Senhor é o meu pastor, nada me faltará.",
    nota: "Salmo de Davi, que cuidou de ovelhas antes de ser rei." },
  mateus1128: { ref: "Mateus 11:28", texto: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    nota: "Um convite de Jesus, feito a qualquer pessoa cansada." },
};

// preco em centavos. Imagem de cada cor: img/<id>-<cor>.webp
const PRODUTOS = [
  { id: "camiseta-cordeiro", nome: "Camiseta Cordeiro", tipo: "Camisetas", preco: 12990, cores: ["preto", "osso", "pasto"], passagem: "joao129",
    descricao: "O cordeiro do nosso símbolo no peito, sem mais nada. Quem perguntar o que é vai ouvir João 1:29." },
  { id: "moletom-agnus-club", nome: "Moletom Agnus Club", tipo: "Moletons", preco: 24990, cores: ["preto", "pasto"], passagem: "joao129",
    descricao: "Canguru com capuz e o nome em arco no peito." },
  { id: "camiseta-noventa-e-nove", nome: "Camiseta Noventa e Nove", tipo: "Camisetas", preco: 13990, cores: ["pasto", "preto"], passagem: "lucas154",
    descricao: "Noventa e nove cordeiros e um espaço vazio no rebanho. O que falta está logo abaixo, maior que os outros." },
  { id: "bone-cordeiro", nome: "Boné Cordeiro", tipo: "Acessórios", preco: 8990, cores: ["preto", "pasto"], passagem: "joao129",
    descricao: "Boné de aba curva com o cordeiro na frente." },
  { id: "camiseta-bom-pastor", nome: "Camiseta Bom Pastor", tipo: "Camisetas", preco: 12990, cores: ["vinho", "osso"], passagem: "joao1011",
    descricao: "Três palavras do evangelho de João, em letra grande." },
  { id: "ecobag-nada-me-faltara", nome: "Ecobag Nada Me Faltará", tipo: "Acessórios", preco: 5990, cores: ["osso", "preto"], passagem: "salmo231",
    descricao: "Para a feira, a faculdade e o culto. O Salmo 23 vai junto." },
  { id: "moletom-cordeiro", nome: "Moletom Cordeiro", tipo: "Moletons", preco: 24990, cores: ["osso", "vinho"], passagem: "salmo231",
    descricao: "Canguru com capuz e o cordeiro no peito, para os dias frios." },
  { id: "camiseta-agnus-club", nome: "Camiseta Agnus Club", tipo: "Camisetas", preco: 12990, cores: ["osso", "preto", "vinho"], passagem: "mateus1128",
    descricao: "O nome do clube em arco. A entrada é aberta a todos." },
  { id: "bone-agnus-club", nome: "Boné Agnus Club", tipo: "Acessórios", preco: 8990, cores: ["osso", "vinho"], passagem: "mateus1128",
    descricao: "Boné de aba curva com o nome em arco na frente." },
];

// Largura x comprimento, em cm.
const MEDIDAS = {
  Camisetas: { P: [54, 70], M: [57, 73], G: [60, 76], GG: [63, 79] },
  Moletons: { P: [56, 67], M: [59, 70], G: [62, 73], GG: [65, 76] },
};
