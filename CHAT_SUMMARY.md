# VERSION: 20261226.215147

# Sommario della sessione di sviluppo - SMATickets

## Obiettivo
Costruire un'applicazione per la distribuzione di biglietti teatrali su **Cloudflare Pages + Functions + D1 (SQLite)**, con repository su GitHub (`LoryMagnone11/cobar`) e deploy automatico da Pages.

## Nome e versioni
- Nome app: `SMATickets`
- Nome database D1: `smatickets`
- `database_id` D1: `686fc6b5-3a0b-4e6d-adb9-71c3ccdf1cf1`
- Versione usata in ogni file: `20261226.215147` (formato `<anno><mese><giorno>.<ora><minuto><secondo>`)

## Struttura del progetto
```
cobar/
├── wrangler.toml              # Config Cloudflare: binding DB, Pages, Functions
├── package.json               # Dipendenze (wrangler)
├── .gitignore                 # Esclude node_modules, .wrangler, dev.vars, .dist, .build
├── schema.sql                 # Schema D1 (tabelle tickets e locks)
├── migrations/0001_initial.sql# Migration iniziale
├── README.md                  # Descrizione progetto
├── INSTALLATION.md            # Procedura installazione e deploy
├── ARCHITECTURE.md            # Schematizzazione logica e flusso dati
├── CHAT_SUMMARY.md            # Questo file
├── data/
│   ├── seats.json             # Matrice posti 5x10
│   ├── allowed_emails.json    # Email abilitate al backend
│   └── smtp.json              # Template configurazione SMTP (no credenziali reali)
├── public/
│   ├── index.html             # Home
│   ├── seats.html             # Scelta posto utente
│   ├── checkout.html          # Checkout con dati personali
│   ├── backend.html           # Backend gestione posti e biglietti
│   ├── css/layout.css         # Stile condiviso (colori, layout)
│   └── js/
│       ├── seats.js           # Logica frontend scelta posto
│       └── backend.js         # Logica frontend backend
└── functions/
    ├── _middleware.js         # Middleware sessione (cookie)
    └── api/
        ├── seats.js           # GET matrice posti
        ├── lock.js            # POST blocca posto 15 min
        ├── release.js         # POST rilassa posto
        ├── reserve.js         # POST prenota posto (backend)
        ├── book.js            # POST checkout pubblico / DELETE annulla
        ├── tickets.js         # GET elenco biglietti
        ├── checkin.js         # POST check-in biglietto QR
        ├── verify.js          # GET verifica biglietto ?qr=
        ├── send-email.js      # POST prepara invio email prenotazione
        ├── login.js           # POST login sviluppo / redirect Google OAuth
        ├── callback.js        # GET callback Google OAuth
        ├── logout.js          # POST logout
        ├── me.js              # GET utente in sessione
        └── allowed-emails.js  # GET email abilitate
```

## Endpoint API principali
| Metodo | Path | Descrizione |
|--------|------|-------------|
| GET | `/api/seats` | Matrice posti (0 libera, 1 bloccata, 2 occupata) |
| POST | `/api/lock` | Blocca posto per 15 minuti |
| POST | `/api/release` | Rilassa posto bloccato |
| POST | `/api/reserve` | Prenota posto (backend) |
| POST/DELETE | `/api/book` | Checkout pubblico / annulla prenotazione |
| GET | `/api/tickets` | Elenco biglietti |
| POST | `/api/checkin` | Check-in biglietto tramite QR |
| GET | `/api/verify` | Verifica biglietto tramite `?qr=` |
| POST | `/api/send-email` | Prepara dati per invio email prenotazione |
| POST | `/api/login` | Login (sviluppo) o redirect Google OAuth |
| GET | `/api/callback` | Callback Google OAuth |
| POST | `/api/logout` | Logout |
| GET | `/api/me` | Utente in sessione |
| GET | `/api/allowed-emails` | Email abilitate al backend |

## Database D1
Tabelle:
- `tickets`: id, ticket_number, seat_row, seat_col, name, surname, email, phone, status, qr_code, created_at, checked_in_at
- `locks`: seat_row, seat_col, locked_until (scadenza blocco 15 minuti)

## Sicurezza
- Tutti i token, password e chiavi API vanno esclusivamente in variabili d'ambiente (Cloudflare Pages > Environment variables o `.dev.vars` locale).
- Variabili richieste: `GOOGLE_CLIENT_ID`, `SMTP_SERVER`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `EVENT_TITLE`, `EVENT_DATE`.
- Il file `data/smtp.json` è solo un template; non contiene credenziali reali.
- Cookie di sessione: `HttpOnly; SameSite=Lax`.
- Token GitHub rimosso dall'URL remoto dopo il push.

## Repository GitHub
- URL: `https://github.com/LoryMagnone11/cobar`
- Branch: `main`
- Ultimo commit: `b8ec2dd` — *aggiorna database_id D1 e versioni v20261226.215147*

## Passi mancanti per il deploy completo
1. `npx wrangler d1 create smatickets` (se non già fatto) e aggiornare `database_id` in `wrangler.toml`
2. `npx wrangler d1 execute smatickets --file=./schema.sql`
3. Impostare variabili d'ambiente su Cloudflare Pages
4. Collegare repository GitHub a Cloudflare Pages
5. Configurare Google OAuth (Client ID + redirect URI)
6. Implementare invio email reale in `send-email.js` (SMTP o provider esterno)
7. Test end-to-end in produzione

## File aggiornati durante la sessione
Tutti i file del progetto contengono la riga di versione `20261226.215147`.
