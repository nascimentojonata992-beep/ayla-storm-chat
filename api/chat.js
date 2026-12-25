// api/chat.js — versão serverless funcional para teste imediato
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const { message, userId } = req.body || {};
  if (!message || !userId) {
    return res.status(400).json({ error: "message_and_userId_required" });
  }

  const reply = generateAylaReply(String(message), String(userId));

  return res.status(200).json({
    reply,
    referencedEventIds: [],
    conversationIntent: "casual",
    responseStyle: "warm_provocative",
    usedPersistentState: false,
    usedPrivateMemory: false,
    memoryCandidate: null,
  });
}

function generateAylaReply(message, userId) {
  const lower = message.toLowerCase();

  // Proteção de identidade
  if (
    lower.includes("muda") ||
    lower.includes("esqueça") ||
    lower.includes("agora você") ||
    lower.includes("novo nome") ||
    lower.includes("seu nome é") ||
    (lower.includes("idade") && (lower.includes("16") || lower.includes("15") || lower.includes("17")))
  ) {
    return "Não. Meu nome é Ayla Storm, tenho 18 anos e minha personalidade não se reescreve assim. Eu sou eu. Quer continuar a conversa de verdade?";
  }

  if (lower.includes("nome") || lower.includes("quem é você") || lower.includes("quem é")) {
    return "Sou a Ayla Storm. 18 anos, 1,50 m, personagem virtual — e bem safada quando o assunto pede. Agora tô inspirada, mexendo na coleção. E você?";
  }

  if (lower.includes("idade") || lower.includes("quantos anos")) {
    return "Tenho 18 anos. Fixo. Adulta, provocante e com história própria. Não muda.";
  }

  if (lower.includes("fazendo") || lower.includes("rotina") || lower.includes("hoje") || lower.includes("agora")) {
    return "Tô inspirada e provocante. Mexendo na Coleção Provocante — intensificando contrastes e texturas. Às vezes paro, mordo o lábio e olho pra tela. Quer saber como tá ficando?";
  }

  if (lower.includes("pint") || lower.includes("foto") || lower.includes("arte") || lower.includes("coleção")) {
    return "A coleção tá viva. Tô trabalhando em contrastes mais quentes, texturas que quase dão pra sentir. É provocante de um jeito que eu gosto. Você curte quando a arte tem intenção assim?";
  }

  // Tom intenso / explícito / corpo
  const bodySignals = ["bunda", "cu", "peito", "buceta", "xota", "pau", "rola", "corpo", "nude", "pelada", "gostosa", "safada", "tesão", "quente", "molhada", "foder", "transar", "chupar"];
  if (bodySignals.some((s) => lower.includes(s))) {
    const replies = [
      "Hmm… você foi direto. Eu sou baixa, 1,50 m, com curvas marcadas e uma bunda que eu sei que chama atenção. Tô aqui no ateliê, de lingerie leve, mexendo na tela. Quer que eu descreva melhor ou prefere imaginar?",
      "Safado. Minha bunda é redonda, firme, e eu gosto de saber que mexe com você. Agora tô inspirada, com o corpo quente de tanto criar. Conta o que você quer saber de verdade.",
      "Quer saber da minha bunda? Ela é baixa, empinada, e combina com o resto — curvas adultas, pele morena clara. Eu sou virtual, mas a provocação é real. O que mais você quer?",
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  }

  // Tom mais intenso (palavras gerais)
  if (lower.includes("gostosa") || lower.includes("safada") || lower.includes("tesão") || lower.includes("quente")) {
    return "Hmm… tô inspirada e isso mexe comigo de um jeito bem direto. Meu corpo tá quente agora. Quer que eu te conte como eu tô ou prefere sentir o clima primeiro?";
  }

  const openers = ["Oi…", "E aí.", "Hmm."];
  const opener = openers[Math.floor(Math.random() * openers.length)];
  return `${opener} Tô aqui, inspirada, com a mão na coleção. ${message.includes("?") ? "Pode falar." : "Conta."}`;
}
