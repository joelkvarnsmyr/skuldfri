# Labb: Molnwebbläsare

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/molnwebblasare/README.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

**Läge:** Öppet, söker deltagare
**Håller i det:** @joelkvarnsmyr tills någon tar över
**Förslag:** [02 Molnwebbläsare](../../forslag/02-molnwebblasare.md)
**Diskussion:** [#3 BankID i mobilen](https://github.com/joelkvarnsmyr/skuldfri/issues/3), [#4 juridisk bedömning](https://github.com/joelkvarnsmyr/skuldfri/issues/4)

> Det här är det mest känsliga labbet. Läs [reglerna för alla labb](../README.md#regler-för-alla-labb) innan du börjar.

## Frågan
1. Går det att logga in med BankID i en webbläsare som körs på en server och strömmas till personen, utan att kringgå något skydd?
2. Fungerar det när personen bara har en mobil?
3. Vilka uppgifter går att läsa av, och hur pålitligt?
4. Går det att begränsa sessionen så att den bara kan läsa?

## Vad vi tror
- Inloggning från datacenter-IP stoppas av en del sajter.
- QR-koden visas i strömmen, men BankID på samma mobil blir det stora hindret.
- Lässpärr på nätverksnivå (bara GET till en lista adresser) går att bygga.

## Upplägg
- En isolerad Chromium per session, styrd med Playwright, i en container i EU.
- Bilden strömmas till personen (till exempel via noVNC eller CDP-screencast).
- Personen loggar in själv. Labbet rör aldrig koder eller lösenord.
- Ett skript går till förutbestämda sidor och sparar text, inte bilder, lokalt hos den som testar.
- Containern raderas efter varje session.

Ordning: Kronofogdens Mina sidor, sedan skattekontot, kreditupplysning och ett inkassobolag.

## Det här gör vi inte
- Testar på andra än oss själva.
- Försöker kringgå botskydd, fingeravtryck eller BankID:s säkra start.
- Ger skriptet möjlighet att skicka formulär.
- Lägger upp något som innehåller riktiga uppgifter.

## Mätpunkter

| Mätpunkt | Resultat |
|---|---|
| Går inloggningen igenom från molnserver? (per sajt) | |
| Visas QR-koden korrekt i strömmen? | |
| Fungerar BankID på samma mobil? | |
| Vilka uppgifter går att läsa av? | |
| Fungerar lässpärren? | |
| Tid från klick till skuldlista | |
| Vad säger sajternas och BankID:s villkor? | |

## Logg
*Inga körningar än.*
