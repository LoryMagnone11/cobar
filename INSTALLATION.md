# VERSION: 20261226.214934

# Installazione SMATickets

## Prerequisiti
- [Node.js](https://nodejs.org/)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (`npm install -g wrangler`)
- Account Cloudflare con accesso a **Pages** e **D1**

## 1. Clona il repository
```bash
git clone <tuo-repo>
cd cobar
npm install
```

## 2. Crea il database D1
```bash
npx wrangler d1 create smatickets
```
Copia il `database_id` stampato in `wrangler.toml` al campo `database_id` della sezione `[[d1_databases]]`.

## 3. Applica lo schema
```bash
npx wrangler d1 execute smatickets --file=./schema.sql
```
(oppure usa le migration in `migrations/0001_initial.sql`)

## 4. Variabili d'ambiente
Nel file `.dev.vars` (locale) o nelle impostazioni di Cloudflare Pages imposta:
- `GOOGLE_CLIENT_ID` = tuo Client ID Google Cloud Console (per il login backend)
- `EVENT_TITLE` e `EVENT_DATE` (già in `wrangler.toml`, sovrascrivibili)
- `SMTP_SERVER`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` = credenziali SMTP per l'invio delle email di prenotazione

> **Nota sicurezza:** tutti i token, le password e le chiavi API vanno inseriti **esclusivamente in variabili d'ambiente** su Cloudflare Pages (Settings > Environment variables) o in `.dev.vars` in locale. Non committare mai credenziali reali nel repository. Il file `data/smtp.json` è solo un template di riferimento.
>
> I token di accesso (GitHub, Cloudflare) vanno salvati in file locali non tracciati: `TOKEN.md` e `CLOUDFLARE.md` (già in `.gitignore`). Non pusharli mai su GitHub.

## 5. Avvio in locale
```bash
npx wrangler pages dev .
```
App su `http://localhost:5173` (o porta indicata da Wrangler).

## 6. Deploy su Cloudflare Pages (agganciato a GitHub)
```bash
git add .
git commit -m "release"
git push origin main
```
Connetti il repository a Cloudflare Pages; il build usa `functions/` e `public/`.

## Versione
`20261226.214934` (presente in ogni file del progetto).
