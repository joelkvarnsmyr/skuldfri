# 03. Webbläsartillägg

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/forslag/03-webblasartillagg.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

**Läge:** Utkast
**Diskussion:** [#7](https://github.com/joelkvarnsmyr/skuldfri/issues/7)

## Problemet
Samma som för [molnwebbläsaren](02-molnwebblasare.md): uppgifterna finns på sidor som kräver personens egen inloggning.

## Idén
Ett tillägg i personens egen webbläsare guidar steg för steg (”öppna Kronofogden, logga in, klart”) och läser av sidan när personen är inloggad. Personen ser en förhandsvisning och godkänner innan något skickas vidare. Inloggningen lämnar aldrig personens dator.

## Vem passar det för, och vem inte?
Tryggare än molnwebbläsaren, men kräver att personen installerar något och har en dator. Tillägg fungerar knappt i mobilen.

## Vad vi vet
- Ett tillägg kan läsa innehållet på sidor det har behörighet till.

## Vad vi tror men inte vet
- Vad sajternas villkor säger om automatisk avläsning.
- Hur ofta sidorna ändras så att avläsningen slutar fungera.

## Risker
- Ett tillägg med åtkomst till myndighetssidor är ett attraktivt mål för angripare, och falska kopior kan spridas.
- Måste begränsas till en kort lista godkända sajter och bara läsa.

## Hur det kan prövas
Ett enkelt tillägg som läser av en sida på egna konton, mot samma sajter som molnwebbläsaren så att de kan jämföras.

## Närliggande idéer att utvärdera
- **Egen app med inbyggd webbvy**, som kan lösa mobilproblemet men granskas hårt av appbutiker och kan blockeras av BankID.
- **AI-agent i personens egen webbläsare** som klickar och läser åt personen. Tekniken finns, men agenten måste hindras från att kunna betala eller godkänna något.
