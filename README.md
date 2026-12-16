# Jõulukuldvillak

Pidulik eestikeelne jõuluteemaline **Kuldvillak** (6 kategooriat, 30 küsimust + **Finaalvillak**), mis töötab puhta staatilise veebilehena ilma ühegi serveri või ehitusetapita — ideaalne otse **GitHub Pagesis** majutamiseks.

## Võimalused

- **6 jõulukategooriat × 5 raskusastet (100–500 p)**: *Eesti jõulukombed*, *Jõulufilmid*, *Jõululaulud*, *Jõulud laias ilmas*, *Jõuluvana & põdrad* ning *Jõulumaitsed*.
- **1–6 võistkonda**: kohandatavad nimed, automaatne punktiseisu ja mängitud ruutude salvestamine (`localStorage`), käsitsi punktide korrigeerimine (`+` / `−`) ning valimisjärjekorra jälgimine.
- **Kuldne üllatus (Päevavillak)**: valikuline reegel, mis peidab lauale 2 panustamisruutu.
- **Päris Kuldvillaku punktiarvestus**: vale vastus lahutab punktid ja jätab teistele tiimidele võimaluse vastus „varastada“; õige vastus annab punktid ja järgmise küsimuse valimise õiguse.
- **Finaalvillak**: panuste lukustamine finaalkategooria põhjal, 30-sekundiline mõtlemisaeg, vastuste hindamine ja võitjate autasustamine.
- **Sisseehitatud küsimuste redaktor**: muuda küsimusi otse brauseris või laadi ühe klõpsuga alla uus `questions.js` fail.

## Kuidas hostida GitHub Pagesis

1. Lükka failid (`index.html`, `styles.css`, `questions.js`, `app.js`, `.nojekyll`) oma GitHubi repositooriumi `main` harusse:
   ```bash
   git add .
   git commit -m "Lisa Jõulukuldvillak"
   git push -u origin main
   ```
2. Ava GitHubis oma repositoorium → **Settings** → vasakult menüüst **Pages**.
3. Jaotises **Build and deployment**:
   - **Source**: vali `Deploy from a branch`
   - **Branch**: vali `main` ja kaustaks `/ (root)` → klõpsa **Save**.
4. Mõnekümne sekundi pärast on mäng avalikult kättesaadav aadressil:
   `https://<sinu-kasutajanimi>.github.io/kuldvillak/`

## Oma küsimuste lisamine

Küsimuste muutmiseks on kaks mugavat viisi:
1. **Otse mängus**: klõpsa üleval paremal nuppu **Küsimused**, tee muudatused ja klõpsa **Laadi alla `questions.js`**, seejärel asenda fail repositooriumis.
2. **Koodis**: ava [`questions.js`](./questions.js) tekstiredaktoris või otse GitHubi veebivaates ja muuda tekste.
