# VERSION: 20261226.211822

# Architettura SMATickets

## Panoramica
Applicazione per la distribuzione di biglietti teatrali su **Cloudflare Pages + Functions + D1 (SQLite)**.

## Componenti

| Componente | Percorso | Responsabilità |
|------------|----------|----------------|
| Frontend statico | `public/` | Pagine HTML, CSS, JS lato client |
| Stile condiviso | `public/css/layout.css` | Colori e layout dell'applicazione |
| API REST | `functions/api/*.js` | Un file per endpoint (serverless Functions) |
| Middleware sessione | `functions/_middleware.js` | Verifica cookie di sessione sulle rotte protette |
| Database | `schema.sql`, `migrations/` | D1 SQLite: tabelle `tickets` e `locks` |
| Dati statici | `data/seats.json` | Matrice posti a sedere (5×10) |
| Email abilitate | `data/allowed_emails.json` | Lista email ammesse al backend |
| Template SMTP | `data/smtp.json` | Esempio configurazione SMTP (non usare per credenziali reali) |

## Flusso dati principale

```
Utente sceglie posto (seats.html)
        │
        ▼
GET /api/seats  →  matrice posti (0 libera, 1 bloccata, 2 occupata)
        │
        ├─ POST /api/lock  →  blocca posto per 15 minuti (tabella locks)
        │
        ▼
POST /api/book  (checkout con nome, cognome, email, telefono)
        │
        ├─ scrive tabella tickets (status='reserved', qr_code=ticket_number)
        │
        ▼
Prenotazione completata
        │
        ├─ Backend (backend.html, login richiesto)
        │   ├─ GET /api/tickets     → elenco biglietti
        │   ├─ matrice occupati/liberi/in selezione
        │   ├─ POST /api/reserve    → prenota da backend
        │   ├─ DELETE /api/book     → annulla prenotazione
        │   ├─ POST /api/send-email → prepara invio email prenotazione
        │   ├─ POST /api/checkin    → check-in biglietto tramite QR
        │   └─ GET /api/verify?qr=  → verifica biglietto
        │
        ▼
Evento teatro → check-in biglietti all'ingresso
```

## Endpoint API

| Metodo | Path | Descrizione | Autenticazione |
|--------|------|-------------|----------------|
| GET | `/api/seats` | Matrice posti | No |
| POST | `/api/lock` | Blocca posto 15 min | No |
| POST | `/api/release` | Rilassa posto bloccato | Backend |
| POST | `/api/reserve` | Prenota posto | Backend |
| POST/DELETE | `/api/book` | Checkout pubblico / annulla | No / Backend |
| GET | `/api/tickets` | Elenco biglietti | Backend |
| POST | `/api/checkin` | Check-in biglietto QR | Backend |
| GET | `/api/verify` | Verifica biglietto via `?qr=` | No |
| POST | `/api/send-email` | Prepara email prenotazione | Backend |
| POST | `/api/login` | Login (sviluppo / Google) | No |
| GET | `/api/callback` | Callback Google OAuth | No |
| POST | `/api/logout` | Logout | No |
| GET | `/api/me` | Utente in sessione | No |
| GET | `/api/allowed-emails` | Lista email abilitate | No |

## Sicurezza e credenziali
- **Tutti i token, password e chiavi API vanno esclusivamente in variabili d'ambiente** su Cloudflare Pages (Settings > Environment variables).
- Esempio variabili: `SMTP_SERVER`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `GOOGLE_CLIENT_ID`.
- Il file `data/smtp.json` è solo un template; non contiene e non deve contenere credenziali reali.
- Il cookie di sessione usa `HttpOnly; SameSite=Lax`.
- I token di accesso (GitHub, Cloudflare) vanno salvati in file locali non tracciati: `TOKEN.md` e `CLOUDFLARE.md` (già in `.gitignore`). Non pusharli mai su GitHub.

## Database D1
Tabelle:
- `tickets`: id, ticket_number, seat_row, seat_col, name, surname, email, phone, status, qr_code, created_at, checked_in_at
- `locks`: seat_row, seat_col, locked_until (scadenza blocco 15 minuti)

## Versioning
Ogni file del progetto contiene una riga con la versione nel formato `<anno><mese><giorno>.<ora><minuto><secondo>`. Versione corrente: `20261226.211822`.
