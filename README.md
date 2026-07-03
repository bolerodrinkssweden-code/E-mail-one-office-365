# E-postmigrering – checklista (one.com → egen Microsoft 365)

En liten sida med en interaktiv checklista som kunden bockar av själv, och som du kan följa live utan att kunna ändra av misstag.

## Vad ingår

- `index.html` – hela sidan (design, checklista, exempel-bubblor)
- `netlify/functions/progress.js` – sparar/hämtar status (ingen egen databas behövs, Netlify sköter lagringen)
- `netlify.toml`, `package.json` – konfiguration

## Så deployar du (rekommenderat sätt, så att sparfunktionen fungerar)

1. Lägg mappen i ett GitHub-repo (nytt eller befintligt).
2. Gå till [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → välj GitHub-repot.
3. Netlify läser `netlify.toml` automatiskt (publish-mapp `.`, functions-mapp `netlify/functions`). Klicka **Deploy**.
4. Efter någon minut har du en URL, t.ex. `https://ditt-namn.netlify.app`.

*Alternativ:* om du hellre kör Netlify CLI lokalt: `netlify deploy --prod` i mappen (kräver att du är inloggad med `netlify login`).

Drar du bara in mappen i Netlifys "deploy manually"-ruta utan GitHub fungerar sidan, men sparfunktionen kan då sakna sitt beroende (`@netlify/blobs`) eftersom `npm install` aldrig körs. Git-vägen ovan är säkrast.

## Så använder du sidan

1. Öppna din nya URL utan något efter `/` (t.ex. `https://ditt-namn.netlify.app`).
2. Skriv kundens namn (t.ex. "Bolero Drinks") → **Skapa länkar**.
3. Du får två länkar:
   - **Länk till kunden** – skicka den. Kunden bockar av allteftersom, ingen inloggning behövs.
   - **Din uppföljningslänk** – behåll den själv. Samma checklista, men i läsläge, så du ser exakt vad som är klart och när det senast uppdaterades, utan att kunna bocka av av misstag.
4. Vill du starta om för en ny kund, gå tillbaka till startsidan (utan `?kund=…`) och upprepa.

Status sparas per kund-namn (URL:ens `?kund=`-del), så samma två länkar fungerar hela vägen tills migreringen är klar.
