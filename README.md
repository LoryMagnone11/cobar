# VERSION: 20261221.222021

# smatichetti

Applicazione per la distribuzione di biglietti teatrali su **Cloudflare Pages + Functions + D1 (SQLite)**.

## Architettura
- **Frontend**: file statici in `public/` serviti da Cloudflare Pages.
- **API REST**: una funzione per endpoint in `functions/api/`.
- **Database**: Cloudflare D1 (SQLite) tramite binding `DB` in `wrangler.toml`.
- **Posti**: matrice definita in `data/seats.json`; blocchi temporanei (15 min) e prenotazioni in D1.
- **Backend**: login con autenticazione Google (placeholder) e email abilitate in `data/allowed_emails.json`.
- **SMTP**: configurazione template in `data/smtp.json`; credenziali reali solo in variabili d'ambiente (`SMTP_SERVER`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`).

## Documentazione
- `ARCHITECTURE.md` — logica e schematizzazione del progetto
- `INSTALLATION.md` — procedura di installazione e deploy

## Endpoint principali
| Metodo | Path | Descrizione |
|--------|------|-------------|
| GET | `/api/seats` | Matrice posti (0 libera, 1 bloccata, 2 occupata) |
| POST | `/api/lock` | Blocca un posto per 15 minuti |
| POST | `/api/release` | Rilassa un posto bloccato |
| POST | `/api/reserve` | Prenota un posto (backend) |
| POST/DELETE | `/api/book` | Checkout pubblico / annulla prenotazione |
| GET | `/api/tickets` | Elenco biglietti |
| POST | `/api/checkin` | Check-in biglietto tramite QR |
| GET | `/api/verify` | Verifica biglietto tramite parametro `?qr=` |
| POST | `/api/send-email` | Prepara i dati per l'invio email della prenotazione |
| POST | `/api/login` | Login (sviluppo) o redirect Google OAuth |
| GET | `/api/callback` | Callback Google OAuth |
| POST | `/api/logout` | Logout |
| GET | `/api/me` | Utente in sessione |
| GET | `/api/allowed-emails` | Email abilitate al backend |

## Versione
Formato: `<anno><mese><giorno>.<ora><minuto><secondo>` → `20261221.222021`. Presente in ogni file del progetto.

## Database
D1 gratuito di Cloudflare. Schema in `schema.sql` e `migrations/0001_initial.sql`.
