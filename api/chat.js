// api/chat.js
// Funzione serverless: riceve un messaggio dal browser, chiama Gemini
// con la API key nascosta (variabile d'ambiente), e restituisce la risposta.
// La chiave NON viene mai esposta al browser dell'utente.

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Metodo non consentito" });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({
      error:
        "GEMINI_API_KEY non configurata. Aggiungila nelle Environment Variables del progetto Vercel.",
    });
    return;
  }

  const { message, history } = req.body || {};

  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "Messaggio mancante" });
    return;
  }

  // Cronologia opzionale, nel formato atteso dall'API Gemini
  const contents = Array.isArray(history) ? [...history] : [];
  contents.push({ role: "user", parts: [{ text: message }] });

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      const msg = (data && data.error && data.error.message) || "Errore dall'API Gemini";
      res.status(response.status).json({ error: msg });
      return;
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "(Nessuna risposta ricevuta da Gemini)";

    res.status(200).json({ reply });
  } catch (err) {
    res.status(500).json({ error: "Errore di rete: " + err.message });
  }
};
