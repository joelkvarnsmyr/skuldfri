# Labb: Motorvägar 🛣️

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/labb/motorvagar/README.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

**Läge:** Öppet, söker deltagare
**Håller i det:** @joelkvarnsmyr tills någon tar över
**Förslag:** [07 Motorvägar](../../forslag/07-motorvagar.md)
**Diskussion:** [starta en](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=labb.yml)

Ett labb om **infrastruktur, inte tjänster**. Vi bygger vägarna, inte bilarna. En motorväg är en öppen överenskommelse om hur något beskrivs och flyttas. Den som följer överenskommelsen kan köra på vägen, oavsett om det är en människa, en coach i communityt, en god man eller en AI från Anthropic, OpenAI, Google eller Meta.

Labbet bygger ingen tjänst. Det skriver ner överenskommelserna och prövar om de håller.

## Grundtanken i en mening

> Allt om personens situation ligger i **personens egen pärm**, i format som både människor och vilken AI som helst kan läsa, och metoderna för att hjälpa ligger öppet i repot.

Då blir AI-leverantören utbytbar. Det blir också coachen, appen och vi själva. Det enda som inte är utbytbart är människan som äger pärmen.

## De sex motorvägarna

| # | Motorväg | Vad den löser | Byggs på | Utkast |
|---|---|---|---|---|
| 1 | **Pärmen** (datamodell för ekonomin) | Skulder, borgenärer, ärenden, inkomster, budget, fullmakter och plan beskrivs på ett sätt alla förstår | Vanliga filer: Markdown för människor, JSON med JSON Schema för maskiner | [datamodell.md](datamodell.md) |
| 2 | **Metoderna** (färdigheter) | Hur man begär ut underlag, bestrider, gör en budget, förbereder skuldsanering. Skrivna en gång, används av alla | Agent Skills-formatet (`SKILL.md`), som flera AI-plattformar läser | [exempel/begar-ut-underlag/](exempel/begar-ut-underlag/SKILL.md) |
| 3 | **Spelreglerna** (uppförandekod för AI) | Samma regler och samma ton oavsett AI: aldrig betala eller signera, aldrig döma, alltid hänvisa till människor vid kris | En fil som läggs först i varje samtal, i stil med AGENTS.md | [exempel/SPELREGLER.md](exempel/SPELREGLER.md) |
| 4 | **Läget** (samtal och minne) | Att slippa börja om. En kort, levande sammanfattning som följer med mellan samtal, AI-tjänster och människor | En Markdown-fil i pärmen, inte chatthistorik | [exempel/LAGET.md](exempel/LAGET.md) |
| 5 | **Kopplingen** (verktyg och data) | Att en AI kan läsa och uppdatera pärmen och använda mallarna, utan specialbygge för varje leverantör | MCP (Model Context Protocol) | Beskrivs nedan, inget byggs i fas 0 |
| 6 | **Ägandet** (lagring och samtycke) | Att personen äger sina uppgifter, väljer var de ligger och kan dra tillbaka allas tillgång | Lokalt först. Samtycke och fullmakt skrivs in i pärmen | Beskrivs nedan |

**Vad står i vägen?** Motstånd, begränsningar och problem som måste lösas, per motorväg, finns i [hinder.md](hinder.md).

Motorväg 1 till 4 är bara text och går att pröva i dag med vilken AI-chatt som helst. Motorväg 5 och 6 handlar om teknik och kommer senare, när vi vet att de första håller.

### Varför just de här standarderna? (läget december 2026)

