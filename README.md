# Chatbot Gemini per Xeneon Edge

Widget chat minimale che gira su Vercel (gratis) e chiama l'API di Gemini,
pensato per essere incorporato nel widget iFrame di iCUE.

## Come pubblicarlo

1. Crea un nuovo repository su GitHub (es. `gemini-widget`) e carica **tutti**
   i file di questa cartella (`index.html`, `api/chat.js`, questo `README.md`)
   mantenendo la stessa struttura di cartelle.

2. Vai su [vercel.com](https://vercel.com), accedi con GitHub, clicca
   **Add New Project** e seleziona il repository appena creato. Lascia le
   impostazioni di build predefinite (non serve configurare nulla).

3. Prima di fare il deploy (o subito dopo, dalle impostazioni del progetto),
   vai su **Settings → Environment Variables** e aggiungi:

   - **Name:** `GEMINI_API_KEY`
   - **Value:** la tua chiave presa da https://aistudio.google.com

4. Fai (o rifai) il deploy. Vercel ti darà un URL tipo
   `https://gemini-widget-tuonome.vercel.app`.

5. Apri quell'URL nel browser e verifica che la chat funzioni.

6. In iCUE: XENEON EDGE → Widgets → "+" → iFrame → incolla l'URL del punto 4.

## Note

- La chiave API resta sul server (variabile d'ambiente), non è mai visibile
  nel codice del sito né nel browser.
- Il modello usato è `gemini-2.0-flash`. Puoi cambiarlo modificando la riga
  corrispondente in `api/chat.js` se vuoi usare un altro modello Gemini.
- La cronologia della conversazione vive solo in memoria nel browser: se
  ricarichi la pagina (o il widget si aggiorna), la chat riparte da zero.
