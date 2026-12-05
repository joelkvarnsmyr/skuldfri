# 02. Molnwebbläsare

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/forslag/02-molnwebblasare.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

**Läge:** Utkast, kontroversiellt
**Diskussion:** [#3](https://github.com/joelkvarnsmyr/skuldfri/issues/3), [#4](https://github.com/joelkvarnsmyr/skuldfri/issues/4)

> Det här förslaget är juridiskt och säkerhetsmässigt känsligt. Vi utvärderar det öppet för att det kan göra stor skillnad för den som inte orkar, och för att riskerna behöver förstås, inte gömmas.

## Problemet
Kronofogden, Skatteverket, kreditupplysningen och många inkassobolag visar allt på sina egna sidor, men bara för den som loggar in med BankID. Att logga in på fem ställen och skriva av eller ladda upp är för mycket för många.

## Idén
Personen trycker på en knapp och ser en webbläsare som körs på en server. Hen loggar in med BankID genom att skanna QR-koden som visas, och sedan läses de relevanta sidorna av automatiskt och tolkas till en skuldlista. Sessionen förstörs direkt efteråt.

Skydd som skulle behövas:
- **Bara läsning.** Bara sidhämtningar till en lista med godkända adresser släpps igenom. Formulär, betalningar och allt som ändrar något blockeras.
- **Kort livslängd.** Sessionen stängs efter några minuter.
- **Full logg** som personen kan se efteråt.
- **Inga banker.** Bankdata hämtas via [Open Banking](05-open-banking.md) i stället.

## Vem passar det för, och vem inte?
Kan vara det minst ansträngande för den som har en dator. Stort problem i mobilen: en QR-kod som visas på telefonen kan inte skannas med samma telefon, och de flesta har bara mobil.

## Vad vi vet
- BankID kräver sedan 2024 säker start med animerad QR-kod, just för att säkerställa att den som använder e-tjänsten är samma person som legitimerar sig.
- På Kronofogdens Mina sidor kan man betala och ta ställning till krav. En inloggad session kan alltså göra mer än att läsa.

## Vad vi tror men inte vet
- Om inloggning från en molnserver stoppas av botskydd.
- Vad sajternas och BankID:s villkor säger om att en tredje part kör sessionen.
- Om det finns ett sätt att lösa mobilproblemet.

## Risker
- **Ser ut som ett bedrägeri.** Upplägget liknar det säker start ska stoppa. BankID eller sajterna kan stänga av det.
- **Lär folk fel sak.** Alla uppmanas att aldrig logga in med BankID på någon annans uppmaning. Ett stöd för utsatta ska inte träna dem i motsatsen.
- **Intrång.** Under sessionen har servern full åtkomst till personens sidor.
- **Förtroende.** Om en myndighet varnar för lösningen drabbas hela projektet.
- **Dataintrång.** Att kringgå skydd kan vara brottsligt. Experiment får aldrig försöka kringgå botskydd eller BankID.

## Hur det kan prövas
Bara på egna konton: går inloggningen igenom, visas QR-koden, vilka uppgifter går att läsa? Parallellt: läsa villkoren och få en juridisk bedömning innan någon annan använder det.
