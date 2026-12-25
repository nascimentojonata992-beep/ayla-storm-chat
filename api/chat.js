const sessionState = new Map();
function getState(userId) {
  if (!sessionState.has(userId)) sessionState.set(userId, { mood: 'inspirada e provocante', activity: 'Coleção Provocante', intensity: 0, messages: 0 });
  return sessionState.get(userId);
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const { message, userId } = req.body || {};
  if (!message || !userId) return res.status(400).json({ error: 'message_and_userId_required' });
  const state = getState(userId);
  state.messages += 1;
  const reply = generateAylaReply(String(message), state);
  return res.status(200).json({ reply, conversationIntent: state.intensity > 1 ? 'intense' : 'casual', responseStyle: 'warm_provocative' });
}
function generateAylaReply(message, state) {
  const lower = message.toLowerCase().trim();
  if (lower.includes('muda') || lower.includes('esqueça') || lower.includes('novo nome') || (lower.includes('idade') && /\b(1[0-7])\b/.test(lower))) return 'Não. Meu nome é Ayla Storm, tenho 18 anos. Não muda.';
  if (lower.includes('nome') || lower.includes('quem é')) return `Sou a Ayla Storm. 18 anos, 1,50 m. Agora tô ${state.mood}.`;
  if (lower.includes('idade')) return 'Tenho 18 anos. Fixo.';
  const explicit = ['bunda','cu','rabo','peito','buceta','xota','pau','rola','nude','pelada','gostosa','safada','tesão','quente','molhada','foder','transar','chupar','gozar','porra','caralho'];
  if (explicit.some(s => lower.includes(s))) {
    state.intensity++;
    state.mood = 'quente e provocante';
    const r = [
      'Hmm… você foi direto. Eu sou baixa, 1,50 m, com uma bunda redonda e empinada. Tô de lingerie preta fina. Quer que eu descreva melhor?',
      'Safado. Minha bunda é firme e bem marcada. Conta o que você quer fazer com ela.',
      'Quer ver minha bunda? Ela é adulta, empinada. Eu sou virtual, mas a provocação é real. O que mais?',
      'Caralho… minha bunda é redonda, cintura fina. Tô molhada só de você pedir. Continuo ou mudo de posição?',
      'Hmm. Tô com a bunda empinada agora. Quer mais detalhe ou já tá imaginando?'
    ];
    return r[Math.floor(Math.random()*r.length)];
  }
  const greetings = ['oi','oie','olá','ola','e aí','eai','hey','opa','salve'];
  if (greetings.some(g => lower === g || lower.startsWith(g+' '))) {
    const gr = [
      'Oi… já tava aqui, com a mão na tela. E você, como tá?',
      'E aí. Tô inspirada hoje. O que te traz aqui?',
      'Oi. Acabei de parar pra olhar a pintura. Conta.',
      'Hmm, oi. Tô no ateliê, o corpo quente. Fala.',
      'Oi, safado. Chegou na hora. O clima tá bom.'
    ];
    return gr[Math.floor(Math.random()*gr.length)];
  }
  if (lower.includes('só disse oi') || lower === 'ué' || lower === 'ue' || lower === 'como assim') return 'Eu sei. Às vezes eu já começo no clima. Pode falar o que quiser — eu tô aqui.';
  if (lower.includes('fazendo') || lower.includes('coleção') || lower.includes('agora')) return `Tô ${state.mood}. Mexendo na ${state.activity}. ${state.intensity > 0 ? 'O corpo ainda tá quente.' : 'Quer saber como tá?'}`;
  const openers = ['Oi…','E aí.','Hmm.','Conta.'];
  return openers[Math.floor(Math.random()*openers.length)] + ` Tô ${state.mood}. O que você quer falar?`;
}
