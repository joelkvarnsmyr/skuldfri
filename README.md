---
---
# Skuldfri

> 📝 **Allt i det här repot är utkast.** Texterna, förslagen, principerna och till och med hur projektet styrs är ett första försök, skrivet för att ha något att börja prata om. Det är communityn som formar det vidare. Se [Allt är utkast](#allt-är-utkast) nedan.

**Ett öppet, ideellt community-projekt som utforskar hur människor kan få verklig hjälp ur skuldfällan.**

🌐 **Läs allt som webbplats, även på mobilen:** [joelkvarnsmyr.github.io/skuldfri](https://joelkvarnsmyr.github.io/skuldfri/)

Hundratusentals människor i Sverige lever med skulder hos Kronofogden och inkassobolag. Många har slutat öppna kuverten. Inte för att de inte bryr sig, utan för att det är för tungt. Stödet som finns förutsätter ofta att man själv orkar samla papper, logga in på fem olika ställen, ringa, skriva brev och hålla koll på svarsfrister. Det är precis det man inte orkar när man ligger back.

Vår vision är något i stil med *Lyxfällan*, fast som ett stöd som finns där hela vägen: som samlar alla skulder på ett ställe, gör en plan, sköter kontakten med borgenärer tillsammans med personen och coachar fram till målet. Utan kommersiella intressen.

## Vi bygger ingen tjänst än

Vi är i **fas 0: utforska och utvärdera.** Innan något byggs vill vi tillsammans ta reda på:

1. **Vilka behov finns?** Människor i skuld är olika. Vad behöver den som inte orkar, den som bara har mobil, den som saknar BankID, den med ADHD, den som skäms, den som har ett eget företag? → [behov/](behov/)
2. **Vilka lösningar är möjliga?** Tekniska och juridiska förslag på hur det skulle kunna gå till, med för- och nackdelar. → [forslag/](forslag/)
3. **Vad finns redan?** Vilka liknande tjänster, appar och stöd finns i Sverige och utomlands, och varför fungerar de, eller inte? → [landskap/](landskap/)
4. **Hur ser verkligheten ut?** Hur Kronofogden, Skatteverket, kreditupplysningen och inkassobolagen faktiskt fungerar, och vad lagen säger. → [kunskap/](kunskap/)
5. **Vad håller i praktiken?** Små prototyper och experiment som svarar på en konkret fråga, och som redovisas även när de misslyckas. → [labb/](labb/) 🧪

Resultatet av fas 0 är ett gemensamt, välgrundat underlag för vad som är värt att bygga, för vem, och hur. Experimenten i labben är till för att svara på frågor, inte början på en produkt.

### En idés väg

**Idé** ([ideer/](ideer/), Diskussioner eller Facebook) → **Förslag** ([forslag/](forslag/)) → **Labb** ([labb/](labb/)) → **Rapport** → **Beslut** ([beslutsloggen](kunskap/beslut.md))

Flera får utforska samma problem parallellt, och allt jämförs mot samma [kriterier](forslag/utvarderingskriterier.md). Läs mer i [labb/README.md](labb/README.md).

📋 **[Projekttavlan](https://github.com/users/joelkvarnsmyr/projects/26)** visar var varje idé, förslag och labb befinner sig just nu.

## Hur du kan bidra

Du behöver inte vara utvecklare, och du behöver inte kunna Git. Det räcker att skriva i en issue eller diskussion.

| Du är… | Så kan du bidra |
|---|---|
| Har en idé, stor eller liten | Släpp den i [idéparken](ideer/). En mening räcker, inga krav |
| Har egen erfarenhet av skulder | Beskriv ett [behov](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=behov.yml): vad var svårast, vad hade hjälpt? Dela aldrig personuppgifter. |
| Utvecklare eller tekniker | Hoppa in i ett [labb](labb/), lämna ett [förslag](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=forslag.yml), eller utvärdera ett befintligt mot [kriterierna](forslag/utvarderingskriterier.md) |
| Jurist, juriststudent, budget- och skuldrådgivare | Hjälp oss med de [öppna juridiska frågorna](kunskap/juridik.md) |
| Känner till en app, tjänst eller ett projekt | Tipsa om en [liknande tjänst](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=liknande-tjanst.yml) |
| Vet hur en myndighet eller ett inkassobolag fungerar | Rapportera om en [källa](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=kalla.yml) |
| Designer, skribent, UX-person | Hjälp oss tänka på den som är som tröttast |

Mer i [CONTRIBUTING.md](CONTRIBUTING.md).

**Två platser, två roller:** i [Facebook-gruppen](https://www.facebook.com/groups/1651111325870775/) pratar vi, delar erfarenheter och peppar varandra. Här på GitHub samlar vi förslag, utvärderingar och underlag, så att inget försvinner i flödet. Prata med oss i [Diskussioner](https://github.com/joelkvarnsmyr/skuldfri/discussions) eller i gruppen.

## Det vi redan vet

Det finns ingen knapp som hämtar alla ens skulder. Banker har API (Open Banking), men Kronofogden, Skatteverket, kreditupplysningen och inkassobolagen kräver att personen själv loggar in med BankID eller begär ut uppgifterna skriftligt. Det är därför de första förslagen handlar om just inhämtning:

| Förslag | Idé | Läge |
|---|---|---|
| [Fullmakt och brev](forslag/01-fullmakt-och-brev.md) | Personen skriver under en gång, sedan begärs allt ut skriftligt och svaren bevakas | Mest lovande, långsamt |
| [Molnwebbläsare](forslag/02-molnwebblasare.md) | Personen loggar in med BankID i en strömmad webbläsare, uppgifterna läses av | Kontroversiellt, ska utvärderas |
| [Webbläsartillägg](forslag/03-webblasartillagg.md) | Ett tillägg läser av sidan när personen är inloggad i sin egen webbläsare | Ska utvärderas |
| [Uppladdning](forslag/04-uppladdning.md) | Skärmbilder och PDF:er som AI tolkar | Enkelt, men kräver ork |
| [Open Banking](forslag/05-open-banking.md) | Transaktioner via bankens API med samtycke | Tillståndsfråga |
| [Skuldsanering](forslag/06-skuldsanering.md) | Från kartläggning till färdigt underlag för ansökan | Eget spår |
| [Gemensam förhandling](forslag/07-gemensam-forhandling.md) | Vad en grupp har som en ensam saknar mot borgenärer | Idéstadium |

Har du ett bättre förslag? Det är precis det vi letar efter.

Förslagen handlar om hur ett stöd skulle kunna fungera. Vilka vägar som redan finns i dag, från god man och skuldsanering till jobbstöd och spärrar mot spel, har vi börjat samla i ett utkast till [verktygslåda](kunskap/verktygslada.md). Hjälp oss göra den bättre.

## Principer

*Ett första utkast till principer. Diskutera dem gärna, de är tänkta att formas av communityn.*

Varför vi gör det här, och för vem, står i [manifestet](MANIFEST.md), som är ett utkast för alla att påverka. Principerna är hur det blir i praktiken:

1. **Personen bestämmer.** Inget görs utan uttryckligt samtycke, och allt ska gå att ångra och radera.
2. **Den som har det tyngst sätter ribban.** Om en lösning kräver att personen orkar mycket, är den inte bra nog.
3. **Olika människor, olika vägar.** Det finns inte en lösning som passar alla.
4. **Aldrig röra pengar.** Stödet ska berätta vad som ska betalas, inte betala.
5. **Integritet först.** Skulduppgifter är känsliga och kan användas mot människor.
6. **Öppet med riskerna.** Vi utvärderar även känsliga idéer, och redovisar riskerna öppet i stället för att gömma dem.
7. **Komplettera, inte konkurrera.** Kommunernas budget- och skuldrådgivning är gratis och bra. Det vi tar fram ska hjälpa folk dit, inte förbi.

## Dela aldrig personuppgifter här

Allt här är publikt. Lägg **aldrig** upp personnummer, ärendenummer, namn på borgenärer kopplade till en person, skärmbilder från Mina sidor, brev eller kontoutdrag. Inte ens dina egna. Berätta gärna om erfarenheter, men i allmänna termer. Läs [SECURITY.md](SECURITY.md).

**Behöver du hjälp med dina skulder just nu?** Det här projektet ger ingen rådgivning. Kontakta kommunens budget- och skuldrådgivning via [Konsumentverket](https://www.konsumentverket.se/) eller [Kronofogden](https://www.kronofogden.se/). Den är gratis och har tystnadsplikt.

## Allt är utkast

Det som finns här skrevs för att ha något att börja med, inte för att vara färdigt. Inget är bestämt i förväg: inte förslagen, inte principerna, inte strukturen, inte ens namnet eller hur projektet styrs. Om något känns fel, saknas eller kan sägas bättre är det precis det vi vill höra.

**Så föreslår du en ändring:**

- **Enklast:** skriv vad du tycker i en [issue](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose), i [Diskussioner](https://github.com/joelkvarnsmyr/skuldfri/discussions) eller i [Facebook-gruppen](https://www.facebook.com/groups/1651111325870775/). Du behöver inte formulera om texten själv.
- **Direkt i texten:** varje dokument har en länk *Föreslå en ändring* högst upp. Den öppnar filen för redigering på GitHub och gör en pull request åt dig.
- **Större förändringar**, som att ändra en princip eller hur projektet styrs, tas upp i en diskussion först så att fler hinner säga sitt.

Ett dokument slutar vara utkast först när communityn har granskat det och ett beslut har skrivits in i [beslutsloggen](kunskap/beslut.md).

## Hur projektet styrs

Projektet drivs ideellt. Samordnarna håller ihop arbetet, sammanfattar och tar beslut om riktning, men förslag och idéer kan komma från vem som helst. Läs mer i [STYRNING.md](STYRNING.md).

## Licens

Texter, utvärderingar och mallar: [CC BY-SA 4.0](LICENSE). Eventuell kod i experiment: [AGPL-3.0](LICENSE-kod). Det betyder att allt som tas fram här förblir öppet, även om någon bygger vidare på det.
