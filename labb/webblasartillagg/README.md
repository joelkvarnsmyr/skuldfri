# Labb: Webbläsartillägg

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/webblasartillagg/README.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

**Läge:** Öppet, söker deltagare
**Håller i det:** söker någon, hör av dig i [#7](https://github.com/joelkvarnsmyr/skuldfri/issues/7)
**Förslag:** [03 Webbläsartillägg](../../forslag/03-webblasartillagg.md)
**Diskussion:** [#7](https://github.com/joelkvarnsmyr/skuldfri/issues/7)

## Frågan
1. Kan ett tillägg läsa av skuldsaldon från Kronofogdens Mina sidor och liknande när personen är inloggad i sin egen webbläsare?
2. Hur få steg kan det bli för personen?
3. Hur visar man tydligt vad som läses av, och låter personen godkänna innan något lämnar datorn?
4. Finns en motsvarighet som fungerar i mobilen?

## Vad vi tror
- Tekniskt enkelt på dator med Manifest V3 och en sidopanel.
- Avläsningen går sönder när sajterna ändrar sin sida, så tolkningen bör vara tålig (till exempel AI i stället för hårda selektorer).
- Mobilen är det stora hindret. Safari på iOS och Firefox på Android stöder tillägg, men få användare har dem.

## Upplägg
- Ett Chrome-tillägg med behörighet bara till en kort lista adresser.
- Sidopanel som guidar ett steg i taget: "Öppna Kronofogden, logga in, klart".
- Avläst text visas i panelen. Inget skickas någonstans i labbet, allt stannar lokalt.

## Det här gör vi inte
- Ber om bred behörighet ("alla webbplatser").
- Skickar data till en server.
- Klickar eller fyller i något på sajten.

## Mätpunkter

| Mätpunkt | Resultat |
|---|---|
| Vilka sajter går att läsa av? | |
| Steg för personen | |
| Tid | |
| Mobil (Safari iOS, Firefox Android) | |
| Hur tålig är avläsningen? | |

## Logg
*Inga körningar än.*
