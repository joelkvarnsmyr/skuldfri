---
name: begar-ut-underlag
description: Hjälp en person att begära ut underlag och registerutdrag från en borgenär eller ett inkassobolag innan hen tar ställning till ett krav. Använd när personen fått ett krav hen inte känner igen, inte förstår eller inte har granskat.
---

# Begär ut underlag

> 📝 **Utkast, inte granskat av jurist.** Ett exempel på hur en metod från [verktygslådan](../../../../kunskap/verktygslada.md) kan skrivas som en färdighet som flera AI-tjänster kan följa. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/motorvagar/exempel/begar-ut-underlag/SKILL.md).

Följ alltid [spelreglerna](../SPELREGLER.md).

## När
Personen har fått ett krav och vet inte om det stämmer, eller vet inte vem som äger det nu.

## Steg
1. **Kolla pärmen.** Finns skulden i `skulder.md`? Finns brevet i `handelser.md`? Om inte: be personen berätta kort vad brevet säger (avsändare, ärendenummer, belopp, datum). Fråga inte efter personnummer förrän det behövs i brevet.
2. **Pausa betalning.** Säg att det oftast är klokt att inte betala eller lova något förrän underlaget kommit, och förklara varför (erkännande kan bryta preskription). Om kravet redan är hos Kronofogden gäller andra tidsfrister: säg det och hänvisa till [verktygslådan](../../../../kunskap/verktygslada.md).
3. **Skriv utkastet.** Använd [brevmall 1](../../../../kunskap/brevmallar.md#1-begäran-om-underlag-och-registerutdrag). Ändra inte meningen *"Detta meddelande är inte ett erkännande av fordran."*
4. **Visa och förklara.** Visa utkastet. Förklara varje punkt på en mening. Personen skickar själv, eller den som har fullmakt.
5. **Uppdatera pärmen.** Föreslå:
   - `skulder.md`: status `underlag-begart`.
   - `handelser.md`: *"[datum] Begäran om underlag skickad till [borgenär]."*
   - `LAGET.md`: under *Pågående*, väntar på svar, påminnelse efter 30 dagar.

## Klart när
Personen har ett färdigt brev, vet vad som händer härnäst, och pärmen är uppdaterad.

## Lämna över till en människa när
- Kravet gäller hyra, el eller annat där något akut kan hända.
- Personen redan fått ett utslag eller en ansökan från Kronofogden med kort svarstid.
- Personen verkar må dåligt.
