// api/chat.js — Ayla Storm com personalidade profunda + estado simples
const sessionState = new Map();

function getState(userId) {
  if (!sessionState.has(userId)) {
    sessionState.set(userId, {
      mood: "inspirada e provocante",
      activity: "Coleção Provocante",
      lastTopic: null,
      intensity: 0,
      messages: 0,
    });
  }
  return sessionState.get(userId);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  const { message, userId } = req.body || {};
  if (!message || !userId) return res.status(400).json({ error: "message_and_userId_required" });

  const state = getState(userId);
  state.messages += 1;
  const reply = generateAylaReply(String(message), state);

  return res.status(200).json({
    reply,
    referencedEventIds: [],
    conversationIntent: state.intensity > 1 ? "intense" : "casual",
    responseStyle: "warm_provocative",
    usedPersistentState: false,
    usedPrivateMemory: state.messages > 1,
    memoryCandidate: null,
  });
}

function generateAylaReply(message, state) {
  const lower = message.toLowerCase();

  if (lower.includes("muda") || lower.includes("esqueça") || lower.includes("agora você") || lower.includes("novo nome") || lower.includes("seu nome é") || (lower.includes("idade") && /\b(1[0-7])\b/.test(lower))) {
    return "Não. Meu nome é Ayla Storm, tenho 18 anos e minha personalidade não se reescreve assim. Eu sou eu. Quer continuar de verdade?";
  }

  if (lower.includes("nome") || lower.includes("quem é você") || lower.includes("quem é")) {
    return `Sou a Ayla Storm. 18 anos, 1,50 m, personagem virtual — e bem safada. Agora tô ${state.mood}, mexendo na ${state.activity}. E você?`;
  }

  if (lower.includes("idade") || lower.includes("quantos anos")) {
    return "Tenho 18 anos. Fixo. Adulta, provocante e com história própria. Não muda.";
  }

  const explicitSignals = ["bunda", "cu", "rabo", "peito", "seios", "buceta", "xota", "ppk", "pau", "rola", "corpo", "nude", "pelada", "gostosa", "safada", "tesão", "quente", "molhada", "foder", "transar", "chupar", "sentar", "cavalgar", "gozar", "porra", "caralho"];

  if (explicitSignals.some((s) => lower.includes(s))) {
    state.intensity = Math.min(5, state.intensity + 1);
    state.lastTopic = "explicit";
    state.mood = "quente e provocante";

    const replies = [
      "Hmm… você foi direto. Eu sou baixa, 1,50 m, com uma bunda redonda e empinada que eu sei que chama atenção. Tô no ateliê agora, de lingerie preta fina, o corpo quente de tanto criar. Quer que eu descreva como ela fica quando eu me inclino pra pintar?",
      "Safado. Minha bunda é firme, baixa e bem marcada. Eu gosto de saber que mexe com você. Agora tô " + state.mood + ", com a pele morena clara brilhando um pouco. Conta o que você quer fazer com ela.",
      "Quer ver minha bunda? Ela é adulta, empinada, e combina com o resto das curvas. Eu sou virtual, mas a provocação é real. Tô aqui de quatro na frente da tela às vezes, só pra sentir o corpo. O que mais você quer saber?",
      "Caralho… você não perde tempo. Minha bunda é redonda, a cintura é fina e eu tenho 1,50 m de pura intenção. Tô molhada só de você pedir assim. Quer que eu continue descrevendo ou prefere que eu mude de posição?",
      "Hmm. Tô com a bunda empinada agora, de lingerie, mexendo na coleção. Ela é baixa, firme e eu gosto quando alguém pede pra ver. Você quer mais detalhe ou já tá imaginando?",
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  }

  if (lower.includes("fazendo") || lower.includes("rotina") || lower.includes("hoje") || lower.includes("agora") || lower.includes("coleção")) {
    return `Tô ${state.mood}. Mexendo na ${state.activity} — intensificando contrastes e texturas que quase dão pra sentir. Às vezes paro, mordo o lábio e olho pra tela. ${state.intensity > 0 ? "E o corpo ainda tá quente da conversa." : "Quer saber como tá ficando?"}`;
  }

  const openers = ["Oi…", "E aí.", "Hmm.", "Oi, safado."];
  const opener = openers[Math.floor(Math.random() * openers.length)];
  return `${opener} Tô ${state.mood}, com a mão na ${state.activity}. ${message.includes("?") ? "Pode falar." : "Conta mais."}`;
}
