# Jaaroverzicht

Jaaroverzicht voor ouders, samen ingevuld door het team van de school. Meerdere scholen, één beheerpagina.

| Adres | Voor wie | Wat |
| --- | --- | --- |
| `/beheer` | Paul (wachtwoord) | Scholen toevoegen, links kopiëren, mail opstellen, code vernieuwen |
| `/invullen/<school>#k=<code>` | Collega's van de school | Activiteiten invullen (klik op een dag), school & thema, schooljaren |
| `/<school>` | Ouders, schoolwebsite | Lijst, kalender, PDF (A3 liggend), schooljaar kiezen |
| `/<school>/agenda.ics` | Ouders | Agenda-abonnement (iPhone, Android, Outlook, Google) |

- Wie de invul-link heeft, kan meeschrijven; geen account nodig. "Nieuwe code" in het beheer maakt de oude link ongeldig.
- Alles wordt direct opgeslagen in een Cloudflare D1-database; collega's zien elkaars wijzigingen binnen 20 seconden.
- Alle schooljaren blijven bewaard. De eerste keer wordt BS De Schouw automatisch aangemaakt (leeg schooljaar, eigen logo).
- Een back-up uit de oude jaaroverzicht-maker (.json) kan worden teruggezet via *Delen & afdrukken*.

## Online zetten (eenmalig)

1. **GitHub**: zet deze map in de repository `VanerumNL/jaaroverzicht`.
2. **Cloudflare** → *Workers & Pages* → *Create* → *Import a repository* → kies `VanerumNL/jaaroverzicht` → *Deploy*.
   De database `jaaroverzicht` wordt bij de eerste deploy automatisch aangemaakt; de tabellen maakt de Worker zelf.
   (Lukt dat niet: maak in *Storage & Databases → D1* een database `jaaroverzicht` en koppel die in de Worker als binding `DB`.)
3. Worker → *Settings* → *Variables and Secrets* → *Add* → type **Secret**, naam `ADMIN_PASSWORD`, waarde = je beheerwachtwoord.
4. Worker → *Settings* → *Domains & Routes* → *Add* → *Custom domain* → `jaaroverzicht.vanerumnederland.nl`.
5. Open `https://jaaroverzicht.vanerumnederland.nl/beheer` en log in.

Daarna gaat elke wijziging in GitHub vanzelf online.

## Lokaal testen

```
npm install
echo ADMIN_PASSWORD=test > .dev.vars
npx wrangler dev
```

## Bestanden

- `src/worker.js` — routes, API, database, beveiliging, agenda (.ics)
- `public/js/render.js` — tekenen van lijst, kalender en poster (gedeeld)
- `public/js/app.js` + `public/invullen.html` — invulpagina
- `public/js/ouders.js` + `public/ouders.html` — ouderpagina
- `public/beheer.html` — beheer
- `public/img/` — logo De Schouw en handjesrand (boven/onder, uit het Canva-ontwerp 2026/27)
