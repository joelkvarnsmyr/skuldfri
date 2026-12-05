# Källor för uppgifter om skulder

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/kunskap/kallor.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

Var finns uppgifterna om en persons skulder, och hur kommer man åt dem? Kontrollerat i december 2026 om inget annat anges. Hjälp oss hålla listan aktuell med en [källrapport](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=kalla.yml).

**Kort sagt:** nästan inget går att hämta automatiskt för en privatperson. Det enda riktiga API:et är bankdata via Open Banking. Myndigheternas e-tjänster kräver personens egen BankID-inloggning. Allt annat går att begära ut skriftligt.

| Källa | Vad den ger | Hur man kommer åt det | Automatisering | Status |
|---|---|---|---|---|
| Kronofogden, Mina sidor | Skuldsaldo, alla mål, betala och ta ställning till krav | Personen loggar in med BankID eller Freja | Ingen | Verifierat |
| Kronofogden, Skuldutdrag på fil | Maskinläsbart skuldutdrag (XML) | Kräver avtal, intressentkod och anslutning till SHS | Ja, men bara för avtalsparter | Tjänsten finns. Om ett ombud för gäldenärer kan få avtal är okänt |
| Skatteverket, ombud | Skattekonto, tidigare deklarationer | Personen utser ombud i e-tjänsten Ombud och behörigheter | Ingen. Ombudet är en fysisk person | Verifierat |
| Skatteverket, övrigt | Inkomster, kontrolluppgifter | Mina sidor eller begäran | Ingen känd | Inte verifierat |
| Kreditupplysningsbolag (UC, Creditsafe, Dun & Bradstreet, Syna) | Lån, krediter, anmärkningar, Kronofogdens saldo | Gratis registerutdrag en gång per år, eller betaltjänst | Ingen | Verifierat via andrahandskälla |
| Inkassobolag | Ärenden, kapital, ränta, avgifter, ursprunglig borgenär | Varje bolag för sig, inloggning eller skriftlig begäran | Ingen | Inget gemensamt register hittat |
| Banker via Open Banking | Konton, saldon, transaktioner | API via leverantör, samtycke med BankID | Ja | Bankerna täcks. Tillståndskrav ej verifierat |
| Övriga krediter (delbetalning, kortbolag, snabblån) | Skuld, ränta, villkor | Inloggning hos varje bolag, eller registerutdrag | Ingen | Antagande |
| CSN | Studieskuld, återkrav | Mina sidor | Ingen känd | Inte verifierat |
| Digital brevlåda och mejl | Fakturor, påminnelser, krav, beslut | Vidarebefordran eller läsåtkomst | Delvis | Antagande |

## Tre saker värda att minnas

1. **Kreditupplysningen är startpunkten.** Den visar krediter, anmärkningar och Kronofogdens saldo, och pekar ut vilka bolag man ska fråga.
2. **Bankens transaktioner avslöjar resten.** Återkommande dragningar till inkassobolag och långivare som inte syns i kreditupplysningen.
3. **GDPR artikel 15 fungerar mot alla.** Varje bolag måste lämna ut vad de har om personen, normalt inom en månad.

## Källor

- Kronofogden: [Mina sidor](https://www.kronofogden.se/), Tjänstekontrakt Skuldutdrag på fil
- Skatteverket: Ombudsbehörigheter för en privatperson
- Enable Banking: Open Banking Specifics in Sweden
