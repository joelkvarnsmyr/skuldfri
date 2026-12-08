# Motorväg 1: Pärmen (datamodell v0)

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/motorvagar/datamodell.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

Pärmen är personens samlade bild av sin ekonomi. Den ska gå att läsa för en människa, gå att skriva ut, och gå att förstå för vilken AI som helst. Det här är ett första förslag på vad den innehåller. Allt är öppet för ändring.

## Princip

- **En mapp, vanliga filer.** Ingen databas krävs.
- **Människan först.** Varje del finns som en läsbar Markdown-fil. JSON-versionen är ett tillägg för den som vill räkna eller automatisera.
- **Så lite som möjligt.** Ett fält finns bara om någon behöver det för att hjälpa. Personnummer, kontonummer och liknande behövs sällan och ska inte stå i pärmen om de inte måste.
- **Källa på allt.** Varje uppgift säger var den kommer från och när, så att man vet hur säker den är.
- **Svenska namn** i den läsbara versionen. Engelska fältnamn i JSON, så att andra länder kan låna modellen.

## Mappen

```
min-parm/
├── LAGET.md            ← kort sammanfattning: var står vi just nu (motorväg 4)
├── jag.md              ← vad jag vill, vad som är svårt, hur jag vill bli bemött
├── skulder.md          ← en rad per skuld
├── handelser.md        ← logg: brev, samtal, betalningar, beslut
├── budget.md           ← inkomster och utgifter per månad
├── plan.md             ← mål och nästa steg
├── fullmakter.md       ← vem får göra vad, och till när
├── dokument/           ← skannade brev och utdrag (stannar hos personen)
└── data/               ← samma sak som JSON, om man vill
```

## Delarna

| Del | Engelskt namn | Innehåll | Varför |
|---|---|---|---|
| Jag | `person` | Mål, vad som är tungt, hur jag vill bli kontaktad, stödbehov (t.ex. dyslexi, ADHD, språk). Inga personnummer | Stödet ska anpassas efter människan |
| Skuld | `debt` | Borgenär, vem som äger kravet nu, ursprungligt belopp, aktuellt belopp, ränta, status, källa | Överblick och prioritering |
| Borgenär | `creditor` | Namn, typ (bank, inkasso, myndighet, privat), kontaktväg, godtar fullmakt? | Samma borgenär återkommer hos många, kan delas öppet |
| Ärende | `case` | Kronofogdemål, tvist, skuldsanering, avbetalningsplan. Kopplat till skulder | Följa processer över tid |
| Händelse | `event` | Datum, typ (brev in, brev ut, samtal, betalning, beslut), kort sammanfattning, kopplad skuld eller ärende | Minnet av vad som hänt |
| Inkomst och utgift | `income`, `expense` | Belopp per månad, typ, fast eller rörlig | Budget och betalningsutrymme |
| Plan | `plan` | Mål, delmål, nästa steg, vem gör vad, när | Från överblick till handling |
| Fullmakt och samtycke | `mandate` | Vem, för vad, från, till, hur den återkallas, var originalet finns | Personen behåller kontrollen |
| Källa | `source` | Var en uppgift kommer från (kravbrev, Kronofogden, kreditupplysning, personen själv) och datum | Veta hur säker en uppgift är |

### Statusar för en skuld (förslag)

`okand` (vi vet att den finns men inte mer) → `underlag-begart` → `granskad` → `bestridd` / `godkand` → `avbetalning` → `betald` / `preskriberad` / `i-skuldsanering`

## Exempel (påhittat)

`skulder.md`, som en människa skriver och läser den:

```markdown
| Borgenär | Ägs nu av | Belopp nu | Ränta | Status | Källa |
|---|---|---|---|---|---|
| Exempelbanken (privatlån) | Exempelbanken | 84 000 kr | 9,9 % | avbetalning | Kontoutdrag 2026-11 |
| Telefonbolaget Test | Inkasso Påhitt AB | 3 450 kr | 8 % + avg. | underlag-begart | Kravbrev 2026-10-14 |
| Okänt krav | Inkasso Påhitt AB | 12 900 kr | ? | okand | Brev 2026-11-30 |
```

Samma skuld i `data/skulder.json`:

```json
{
  "id": "skuld-002",
  "creditor": "Telefonbolaget Test",
  "currentOwner": "Inkasso Påhitt AB",
  "amountNow": { "value": 3450, "currency": "SEK", "asOf": "2026-10-14" },
  "interest": { "rate": 8.0, "note": "plus avgifter" },
  "status": "underlag-begart",
  "source": { "type": "kravbrev", "date": "2026-10-14" },
  "events": ["handelse-011", "handelse-014"]
}
```

## Öppna frågor

- Ska JSON-delen beskrivas med JSON Schema från början, eller först när någon bygger något?
- Behöver vi låna begrepp från befintliga standarder (till exempel ISO 20022 eller Open Banking-scheman) för belopp och konton, eller räcker det enkla?
- Hur märks osäkra uppgifter, till exempel ett belopp som personen bara minns?
- Hur stor del av pärmen ska vara gemensam och öppen (borgenärer, metoder) och hur stor del privat (allt om personen)?
- En `borgenarer`-lista med kontaktvägar och vad som fungerar mot varje bolag skulle kunna vara gemensam för hela communityt och ligga i repot. Är det värt det?
