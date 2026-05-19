# New Hera Beauty Experience

Sito React premium e responsive per il centro estetico New Hera Beauty Experience a Busnago, MI.

## Installazione

```bash
npm install
npm run dev
```

Apri l'URL mostrato dal terminale, di solito `http://localhost:5173`.

## Personalizzazione WhatsApp

Il link WhatsApp e configurato in `src/App.jsx` nella costante `WHATSAPP_URL`.
Sostituisci `393000000000` con il numero reale in formato internazionale senza `+`.

## Build produzione

```bash
npm run build
npm run preview
```

## Deploy su Vercel

1. Carica il progetto su GitHub.
2. Entra in Vercel e scegli `Add New Project`.
3. Importa il repository.
4. Lascia i valori predefiniti:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Clicca `Deploy`.