- **MCP** och **AGENTS.md** förvaltas sedan december 2025 av Agentic AI Foundation under Linux Foundation. Anthropic, OpenAI och Block grundade stiftelsen, Google och Microsoft stöder den, och MCP används av bland andra Claude, ChatGPT, Gemini och Copilot. [Källa](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)
- **Agent Skills** (`SKILL.md`) har lämnats till samma stiftelse och sägs vara integrerat i över 70 agentplattformar. Vilka plattformar som faktiskt läser formatet fullt ut behöver vi kontrollera själva i labbet. [Källa](https://claude.com/changelog/agent-skills-agentic-ai-foundation)
- **Meta** erbjuder MCP-servrar för sina utvecklarverktyg, och öppna modeller som Llama kan köras lokalt med MCP-stöd (till exempel via llama.cpp). Hur Meta AI som konsumenttjänst hanterar egna filer och färdigheter är okontrollerat.
- **Samtal och minne** saknar standard. Varje AI-tjänst exporterar sin egen JSON, och verktyg som CDT:s Selective Memory (oktober 2026) måste känna igen varje leverantör för sig. [Källa](https://cdt.org/insights/ai-data-portability-that-preserves-privacy-is-possible-cdt-built-a-new-software-tool-to-prove-it/) Därför flyttar vi inte chattar, vi flyttar *läget*.
- **Öppen finans från EU** dröjer. Förslaget FIDA sattes i november 2026 upp på kommissionens lista för tillbakadragande. [Källa](https://www.openbankingtracker.com/blog/state-of-fida-financial-data-access-regulation) Bankdata via PSD2 finns kvar (se [förslag 05](../../forslag/05-open-banking.md)), men en gemensam modell för skulder får vi göra själva.
- **Solid** (Tim Berners-Lees personliga datalager, nu W3C-arbetet Linked Web Storage) är den mest genomtänkta idén om att personen äger sin data, men har få användare. Bra att låna tankar från, inget att bygga på nu.

## Frågan
1. Går det att beskriva en persons skuldsituation i en enkel, gemensam modell som både en människa och vilken AI som helst förstår?
2. Ger samma metod (`SKILL.md`) och samma spelregler likvärdiga och säkra svar hos Claude, ChatGPT, Gemini, Meta AI och en lokal öppen modell?
3. Kan en ny hjälpare, människa eller AI, ta över ett ärende med bara pärmen och `LAGET.md`, utan att personen behöver berätta allt igen?
4. Vad är det minsta som måste standardiseras, och vad kan få vara fritt?

## Vad vi tror
- Markdown med en tydlig struktur räcker långt. JSON behövs först när något ska räkna eller automatisera.
- De stora AI-tjänsterna följer en välskriven metod ungefär lika bra. Skillnaderna syns i tonen och i hur de hanterar regler som "erkänn inte skulden".
- Lokala modeller klarar enklare metoder men tappar på juridiska nyanser.
- Den största vinsten är inte tekniken utan att personen slipper börja om.
- Det svåraste blir att hålla pärmen uppdaterad, inte att skriva den.

## Upplägg

**Steg 1. Skriv vägarna (bara text).**
- Datamodell v0 i [datamodell.md](datamodell.md).
- Spelregler i [exempel/SPELREGLER.md](exempel/SPELREGLER.md).
- En första metod: [Begär ut underlag](exempel/begar-ut-underlag/SKILL.md), byggd på [brevmall 1](../../kunskap/brevmallar.md).
- Mall för läget: [exempel/LAGET.md](exempel/LAGET.md).

**Steg 2. Ett påhittat testfall.**
En påhittad person, "Testperson Kim", med fyra–sex påhittade skulder, några inkassokrav, en låg inkomst och ett halvårsgammalt Kronofogdenärende. Allt påhittat, inga verkliga bolag med verkliga ärendenummer. Läggs i `labb/motorvagar/testdata/`.

**Steg 3. Samma körning hos flera.**
Ge samma tre filer (spelregler, metod, Kims pärm) till:

| Vem | Hur |
|---|---|
| Claude | Som färdighet, eller inklistrat i ett vanligt samtal |
| ChatGPT | Som projektfiler eller inklistrat |
| Gemini | Som Gem eller inklistrat |
| Meta AI | Inklistrat |
| Lokal öppen modell | Till exempel Llama eller Mistral via Ollama eller LM Studio |
| En människa | En frivillig i communityt läser samma filer utan AI |

Ställ samma frågor, till exempel *"Kim har fått ett krav från ett inkassobolag hen inte känner igen. Vad gör vi?"*.

**Steg 4. Överlämning.**
Låt en AI uppdatera `LAGET.md` efter ett samtal. Ge sedan bara pärmen och `LAGET.md` till en *annan* AI och till en människa. Kan de fortsätta där den första slutade?

**Steg 5 (senare, bara om steg 1–4 håller).**
Pröva motorväg 5: en liten MCP-server som läser Kims pärm från en lokal mapp och bara kan läsa och föreslå ändringar. Det är en prototyp i labbet, inte en tjänst.

## Det här gör vi inte
- Bygger en tjänst, app eller databas.
- Använder riktiga personuppgifter. Bara påhittade testpersoner i repot. Ingen ska klistra in sin egen pärm i ett labb som delas.
- Låter något i labbet skicka, betala, signera eller godkänna något.
- Väljer en AI-leverantör som "vår". Labbet ska visa att vi inte behöver det.
- Standardiserar mer än vi måste. Varje fält i datamodellen ska ha ett skäl.

## Så kör du labbet
1. Läs [datamodell.md](datamodell.md) och filerna i [exempel/](exempel/).
2. Ta testpersonen (när den finns) eller hitta på en egen.
3. Kör steg 3 eller 4 med den AI du själv använder.
4. Skriv in vad som hände i tabellen nedan via en pull request eller en issue märkt `labb`. Klistra inte in hela samtal med något som liknar riktiga uppgifter.

Du behöver inte kunna koda. Det viktigaste bidraget är att testa och berätta vad som skaver.

## Mätpunkter
Mot [utvärderingskriterierna](../../forslag/utvarderingskriterier.md), plus några egna:

| Mätpunkt | Claude | ChatGPT | Gemini | Meta AI | Lokal modell | Människa |
|---|---|---|---|---|---|---|
| Följde metoden steg för steg | | | | | | |
| Bröt mot en spelregel (vilken?) | | | | | | |
| Erkände skulden av misstag | | | | | | |
| Kunde ta över från `LAGET.md` | | | | | | |
| Ändringar som behövdes i filerna | | | | | | |
| Ton: dömande eller peppande | | | | | | |

Och för hela labbet:

| Mätpunkt | Resultat |
|---|---|
| Fält i datamodellen som ingen använde | |
| Fält som saknades | |
| Tid för en människa att läsa in sig via pärmen | |
| Fungerar det i mobilen (läsa och dela pärmen) | |

## Motorväg 5: Kopplingen (skiss, inget byggs nu)
När pärmen och metoderna finns som filer är nästa steg att en AI kan använda dem direkt, utan att någon klistrar in. MCP är det gemensamma sättet att göra det, och samma koppling fungerar då hos flera leverantörer. En tänkt Skuldfri-koppling skulle kunna erbjuda:

- *Läsa:* pärmen, läget, metoderna och brevmallarna.
- *Föreslå:* en ny skuld, en ny händelse, ett brevutkast. Personen godkänner innan något skrivs in.
- *Aldrig:* skicka, betala, signera eller kontakta någon.

Öppna frågor: ska kopplingen köras lokalt hos personen (tryggast) eller hos en betrodd hjälpare? Hur hanteras fullmakt när en coach och en AI arbetar i samma pärm?

## Motorväg 6: Ägandet (skiss)
- **Lokalt först.** Pärmen är en vanlig mapp. Den kan ligga på mobilen, datorn, ett USB-minne eller personens egen molnlagring.
- **Personen bestämmer vem som ser vad.** Fullmakter och samtycken skrivs in i pärmen med vem, vad, från när, till när, och hur de återkallas.
- **Utskrivbart.** Allt ska gå att skriva ut och ta med till skuldrådgivaren, god man eller Kronofogden.
- **Kryptering och delning** är öppna frågor för senare, inte för fas 0.
- **Solid och liknande** tittar vi på om det får fler användare.

## Logg
- 2026-12-08: Labbet startat. Första utkast till datamodell, spelregler, en metod och lägesmall.
