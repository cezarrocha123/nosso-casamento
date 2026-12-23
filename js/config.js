/* =========================================================
   CONFIGURAÇÃO DO SITE — edite só este arquivo
   ========================================================= */
window.CONFIG = {
  noivo1: "Cezar",
  noivo2: "Liriel",
  // Data e hora da cerimônia no horário de Natal (o -03:00 no fim é o fuso; não apague)
  data: "2027-11-06T11:00-03:00",
  cidade: "Natal / RN",
  // Duração do evento na agenda dos convidados (horas, contando cerimônia + festa)
  duracaoHoras: 7,
  // Foto de capa (coloque o arquivo na pasta img/). Deixe "" para usar o fundo padrão.
  fotoCapa: "",

  frase: "",

  historia: [
    "Nos conhecemos na Comunidade Católica Shalom e, de maneira muito tranquila e rápida, construímos uma amizade leve, com muitas partilhas no dia a dia e conhecendo um ao outro.",
    "Foi no desejo crescente de cuidar um do outro que floresceu um amor tranquilo, firmado na vida de oração. E é com esse mesmo desejo, que gera paz e felicidade, que caminhamos rumo ao altar.",
    "Por isso queremos contar com a sua presença, que é indispensável neste momento tão especial para nós.",
  ],
  // Foto da seção "Nossa história" (pasta img/). Deixe "" para não mostrar.
  historiaFoto: "img/nossa-historia.jpg",

  cerimonia: {
    nome: "Paróquia São Francisco de Assis",
    horario: "11h00",
    endereco: "R. Maracanã, s/n — Pitimbu, Natal/RN",
    // Busca usada nos botões de Google Maps e Waze
    mapa: "Paróquia São Francisco de Assis, R. Maracanã, Pitimbu, Natal - RN",
  },
  festa: {
    nome: "Espaço de Eventos Exemplo",
    horario: "13h00",
    endereco: "Av. Exemplo, 456 — Bairro, Natal/RN",
  },

  dressCode: {
    titulo: "Esporte fino",
    texto: "Sugerimos tons claros e tecidos leves. Por favor, evite branco 🙂",
  },

  hospedagem: [
    { nome: "Hotel Exemplo", detalhe: "A 5 min da festa", link: "" },
  ],

  // Prazo para confirmar presença (texto livre)
  prazoRSVP: "31 de março de 2027",
  maxAcompanhantes: 4,

  // URL do Google Apps Script (veja o README). Sem ela, o formulário fica em modo de teste.
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbwwvB2Ef_PzOPOL0GWMsTtVM4EQ9QPMcNW-V7pEfYixK7LkoMDLzD3rbWZfmJqZzUgS/exec",

  /* ---------- PIX (presentes caem direto na sua conta, sem taxa) ---------- */
  pix: {
    chave: "lirielandrade1@gmail.com",   // CPF, e-mail, telefone (+5584...) ou chave aleatória
    nomeRecebedor: "LIRIEL ANDRADE",  // como aparece no banco (até 25 letras)
    cidade: "NATAL",
  },

  presentes: [
    { nome: "Aquisição do imóvel", valor: 1000, emoji: "🏡", descricao: "Estamos somando esforços para realizar o sonho do nosso primeiro lar." },
    { nome: "Almoço garantido em casa", valor: 100, emoji: "🍲", descricao: "Para abastecer a despensa e garantir panelas cheias nas primeiras semanas de casados!" },
    { nome: "Patrocine um jantar sem lavar louça", valor: 150, emoji: "🍷", descricao: "Para bancar aquele merecido jantar e nos livrar da pia cheia no fim de semana." },
    { nome: "Corte de cabelo do noivo", valor: 40, emoji: "💈", descricao: "Para o noivo chegar alinhado no grande dia!" },
    { nome: "Lua de mel", valor: 500, emoji: "🏝️", descricao: "Uma ajudinha para aproveitarmos ao máximo a nossa primeira viagem como casados!" },
    { nome: "Cota para sobreviver ao primeiro mês", valor: 200, emoji: "🐷", descricao: "Aquela ajudinha abençoada para darmos conta dos primeiros boletos e imprevistos da vida a dois." },
    { nome: "Remédio Naramig para a Liriel", valor: 60, emoji: "💊", descricao: "Para a Liriel aproveitar a festa e a lua de mel sem enxaqueca!" },
    { nome: "Placa de vídeo para o Cezar", valor: 2500, imagem: "img/placa-de-video.svg", descricao: "Para o Cezar poder jogar depois do casamento!" },
  ],
};
