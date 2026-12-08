# Motstånd, begränsningar och problem att lösa

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/motorvagar/hinder.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

Vad står i vägen för motorvägarna? Listan skiljer på vad vi **vet** (med källa), vad vi **tror**, och vad som är **öppna problem**. Varje rad är en möjlig issue. Lägg gärna till.

## Det som gäller alla motorvägar

| Hinder | Typ | Vet / tror | Vad som behöver lösas |
|---|---|---|---|
| **Ingen bygger åt oss.** Banker, inkassobolag och myndigheter har inget intresse av vårt format. Uppgifterna kommer som brev, PDF och inloggade sidor | Motstånd | Vet | Någon (människa, AI eller [labben för inhämtning](../README.md#pågående-labb)) måste översätta in i pärmen. Det är det dyra steget, inte formatet |
| **Ingen EU-standard för ekonomidata är på väg.** FIDA sattes i november 2026 upp för tillbakadragande | Begränsning | Vet ([källa](https://www.openbankingtracker.com/blog/state-of-fida-financial-data-access-regulation)) | Vi får äga datamodellen själva, och hålla den liten |
| **AI-leverantörerna konkurrerar med inlåsning.** Minne, projekt och egna "appar" är gjorda för att man ska stanna | Motstånd | Tror | Lägg det viktiga i personens filer, inte i leverantörens minne. Använd bara funktioner som finns hos flera |
| **Ork.** Den som är mest utsatt orkar minst hålla ordning på filer | Mänskligt | Vet (från [kartläggningen](../../landskap/kartlaggning-2026-12.md)) | Pärmen måste kunna skötas av någon annan med fullmakt, eller av AI med personens godkännande. Den får aldrig bli en läxa |
| **Digital vana och tillgänglighet.** Mappar, Markdown och "ladda upp filen" är främmande för många | Mänskligt | Tror | Allt måste ha en papperversion och en "bara prata"-version. Testa med folk som inte är tekniska |
| **Vem tar ansvar för råden?** Ett ideellt projekt med öppna metoder kan inte garantera kvaliteten på varje AI-svar | Juridiskt | Tror | Granskning av metoder av folk med kunskap. Tydlig ansvarsfriskrivning. Alltid en väg till kommunens skuldrådgivning |
| **Personuppgifter i AI-tjänster.** När pärmen klistras in hos en leverantör hamnar känsliga uppgifter där, med deras villkor | Juridiskt / säkerhet | Vet | Pärmen ska fungera utan personnummer och kontonummer. Förklara för personen vad som händer med uppgifterna. Lokala modeller som alternativ |

## Per motorväg

### 1. Pärmen (datamodellen)
- **Rätt detaljnivå.** För lite och den hjälper inte, för mycket och ingen fyller i den. *Tror.* Löses genom att pröva på påhittade fall och stryka fält ingen använt.
- **Osäkra uppgifter.** Mycket är "jag tror det var ungefär". Modellen måste kunna säga hur säker en uppgift är. *Öppet problem.*
- **Versioner.** När modellen ändras måste gamla pärmar fortfarande gå att läsa. *Öppet problem.* Förslag: versionsnummer i varje fil, och bara tillägg, inga borttag, under fas 0.
- **Inte uppfinna hjulet.** Finns redan modeller vi borde låna från (ISO 20022, Open Banking-scheman, skuldrådgivningens egna blanketter)? *Okontrollerat.*

### 2. Metoderna (`SKILL.md`)
- **Olika stöd hos olika AI.** Formatet sägs vara integrerat i över 70 plattformar ([källa](https://claude.com/changelog/agent-skills-agentic-ai-foundation)), men vi har inte sett vilka som läser det fullt ut i konsumentappar. *Okontrollerat, det är vad labbet mäter.* Reserv: metoden fungerar alltid som vanlig text att klistra in.
- **Juridisk kvalitet.** En felaktig metod sprids till alla som använder den. *Vet.* Behöver granskning av jurist eller skuldrådgivare, och ett sätt att märka vad som är granskat.
- **Lagar ändras.** Metoder åldras. *Vet.* Varje metod behöver ett datum och en ansvarig.

### 3. Spelreglerna
- **Modeller följer inte alltid instruktioner.** Särskilt långa samtal kan glida. *Vet.* Labbet mäter regelbrott per leverantör. Viktiga regler (inget erkännande) måste också stå i själva metoden.
- **Leverantörernas egna regler går före.** En AI-tjänst kan vägra eller lägga till saker. *Tror.* Acceptera, och notera skillnaderna.

### 4. Läget (samtal och minne)
- **Ingen standard för att flytta samtal.** Varje tjänst exporterar egen JSON ([CDT, oktober 2026](https://cdt.org/insights/ai-data-portability-that-preserves-privacy-is-possible-cdt-built-a-new-software-tool-to-prove-it/)). *Vet.* Därför flyttar vi en sammanfattning, inte chatten.
- **Sammanfattningar tappar saker.** Det som AI:n tyckte var oviktigt kan vara det viktigaste. *Tror.* Personen godkänner varje uppdatering. Labbets steg 4 mäter vad som tappas.
- **Leverantörens minne krockar.** Om AI:n "minns" något annat än `LAGET.md` säger, vad gäller? *Öppet problem.* Förslag: pärmen gäller alltid.

### 5. Kopplingen (MCP)
- **Stödet skiljer sig mellan appar och abonnemang.** MCP stöds av Claude, ChatGPT, Gemini och Copilot ([källa](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)), men egna kopplingar kräver ofta betalabonnemang, dator eller utvecklarläge. *Tror, behöver kontrolleras per tjänst.* Fungerar sällan bara i mobilen.
- **Säkerhet.** En koppling som kan läsa hela pärmen är ett mål för angrepp, och kopplingar kan luras av text i dokument (prompt injection, till exempel ett kravbrev med dold text). *Vet att risken finns generellt.* Bara läsning och förslag, aldrig skrivning utan godkännande.
- **Någon måste driva den.** Körs den hos en hjälpare blir vi en tjänst med drift och ansvar. *Vet.* I fas 0 bara lokalt i labbet.

### 6. Ägandet (lagring och samtycke)
- **Lokalt är tryggt men skört.** Telefonen tappas, datorn kraschar. *Vet.* Behöver en enkel säkerhetskopia som personen själv styr.
- **Delning utan att tappa kontrollen.** Att ge en coach tillgång till en mapp är lätt. Att ta tillbaka den, och veta vad coachen sparat, är svårt. *Öppet problem.*
- **Fullmakt i data är inte fullmakt i juridiken.** Att det står i `fullmakter.md` betyder inte att ett inkassobolag godtar den. *Vet.* Kopplas till [labbet fullmakt-och-brev](../fullmakt-och-brev/).
- **Personuppgiftsansvar.** Om Skuldfri som projekt någonsin lagrar pärmar blir vi personuppgiftsansvariga för mycket känsliga uppgifter. *Vet.* Ett skäl att låta personen äga lagringen.

## Det största problemet är inte tekniskt
Formaten finns i dag. Det svåra är **människorna och informationen**: att få in uppgifter från brev och myndigheter, att hålla pärmen levande när någon inte orkar, och att någon med kunskap granskar metoderna. Motorvägarna gör det billigare att hjälpa, men de ersätter inte de som hjälper.
