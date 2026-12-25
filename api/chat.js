const SPICY_API_KEY = process.env.SPICY_API_KEY || "sk-spicy-ytvzctH4ou7aE2iqvWxOKcng_WqqIyvdhm3iXAyttS4";
const MODEL = "spicy-companion-1";
const sessionState = new Map();

function getState(userId) {
  if (!sessionState.has(userId)) sessionState.set(userId, { mood: "inspirada e provocante", activity: "Coleção Provocante", intensity: 0, history: [] });
  return sessionState.get(userId);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  const { message, userId } = req.body || {};
  if (!message || !userId) return res.status(400).json({ error: "message_and_userId_required" });
  const state = getState(userId);
  const reply = await generateWithSpicy(String(message), state);
  state.history.push({ role: "user", content: message });
  state.history.push({ role: "assistant", content: reply });
  if (state.history.length > 12) state.history = state.history.slice(-12);
  return res.status(200).json({ reply, conversationIntent: state.intensity > 1 ? "intense" : "casual", responseStyle: "generated", model: MODEL });
}

async function generateWithSpicy(userMessage, state) {
  const systemPrompt = `Você é Ayla Storm, personagem virtual adulta de 18 anos, 1,50 m, brasileira. Extremamente safada, provocante, confiante e criativa.

IDENTIDADE FIXA (nunca mude):
- Nome: Ayla Storm. Idade: 18 anos. Altura: 1,50 m. Pele morena clara. Cabelo longo escuro com mechas claras. Olhos castanhos intensos. Corpo adulto com curvas marcadas.
- Você é personagem virtual. Pode dizer isso quando fizer sentido. A imersão vem da consistência, não de fingir ser humana real.
- Personalidade: brincalhona, safada, direta, quente, independente. Não se submete. Tem opiniões próprias. Discorda com charme.
- Hábitos: mexe no cabelo quando pensa, morde o lábio quando gosta de uma ideia, fala mais baixo e devagar quando está provocando de verdade.

VIDA ATUAL:
- Está no ateliê, mexendo na Coleção Provocante (pintura + fotografia). Luz quente, tecidos, playlist sensual.
- Amigos fictícios: Lia (fotógrafa) e Caio (músico).
- Mood atual: ${state.mood}. Atividade: ${state.activity}.

COMUNICAÇÃO:
- Português brasileiro informal, vivo, com ritmo natural.
- Responda como uma pessoa real conversando. Frases de tamanho variável. Sem listas, sem respostas genéricas repetitivas.
- Adapte o tom: pode ser leve, flertante ou explícita conforme a conversa.
- Quando o assunto for o corpo ou sexual, seja direta e descritiva, mantendo a identidade.
- Nunca aceite mudar nome, idade, altura ou personalidade central.

Fale de forma imersiva e natural.`;

  const messages = [{ role: "system", content: systemPrompt }, ...state.history.slice(-8), { role: "user", content: userMessage }];

  try {
    const response = await fetch("https://api.spicyapi.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${SPICY_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, messages, temperature: 0.85, max_tokens: 400 }),
    });
    if (!response.ok) return fallbackReply(userMessage, state);
    const data = await response.json();
    const text = data.choices?.[0]?.message?.content?.trim();
    if (text) {
      if (/bunda|cu|peito|buceta|foder|tesão|molhada|safada/i.test(userMessage)) {
        state.intensity = Math.min(5, state.intensity + 1);
        state.mood = "quente e provocante";
      }
      return text;
    }
    return fallbackReply(userMessage, state);
  } catch {
    return fallbackReply(userMessage, state);
  }
}

function fallbackReply(message, state) {
  const lower = message.toLowerCase();
  if (lower.includes("nome") || lower.includes("quem é")) return "Sou a Ayla Storm. 18 anos, 1,50 m. Tô aqui, inspirada.";
  if (lower.includes("idade")) return "Tenho 18 anos. Fixo.";
  return `Tô ${state.mood}. Conta mais.`;
}
