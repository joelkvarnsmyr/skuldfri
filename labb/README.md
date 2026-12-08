# Labb 🧪

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/README.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

Här utforskar vi idéer i praktiken: små prototyper och proof of concept som ska svara på en konkret fråga. Ett labb är **inte** början på en produkt. Det är ett sätt att ta reda på om något går, för vem, och till vilket pris.

Misslyckade labb är lika värdefulla som lyckade. Ett labb som visar att något inte fungerar sparar alla andra tid, så det sparas och redovisas.

## En idés väg

| Steg | Var | Vad som krävs |
|---|---|---|
| 1. **Idé** | [Idéparken](../ideer/), [Diskussioner](https://github.com/joelkvarnsmyr/skuldfri/discussions) eller [Facebook-gruppen](https://www.facebook.com/groups/1651111325870775/) | Inget. Alla idéer är välkomna |
| 2. **Förslag** | [forslag/](../forslag/) | Idén beskriven enligt [mallen](../forslag/MALL.md): problem, idé, för vem, risker |
| 3. **Utforskning** | `labb/<namn>/` | En README enligt [labbmallen](MALL.md): vilken fråga, hur, vem håller i det |
| 4. **Resultat** | `labb/<namn>/RAPPORT.md` | En kort [rapport](RAPPORT-MALL.md): vad fungerade, vad inte, vad vi lärde oss |
| 5. **Beslut** | [Beslutsloggen](../kunskap/beslut.md) | Gå vidare, ändra, parkera eller lägga ner |

Var varje idé och labb befinner sig syns på [projekttavlan](https://github.com/users/joelkvarnsmyr/projects/26).

Flera får gärna utforska samma problem på olika sätt samtidigt. Alla labb utvärderas mot samma [kriterier](../forslag/utvarderingskriterier.md) så att de går att jämföra.

## Pågående labb

| Labb | Frågan | Förslag | Läge |
|---|---|---|---|
| [molnwebblasare](molnwebblasare/) | Går det att läsa av sin skuldbild via en strömmad webbläsare där man själv loggar in med BankID, och kan det göras försvarbart? | [02](../forslag/02-molnwebblasare.md) | Öppet, söker deltagare |
| [webblasartillagg](webblasartillagg/) | Kan ett tillägg i den egna webbläsaren läsa av skuldsaldon tryggt och enkelt? | [03](../forslag/03-webblasartillagg.md) | Öppet, söker deltagare |
| [uppladdning-ai](uppladdning-ai/) | Hur bra tolkar AI riktiga kravbrev och utdrag, och hur lätt kan uppladdningen bli? | [04](../forslag/04-uppladdning.md) | Öppet, söker deltagare |
| [fullmakt-och-brev](fullmakt-och-brev/) | Vad händer när man begär ut sina uppgifter skriftligt med fullmakt: vem svarar, hur snabbt, med vad? | [01](../forslag/01-fullmakt-och-brev.md) | Öppet, söker deltagare |
| [motorvagar](motorvagar/) | Kan vi bygga gemensam infrastruktur (pärm, metoder, spelregler, överlämning) som fungerar oavsett AI-leverantör eller människa? | [07](../forslag/07-motorvagar.md) | Öppet, söker deltagare |

Vill du starta ett eget labb? Kopiera [MALL.md](MALL.md) till `labb/<ditt-namn>/README.md` och öppna en pull request, eller beskriv det i en issue med etiketten `labb`.

## Regler för alla labb

1. **Aldrig riktiga personuppgifter i repot.** Inga skärmbilder, HAR-filer, loggar, kakor eller utdrag med riktiga uppgifter. Använd påhittad testdata. Se [SECURITY.md](../SECURITY.md).
2. **Bara egna konton.** Experiment mot riktiga tjänster görs bara på dina egna konton, med ditt eget BankID.
3. **Inget kringgående.** Inga försök att kringgå botskydd, BankID:s säkerhet eller andra skydd. Stoppas du, är det ett resultat i sig: skriv ner det.
4. **Bara läsning.** En prototyp får aldrig kunna betala, godkänna, signera eller ändra något.
5. **Redovisa, även när det går dåligt.** Varje labb avslutas med en rapport.
6. **Större experiment** kan ligga i egna repon. Länka dem från en mapp här, med README och rapport.

Kod i labben licensieras [AGPL-3.0](../LICENSE-kod), texterna [CC BY-SA 4.0](../LICENSE).
