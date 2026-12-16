# Jõulukuldvillak

Eestikeelne jõuluteemaline **Kuldvillak** 4 erineva küsimustekomplektiga (kokku **120 küsimust + 4 Finaalvillakut**), mis töötab täielikult staatilise veebilehena ja sobib otse **GitHub Pagesis** majutamiseks.

## Küsimuste komplektid

- **1. Pühadeõhtu** (*Mõõdukas*) — Eesti jõulud, jõulukino, tuntud jõuluviisid, pühadetoit & jook, talv & loodus, jõuluvana maailm.
- **2. Talveklassika** (*Mõõdukas*) — Eesti talv & pühad, ekraanilemmikud, laulud & muusika, jõululaud & köök, pühade sümbolid, kingikott & ajalugu.
- **3. Pere & sõbrad** (*Veidi lihtsam*) — Päkapiku töökoda, perefilmid & multikad, laulame kaasa, magusad pühad, ümber maailma, talveilm & taevas.
- **4. Mälumängur** (*Krõbedam*) — Eesti jõulukombed, jõulufilmid, jõululaulud, jõulud laias ilmas, jõuluvana & põdrad, jõulumaitsed.

Komplekti saab vahetada menüüs **Seaded** (kas alustades nullist uut mängu või säilitades tiimide senise punktiseisu järgmiseks vooruks).

## Võimalused

- **1–6 võistkonda**: kohandatavad nimed, automaatne seisude salvestamine (`localStorage`) ja punktide korrigeerimine otse pultidelt.
- **Paindlik punktiarvestus**: igas küsimuses saab anda `+` või `−` punkte ühele, mitmele või kõigile tiimidele.
- **Hõbevillak ja Finaalvillak**: 2 peidetud panustamisruutu mängulaual ning lõpuvoor panuste ja lõpptabeliga.
- **Küsimuste redaktor**: muuda kõiki 4 komplekti otse brauseris ja laadi soovi korral alla uuendatud `questions.js`.

## Kuidas hostida GitHub Pagesis

1. Ava GitHubis repositooriumi **Settings → Pages**.
2. Jaotises **Build and deployment** vali **Source**: `Deploy from a branch`, haruks `main` ja kaustaks `/ (root)` → **Save**.
