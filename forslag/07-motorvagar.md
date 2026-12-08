# 07. Motorvägar: gemensam infrastruktur i stället för en tjänst

> 📝 **Utkast.** Den här texten är ett första förslag och öppen för ändring. [Föreslå en ändring](https://github.com/joelkvarnsmyr/skuldfri/edit/main/forslag/07-motorvagar.md) eller [diskutera den](https://github.com/joelkvarnsmyr/skuldfri/issues/new/choose).

**Läge:** Utkast
**Labb:** [motorvagar](../labb/motorvagar/)
**Diskussion:** [starta en](https://github.com/joelkvarnsmyr/skuldfri/issues/new?template=forslag.yml)

## Problemet
Den som får hjälp i dag blir ofta inlåst: i en app, hos en rådgivare, i en AI-chatt. Byter man, börjar man om. Berättelsen, papperen och planen måste dras en gång till, och det är precis det som tar slut på orken.

Om Skuldfri bygger *en tjänst* upprepar vi samma sak. Den blir beroende av ett företag, en AI-leverantör och några få personer som kan koden.

## Idén
Vi bygger vägarna, inte bilarna. En **motorväg** är en öppen överenskommelse om hur något beskrivs och flyttas: hur en skuld skrivs ner, hur en metod beskrivs, hur ett ärende lämnas över. Alla som följer överenskommelsen kan köra på vägen: en människa med papper och penna, en coach i communityt, en god man, eller en AI från Anthropic, OpenAI, Google, Meta eller en modell som körs hemma.

Sett från personen: allt om min situation ligger i *min pärm*, i ett format som går att läsa för både människor och maskiner. Jag kan ge pärmen till en coach, till Claude i dag och till ChatGPT i morgon, och de förstår den lika bra. Ingen äger mina uppgifter utom jag.

Sex tänkta motorvägar beskrivs i [labbet](../labb/motorvagar/).

## Vem passar det för, och vem inte?
- Passar alla som får hjälp av flera (rådgivare, anhörig, god man, AI) och som inte ska behöva berätta allt igen.
- Gör ingenting för den som bara vill prata med en människa i dag. Det är också okej: motorvägarna ska fungera även utan AI.
- Risk att det blir för tekniskt. Allt måste ha en enkel version på papper eller som ett vanligt dokument.

## Vad vi vet
- MCP (Model Context Protocol) och AGENTS.md ligger sedan december 2025 i Agentic AI Foundation under Linux Foundation, och MCP stöds av bland andra Claude, ChatGPT, Gemini och Microsoft Copilot ([MCP-bloggen, 2025-12-09](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)).
- Agent Skills (färdigheter som mappar med en `SKILL.md`) har också lämnats till samma stiftelse och sägs vara inbyggt i över 70 agentplattformar ([Claude changelog, oktober 2026](https://claude.com/changelog/agent-skills-agentic-ai-foundation)).
- Det finns ingen standard för att flytta AI-samtal och minne mellan leverantörer. Varje tjänst exporterar egen JSON ([CDT, 2026-10-28](https://cdt.org/insights/ai-data-portability-that-preserves-privacy-is-possible-cdt-built-a-new-software-tool-to-prove-it/)).
- EU:s förslag om öppen finans (FIDA) är uppsatt på kommissionens lista för tillbakadragande i november 2026 ([Open Banking Tracker](https://www.openbankingtracker.com/blog/state-of-fida-financial-data-access-regulation)). Vi kan alltså inte vänta på en EU-standard för ekonomidata.

## Vad vi tror men inte vet
- Att samma metod och samma testdata ger likvärdiga svar hos olika AI-leverantörer.
- Att en liten, egen datamodell räcker, och att vi inte behöver anpassa oss till bankstandarder som ISO 20022.
- Att människor faktiskt orkar hålla en pärm levande om AI hjälper till.

## Risker
- **Personuppgifter.** En samlad pärm är känslig. Läcker den, läcker allt. Därför: lokalt först, personen äger, inget i repot.
- **Falsk trygghet.** En snygg modell gör inte råden rätt. Metoderna behöver granskas av människor med kunskap.
- **Överbyggnad.** Vi kan fastna i att rita vägar ingen kör på. Labbet ska därför prövas mot riktiga (påhittade) fall direkt.

## Hur det kan prövas
Se [labbet motorvagar](../labb/motorvagar/). Kort: skriv en första datamodell, en metod och en överlämning, och kör samma sak hos minst fyra AI-leverantörer och hos en människa. Mät vad som håller.

## Utvärderingar
*Inga än.*
