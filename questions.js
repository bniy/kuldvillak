/**
 * Jõulukuldvillak — Küsimustekomplektid (4 täismahus komplekti: 120 küsimust + 4 Finaalvillakut)
 * Iga kategooria raskusaste kasvab astmeliselt 100 -> 500 ilma vastust reetvate vihjeteta.
 */
window.QUESTION_SETS = [
  // =========================================================================
  // KOMPLEKT 1: Pühadeõhtu (Mõõdukas — vaikimisi komplekt)
  // =========================================================================
  {
    id: "komplekt-1",
    name: "1. Pühadeõhtu",
    difficulty: "Mõõdukas",
    description: "Eesti jõulud, jõulukino, tuntud viisid, pühadetoit, talveloodus ja jõuluvana maailm.",
    categories: [
      {
        title: "Eesti jõulud",
        questions: [
          {
            points: 100,
            clue: "Lapsed panevad advendiajal aknalauale just selle jalanõu, et päkapikk saaks sinna öösel maiustusi tuua.",
            answer: "Mis on suss?",
            note: "Mõnes peres riputatakse üles ka jõulusokk."
          },
          {
            points: 200,
            clue: "Seda hapendatud köögivilja hautatakse Eesti jõululaual sageli searasva, õuna, mee või porgandiga.",
            answer: "Mis on hapukapsas (praekapsas)?",
            note: "Hapukapsas kuulub koos seaprae ja verivorstiga klassikalisse Eesti jõulukolmikusse."
          },
          {
            points: 300,
            clue: "Nelja pühapäeva jooksul enne jõule süüdatakse kodudes igal nädalal üks uus küünal. Kuidas nimetatakse seda jõulude ootuse aega?",
            answer: "Mis on advent (advendiaeg)?",
            note: "Sõna tuleb ladinakeelsest väljendist adventus Domini ehk Issanda tulemine."
          },
          {
            points: 400,
            clue: "Rahvakalendri järgi kestavad jõulupühad 6. jaanuarini, mil kuusk traditsiooniliselt toast välja viiakse. Mis tähtpäev on 6. jaanuaril?",
            answer: "Mis on kolmekuningapäev?",
            note: "Põhjamaades ja vanas Tallinnas pikendati pühadeaega vahel veel nädala võrra nuudi- ehk kanutipäevani (13. jaanuar)."
          },
          {
            points: 500,
            clue: "Kui Tallinna raekoja aknalt kuulutatakse jõulurahu välja 24. detsembril, siis üle-eestiline jõulurahu kuulutatakse igal kolmandal advendil välja just selles maakonnalinnas.",
            answer: "Mis on Jõgeva?",
            note: "Eesti külmapealinnas Jõgeval kuulutatakse üle-eestilist jõulurahu välja alates 2006. aastast."
          }
        ]
      },
      {
        title: "Jõulukino",
        questions: [
          {
            points: 100,
            clue: "Filmis „Üksinda kodus 2“ istub Kevin lennujaamas valele lennukile ja maandub Florida asemel just selles suurlinnas.",
            answer: "Mis on New York?",
            note: "Kevin peatub isa krediitkaardiga kuulsas Plaza hotellis Central Parki ääres."
          },
          {
            points: 200,
            clue: "Mis nime kannab Disney animafilmi „Lumekuninganna ja igavene talv“ (Frozen) rõõmsameelne lumememm, kes unistab soojast suvest?",
            answer: "Kes on Olaf?",
            note: "Eestikeelses dublaažis andis Olafile hääle Karol Kuntsel."
          },
          {
            points: 300,
            clue: "Selles 2004. aasta jõuluanimatsioonis sõidab jõuluvanasse kahtlev poiss jõuluööl salapärase aururongiga põhjapoolusele.",
            answer: "Mis on „Polaarekspress“ (The Polar Express)?",
            note: "Tom Hanks kehastas liikumispüüde abil filmis kuut eri tegelast, sealhulgas rongikonduktorit."
          },
          {
            points: 400,
            clue: "Selles 2006. aasta romantilises jõulukomöödias vahetavad Cameron Diaze ja Kate Winsleti tegelased pühadeks omavahel kodud — üks kolib Los Angelesse ja teine lumisesse Inglise maakülla.",
            answer: "Mis on „Puhkus“ (The Holiday)?",
            note: "Meeste peaosi mängivad filmis Jude Law ja Jack Black."
          },
          {
            points: 500,
            clue: "2003. aasta jõulukomöödias „Päkapikk“ (Elf) kasvab jõuluvana töökojas üles tavaline inimene Buddy. Milline pikka kasvu Ameerika koomik ja näitleja kehastab Buddyt?",
            answer: "Kes on Will Ferrell?",
            note: "Buddy rändab filmis põhjapooluselt New Yorki oma pärisisa otsima."
          }
        ]
      },
      {
        title: "Tuntud jõuluviisid",
        questions: [
          {
            points: 100,
            clue: "Millise puu haljastest okstest lauldakse tuntud jõululaulus, mille saksakeelne algpealkiri on „O Tannenbaum“?",
            answer: "Mis on kuusepuu („Oh kuusepuu“)?",
            note: "Saksakeelne „Tannenbaum“ tähendab täpsemalt nulgu, eesti keeles aga lauldakse kuusepuust."
          },
          {
            points: 200,
            clue: "Kuidas kõlab eesti keeles tuntud talve- ja jõululaulu „Winter Wonderland“ pealkiri („Kellad helisevad, kas sa kuuled...“)?",
            answer: "Mis on „Talvevõlumaa“?",
            note: "Eestikeelsed sõnad kirjutas laulule Vello Salumets."
          },
          {
            points: 300,
            clue: "See Kanada laulja on oma 2011. aasta megamenuka albumiga „Christmas“ saanud hüüdnimeks moodsa aja jõuluhääl, kes ärkab igal novembril „talveunest“.",
            answer: "Kes on Michael Bublé?",
            note: "Albumit on üle maailma müüdud enam kui 16 miljonit eksemplari."
          },
          {
            points: 400,
            clue: "1989. aastal ilmunud ülipopulaarse jõulukasseti ja -albumi „Kauneid jõule“ salvestas just see Eesti popansambel.",
            answer: "Mis on Karavan?",
            note: "Karl Madise juhitud Karavani jõuluplaadid kõlavad Eesti kodudes pühade ajal tänaseni."
          },
          {
            points: 500,
            clue: "Kuulus talvelaul „Jingle Bells“ („Aisakell“) kirjutati 1857. aastal USA-s algselt hoopis ühe teise Ameerika püha, mitte jõulude tähistamiseks. Mis pühaks see loodi?",
            answer: "Mis on tänupüha (Thanksgiving)?",
            note: "Lisaks oli „Jingle Bells“ 1965. aastal esimene laul, mida astronaudid kosmoses pillidel mängisid."
          }
        ]
      },
      {
        title: "Pühadetoit & jook",
        questions: [
          {
            points: 100,
            clue: "Oranž tsitrusvili, mille koorimise lõhn seostub Eestis kohe detsembrikuu, susside ja kingikottidega.",
            answer: "Mis on mandariin (või klementiin)?",
            note: "Klementiin on mandariini ja magusa apelsini ristand, millel on tavaliselt vähem seemneid."
          },
          {
            points: 200,
            clue: "Magushapu punane metsamarjamoos, mis käib lahutamatult Eesti verivorstide kõrvale.",
            answer: "Mis on pohlamoos?",
            note: "Pohlad säilivad tänu looduslikule bensoehappele hästi ka vähese suhkruga."
          },
          {
            points: 300,
            clue: "Traditsiooniline külm liharoog Eesti jõululaual, mida keedetakse pikalt kootidest, jahutatakse vormis tarrendiks ning süüakse äädika, mädarõika või sinepiga.",
            answer: "Mis on sült?",
            note: "Õige eesti sült tarretub kontidest keedetud loodusliku kollageeni abil ilma želatiini lisamata."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse USA-s ja Suurbritannias populaarset rammusat pühadejooki, mida valmistatakse vahustatud munadest, piimast, koorest, suhkrust ja muskaatpähklist?",
            answer: "Mis on eggnog (munaliköör / munapunš)?",
            note: "Täiskasvanute versioonile lisatakse sageli ka sorts rummi, brändit või burbooni."
          },
          {
            points: 500,
            clue: "Kuidas nimetatakse Itaaliast pärit kõrget kuplikujulist rosinate ja suhkrustatud puuviljadega pühadesaia, mida müüakse detsembris suurtes kinkekarpides?",
            answer: "Mis on panettone?",
            note: "Milanost pärit panettone tainast kergitatakse õhulise tekstuuri saamiseks juuretisega mitu ööpäeva."
          }
        ]
      },
      {
        title: "Talv & loodus",
        questions: [
          {
            points: 100,
            clue: "See musta pealae ja erkpunase kõhuga talilind on sagedane modell põhjamaistel jõulukaartidel ja -markidel.",
            answer: "Mis on leevike?",
            note: "Erkpunane kõht on ainult isaslinnul; emaslinnu kõhualune on hallikaspruun."
          },
          {
            points: 200,
            clue: "Mitu sümmeetrilist haru ehk tippu on tavalisel looduslikul lumehelbel?",
            answer: "Mis on kuus (6)?",
            note: "Kuusnurkne kuju tuleneb veemolekulide paiknemisest jääkristalli võres."
          },
          {
            points: 300,
            clue: "Jõulukaartidel joonistatakse jääkarusid ja pingviine sageli koos lumes mängima. Miks ei kohtu nad vabas looduses tegelikult mitte kunagi?",
            answer: "Mis on see, et jääkarud elavad põhjapoolkeral (Arktikas) ja pingviinid lõunapoolkeral?",
            note: "Looduslikult elavad pingviinid peaaegu eranditult lõunapoolkeral, jääkarud aga ainult Arktikas."
          },
          {
            points: 400,
            clue: "Paljud pered toovad jõuludeks hariliku kuuse asemel tuppa ühe teise okaspuu perekonna esindaja, sest selle pehmed lapikud okkad ei torgi ega pudene kuivades põrandale. Mis puu see on?",
            answer: "Mis on nulg?",
            note: "Eriti levinud jõulupuu on istandustes kasvatatud kaukaasia nulg."
          },
          {
            points: 500,
            clue: "Inglise ja Ameerika jõulutraditsioonis riputatakse ukseavasse valgete marjadega poolparasiitne igihaljas taim (inglise keeles mistletoe), mille all kohtudes tuleb suudlus anda. Mis on selle taime eestikeelne nimi?",
            answer: "Mis on puuvõõrik?",
            note: "Puuvõõrik kasvab looduses kerajate puhmastena lehtpuude okstel ja on viimastel aastakümnetel levinud ka Lõuna-Eestisse."
          }
        ]
      },
      {
        title: "Jõuluvana maailm",
        questions: [
          {
            points: 100,
            clue: "Millise majaosa kaudu laskub jõuluvana ingliskeelsetes jõululugudes öösel elutuppa kinke kuuse alla panema?",
            answer: "Mis on korsten?",
            note: "Seepärast riputataksegi jõulusokid traditsiooniliselt kaminasimsile."
          },
          {
            points: 200,
            clue: "Eestis peab kingisaaja jõuluvana ees paki lunastamiseks enamasti laulma või lugema just seda.",
            answer: "Mis on luuletus (salm)?",
            note: "Jõulusalmi lugemise komme on Eestis märksa tugevam kui enamikus Lääne-Euroopa riikides."
          },
          {
            points: 300,
            clue: "Millist jooki ja millist küpsetist jäetakse USA-s ja Kanadas jõuluööl jõuluvanale kuuse juurde lauale kehakinnituseks?",
            answer: "Mis on piim ja küpsised?",
            note: "Suurbritannias jäetakse jõuluvanale piima asemel tihti hoopis klaasike šerrit ja porgand põhjapõdrale."
          },
          {
            points: 400,
            clue: "Soomes Rovaniemi Jõuluvana külas on maapinnale märgitud üks kuulus geograafiline joon (laiuskraad umbes 66°33′), mille ületamise eest saavad külastajad ka tunnistuse. Mis joon see on?",
            answer: "Mis on põhjapolaarjoon (polaarjoon)?",
            note: "Polaarjoonest põhja pool esinevad suvel polaarpäev ja talvel polaaröö."
          },
          {
            points: 500,
            clue: "Hollandis tähistatakse detsembri alguses jõuluvana eelkäija Sinterklaasi püha. Millise sõiduvahendiga saabub Sinterklaas legendi järgi igal sügisel Hispaaniast Hollandisse?",
            answer: "Mis on aurulaev (laev)?",
            note: "Sinterklaasi laeva pidulikku saabumist sadamasse kantakse Hollandi televisioonis otse üle."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Jõulud kalendris",
      clue: "Kui Eestis peetakse peamist jõuluõhtut 24. detsembril ning USA-s ja Suurbritannias avatakse kingitused 25. detsembri hommikul, siis millisel kuupäeval (ja kuul) tähistavad esimest jõulupüha Juliuse kalendrit järgivad õigeusu kirikud?",
      answer: "Mis on 7. jaanuar?",
      note: "Vana ehk Juliuse kalendri ja praeguse Gregoriuse kalendri vahe on 20. ja 21. sajandil 13 päeva (25. detsember + 13 päeva = 7. jaanuar)."
    }
  },

  // =========================================================================
  // KOMPLEKT 2: Talveklassika (Mõõdukas)
  // =========================================================================
  {
    id: "komplekt-2",
    name: "2. Talveklassika",
    difficulty: "Mõõdukas",
    description: "Eesti talv, ekraanilemmikud, muusika, jõuluköök, pühade sümbolid ja kingikoti ajalugu.",
    categories: [
      {
        title: "Eesti talv & pühad",
        questions: [
          {
            points: 100,
            clue: "Kuidas nimetatakse eesti keeles 24. detsembrit ehk päeva vahetult enne esimest jõulupüha?",
            answer: "Mis on jõululaupäev?",
            note: "Alates 2005. aastast on jõululaupäev Eestis ka riigipüha ja puhkepäev."
          },
          {
            points: 200,
            clue: "Millise Eesti linna Raekoja platsil peetakse igal talvel kuulsat jõuluturgu, mis valiti 2019. aastal Euroopa parimaks jõuluturuks?",
            answer: "Mis on Tallinn?",
            note: "Tallinna jõuluturu keskpunktiks on sajanditepikkuse traditsiooniga Raekoja platsi kuusk."
          },
          {
            points: 300,
            clue: "Astronoomilise talve alguses detsembri lõpus saab üks Eesti linn ametlikult talvepealinna tiitli. Mis linn see on?",
            answer: "Mis on Otepää?",
            note: "Kevadpealinn on Türi, suvepealinn Pärnu ja sügispealinn Narva."
          },
          {
            points: 400,
            clue: "Kuidas nimetati Eestis vanasti aastavahetuse pühi (skandinaavia laensõnaga „uus aasta“), mida Nõukogude perioodil tähistati ametlikult jõulude asemel?",
            answer: "Mis on näärid?",
            note: "Jõuluvana asemel käis sel ajal lastel külas näärivana."
          },
          {
            points: 500,
            clue: "13. detsembril tähistatakse Rootsis ja Eesti rannarootsi aladel valgusepüha, mil valges rüüs neiu kannab peas põlevate küünaldega pärga. Mis päev see on?",
            answer: "Mis on luutsinapäev (püha Lucia päev)?",
            note: "Püha Lucia nime seostatakse ladinakeelse sõnaga lux ehk valgus."
          }
        ]
      },
      {
        title: "Ekraanilemmikud",
        questions: [
          {
            points: 100,
            clue: "Millises ülipopulaarses Disney animafilmis on kuninganna Elsa võluvõimeks luua kätega lund ja jääd?",
            answer: "Mis on „Lumekuninganna ja igavene talv“ (Frozen)?",
            note: "Film on inspireeritud Hans Christian Anderseni muinasjutust „Lumekuninganna“."
          },
          {
            points: 200,
            clue: "Mis on filmi „Üksinda kodus“ peategelase Kevini ja tema suure perekonna perekonnanimi?",
            answer: "Mis on McCallister?",
            note: "Kevini täisnimi filmis on Kevin McCallister."
          },
          {
            points: 300,
            clue: "Selles Janno Põldma ja Heiki Ernitsa 2001. aasta Eesti joonisfilmis satuvad kaks väikest putukat Tim ja Mia koos maha saetud metsakuusega inimeste tuppa.",
            answer: "Mis on „Lepatriinude jõulud“?",
            note: "Tegu oli esimese täispika Eesti animafilmiga, mis jõudis kinolevisse."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse Tim Burtoni 1993. aasta kultuslikku nukufilmi, kus Halloweeni-linna kõrvitsakuningas Jack Skellington otsustab jõuluvana ameti üle võtta?",
            answer: "Mis on „Jõulueelne õuduslugu“ (The Nightmare Before Christmas)?",
            note: "Filmi lavastas Henry Selick Tim Burtoni loo ja tegelaskujude põhjal."
          },
          {
            points: 500,
            clue: "Selles Frank Capra 1946. aasta mustvalges Ameerika jõuluklassikas näitab kaitseingel Clarence meeleheitel pereisale George Baileyle, milline oleks kodulinn siis, kui mees poleks kunagi sündinud. Mis film see on?",
            answer: "Mis on „See imeline elu“ (It's a Wonderful Life)?",
            note: "James Stewarti peaosaga filmist sai USA televisiooni üks armastatumaid jõulutraditsioone."
          }
        ]
      },
      {
        title: "Laulud & muusika",
        questions: [
          {
            points: 100,
            clue: "Lõpeta tuntud Eesti talvelaulu esimene rida ühe sõnaga: „Küll on kena kelguga hangest alla ...“",
            answer: "Mis on „lasta“?",
            note: "Laulu sõnad avaldas Reinhold Kamsen 1913. aastal ukraina rahvaviisi järgi."
          },
          {
            points: 200,
            clue: "Millises keeles lauldakse nimirida José Feliciano kuulsas pühadehitis „Feliz Navidad“?",
            answer: "Mis on hispaania keel?",
            note: "„Feliz Navidad, próspero año y felicidad“ tähendab häid jõule, edukat aastat ja õnne."
          },
          {
            points: 300,
            clue: "Kust maalt tulevad kolm tegelast armastatud lastelaulus „Piparkoogipoisid“ („Me kolmekesi tuleme...“)?",
            answer: "Mis on Präänikutemaalt (Präänikutemaa)?",
            note: "Rootsi lastelaulu eestikeelsed sõnad tõlkis Heljo Mänd."
          },
          {
            points: 400,
            clue: "See Pjotr Tšaikovski muinasjutuline ballett, kus jõuluõhtul ärkab ellu puust mängusõdur ja võitleb Hiirekuningaga, kuulub igal detsembril maailma teatrite mängukavva.",
            answer: "Mis on „Pähklipureja“?",
            note: "Ballett esietendus Peterburis 1892. aastal."
          },
          {
            points: 500,
            clue: "1984. aastal salvestasid Briti ja Iiri popstaarid (sh Bono, Sting ja George Michael) heategevusliku jõuluhiti „Do They Know It's Christmas?“. Mis nime kandis see supergrupp?",
            answer: "Mis on Band Aid?",
            note: "Algatuse vedajad Bob Geldof ja Midge Ure korraldasid järgmisel suvel ka kuulsa Live Aidi kontserdi."
          }
        ]
      },
      {
        title: "Jõululaud & köök",
        questions: [
          {
            points: 100,
            clue: "Millise looma lihast küpsetatakse Eestis traditsiooniline krõbeda kamaraga jõulupraad?",
            answer: "Mis on siga (sealiha / seapraad)?",
            note: "Vanasti tapeti jõuludeks nuumsiga, millest jätkus nii praeks, süldiks kui vorstiks."
          },
          {
            points: 200,
            clue: "Kuldkollane magushapu hoidis nelgi ja kaneeliga marineeritud suurest aedviljast, mis käib Eestis verivorsti ja prae kõrvale.",
            answer: "Mis on kõrvitsasalat (marineeritud kõrvits)?",
            note: "Nelgiterad annavad marineeritud kõrvitsale iseloomuliku jõulumaitse."
          },
          {
            points: 300,
            clue: "Millisest teraviljast keedetakse piimaga Põhjamaade traditsiooniline valge jõulupuder, mille sisse peidetakse üks õnnemandel?",
            answer: "Mis on riis (riisipuder)?",
            note: "Sajandeid tagasi oli imporditud riis Põhjamaades kallis pidupäevatoit."
          },
          {
            points: 400,
            clue: "Prantsusmaa traditsiooniline jõulukook Bûche de Noël on šokolaadikreemiga kaetud rullbiskviit, mille pind kujundatakse kahvliga puukoore sarnaseks. Mida sõna „bûche“ tähendab ehk mida see kook sümboliseerib?",
            answer: "Mis on jõuluhalg (puuhalg)?",
            note: "Magustoit meenutab vana Euroopa kommet põletada koldes pühade ajal suurt jõuluhalgu."
          },
          {
            points: 500,
            clue: "Rootsi jõuluaja kuulsatele S-tähe kujulistele kollastele saiakestele (lussekatter) annab iseloomuliku kuldse värvi ja aroomi just see maailma kalleimaks peetav vürts.",
            answer: "Mis on safran?",
            note: "Safranit saadakse safrankrookuse kuivatatud emakasuudmetest."
          }
        ]
      },
      {
        title: "Pühade sümbolid",
        questions: [
          {
            points: 100,
            clue: "Punavalge triibuline kõvera jalutuskepi kujuline jõulukomm (candy cane) on traditsiooniliselt just selle värskendava maitsega.",
            answer: "Mis on piparmünt?",
            note: "Valge suhkrupulgake sai punased triibud ja piparmündimaitse 19. sajandi lõpus."
          },
          {
            points: 200,
            clue: "Mitu numbriga luuki on klassikalisel šokolaadi-advendikalendril?",
            answer: "Mis on 24?",
            note: "Luugid loevad detsembripäevi esimesest kuupäevast kuni jõululaupäevani."
          },
          {
            points: 300,
            clue: "Mitu küünalt on traditsioonilisel lauale pandaval ümmargusel advendipärjal?",
            answer: "Mis on neli (4)?",
            note: "Igal advendipühapäeval süüdatakse üks küünal juurde."
          },
          {
            points: 400,
            clue: "Eestis ja Skandinaavias särab detsembris paljudel aknalaudadel kolmnurkne elektriline advendiküünlajalg. Mitu pirni ehk küünalt sellel traditsiooniliselt on?",
            answer: "Mis on seitse (7)?",
            note: "Esimese elektrilise seitsmeharulise aknaküünlajala konstrueeris rootslane Oskar Andersson 1934. aastal."
          },
          {
            points: 500,
            clue: "Enne kui Saksamaal hakati 19. sajandil puhuma klaasist jõulukuule, riputati kuuseokstele söödavaid vilju, mille kuju järgi esimesed ümarad klaaskuulid loodi. Mis vilju kuusele riputati?",
            answer: "Mis on õunad?",
            note: "Pärimuse järgi hakkasid Lauscha klaasipuhujad klaasõunu valmistama aastal, mil õunasaak ikaldus."
          }
        ]
      },
      {
        title: "Kingikott & ajalugu",
        questions: [
          {
            points: 100,
            clue: "Millised väikesed punase tuttmütsiga tegelased on lugude järgi jõuluvana abilised ja piiluvad detsembris akende taga?",
            answer: "Kes on päkapikud?",
            note: "Põhjamaade rahvapärimuses on päkapiku eelkäijaks koduhaldjas tonttu ehk tomte."
          },
          {
            points: 200,
            clue: "Uue Testamendi jõululoo järgi sündis Jeesuslaps Juudamaal just selles linnas.",
            answer: "Mis on Petlemm?",
            note: "Maarja ja Joosep rändasid Petlemma Rooma keisri rahvaloenduse tõttu."
          },
          {
            points: 300,
            clue: "Millise suure sõja esimesel talvel ronisid Saksa ja Briti sõdurid jõuluõhtul läänerindel kaevikutest välja, laulsid koos jõululaule ja pidasid eikellegimaal maha kuulsa jõuluvaherahu?",
            answer: "Mis on Esimene maailmasõda?",
            note: "Spontaanne relvarahu leidis aset 1914. aasta jõulude ajal Belgias Ypres'i ümbruses."
          },
          {
            points: 400,
            clue: "Hommikumaa targad tõid piibliloo järgi vastsündinud Jeesusele kolm väärtuslikku kingitust: kulda, viirukit ja veel üht lõhnavat puuvaiku. Mis oli see kolmas kingitus?",
            answer: "Mis on mürr?",
            note: "Mürri kasutati antiikajal kalli salvide, parfüümide ja ravimite koostisosana."
          },
          {
            points: 500,
            clue: "Maailma esimene trükitud ja müügiks toodetud jõulukaart saadeti 1843. aastal postiga laiali just selles Euroopa pealinnas.",
            answer: "Mis on London?",
            note: "Esimese 1000 eksemplaris trükitud jõulukaardi tellis Londonis Sir Henry Cole, kasutades äsja loodud ühepennist postmarki."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Kirjandusklassika",
      clue: "Charles Dickensi kuulsas 1843. aasta jutustuses „Jõululugu“ (A Christmas Carol) külastavad ihnsat vanameest jõuluööl kolm jõuluvaimu. Mis on selle peategelase perekonnanimi, kelle järgi sai ingliskeelse nime ka koomiksite rikas part Onu Robert (Scrooge McDuck)?",
      answer: "Kes on (Ebenezer) Scrooge?",
      note: "Inglise keeles muutus sõna „scrooge“ selle raamatu mõjul kitsipunga üldnimeks."
    }
  },

  // =========================================================================
  // KOMPLEKT 3: Pere & sõbrad (Veidi lihtsam–mõõdukas)
  // =========================================================================
  {
    id: "komplekt-3",
    name: "3. Pere & sõbrad",
    difficulty: "Veidi lihtsam",
    description: "Päkapiku töökoda, perefilmid, kaasalaulmine, magusad pühad, maailma jõulud ja talveilm.",
    categories: [
      {
        title: "Päkapiku töökoda",
        questions: [
          {
            points: 100,
            clue: "Kuidas kõlab jõuluvana kuulus kolmesilbiline sügav naer?",
            answer: "Mis on „Ho-ho-hoo!“?",
            note: "Sama hüüatust kasutab jõuluvana peaaegu kõigis maailma keeltes."
          },
          {
            points: 200,
            clue: "Kuidas nimetatakse seltskondlikku kingivahetust (inglise keeles Secret Santa), kus iga osaleja tõmbab sedeliga ühe kaaslase nime ja teeb kingi vaid talle?",
            answer: "Mis on loosipakk?",
            note: "Loosipakk on levinud tava nii Eesti kooliklassides, kontorites kui ka suuremates peredes."
          },
          {
            points: 300,
            clue: "Selle 1932. aastal asutatud Taani mänguasjatootja teemalised advendikalendrid (nt City, Friends ja Star Wars) kuuluvad igal detsembril laste menukaimate kingisoovide hulka.",
            answer: "Mis on LEGO?",
            note: "Nimi LEGO tuleb taanikeelsest väljendist „leg godt“ ehk „mängi hästi“."
          },
          {
            points: 400,
            clue: "1980. aasta jõulude ülemaailmseks müügihitiks sai ühe Ungari arhitektuuriprofessori leiutatud kuuevärviline pööratavate tahkudega nuputamismänguasi. Mis mänguasi see on?",
            answer: "Mis on Rubiku kuubik?",
            note: "Ernő Rubiku leiutist on maailmas müüdud üle poole miljardi eksemplari."
          },
          {
            points: 500,
            clue: "1997. aasta jõulude kuumim elektrooniline kingihitt oli väike munakujuline võtmehoidja Jaapanist, mille ekraanil elavat digitaalset lemmiklooma tuli iga päev toita. Mis mänguasi see oli?",
            answer: "Mis on Tamagotchi?",
            note: "Tamagotchisid on maailmas müüdud kokku ligi 100 miljonit."
          }
        ]
      },
      {
        title: "Perefilmid & multikad",
        questions: [
          {
            points: 100,
            clue: "Mis värvi on jõulud ära varastada püüdva karvase eraku Grinchi kasukas?",
            answer: "Mis on roheline?",
            note: "2000. aasta mängufilmis kehastas rohelist Grinchi Jim Carrey."
          },
          {
            points: 200,
            clue: "Leiutajateküla lugudes tähistavad sõbrad ühiselt ka talvepühi — mis loom on koeratüdruk Lotte parim sõber Bruno?",
            answer: "Mis on kass?",
            note: "Lotte teine lahutamatu sõber Albert on jänes."
          },
          {
            points: 300,
            clue: "Rootsis koguneb pea pool riiki igal jõululaupäeval kell 15 teleri ette vaatama ühe kuulsa kergesti ärrituva Disney pardi pühadesaadet. Kes on see tegelane?",
            answer: "Kes on Piilupart Donald (Kalle Anka)?",
            note: "Traditsiooniline saade „Kalle Anka och hans vänner önskar God Jul“ on Rootsi eetris igal aastal alates 1960. aastast."
          },
          {
            points: 400,
            clue: "1984. aasta jõuluaja komöödias „Gremlinid“ kingitakse poisile armas karvane olend Gizmo, keda ei tohi mitte mingil juhul toita pärast just seda kellaaega.",
            answer: "Mis on südaöö (kell 00.00)?",
            note: "Pärast südaööd söötmisel muutuvad armsad mogwaid pahatahtlikeks gremliniteks."
          },
          {
            points: 500,
            clue: "Esimeses „Üksinda kodus“ filmis jätavad murdvargad Harry ja Marv oma visiitkaardina igas tühjendatud majas kraanikausis vee jooksma. Millise hüüdnimega nad oma duot ise kutsuvad?",
            answer: "Mis on Märjad Bandiidid (Wet Bandits)?",
            note: "Teises filmis nimetab Marv nad kleeplindi järgi ümber Kleepuvateks Bandiitideks (Sticky Bandits)."
          }
        ]
      },
      {
        title: "Laulame kaasa",
        questions: [
          {
            points: 100,
            clue: "Millisest tegelasest lauldakse tuntud Eesti lastelaulus sõnadega: „... on väike mees, kõnnib tasa sambla sees, habe kohev, habe lai“?",
            answer: "Kes on päkapikk?",
            note: "Laul jätkub ridadega: „tahaks teada, kus ta käis“."
          },
          {
            points: 200,
            clue: "Millise kuulsa Rootsi neliku 1980. aasta aastavahetuse hitt kannab pealkirja „Happy New Year“?",
            answer: "Mis on ABBA?",
            note: "Lugu ilmus ABBA albumil „Super Trouper“."
          },
          {
            points: 300,
            clue: "Mis keeles kirjutati algselt maailma tuntuim jõululaul „Püha öö“ enne, kui see tõlgiti enam kui 300 keelde?",
            answer: "Mis on saksa keel („Stille Nacht“)?",
            note: "Laul sündis 1818. aastal Salzburgi lähedal."
          },
          {
            points: 400,
            clue: "Elvis Presley kuulsas jõululaulus ei ole ilma kallimata veedetud jõulud mitte valged, vaid just seda värvi („... Christmas without you“).",
            answer: "Mis on sinine („Blue Christmas“)?",
            note: "Inglise keeles tähendab „blue“ ühtlasi kurba või igatsevat meeleolu."
          },
          {
            points: 500,
            clue: "Inglise jõululaulus „The Twelve Days of Christmas“ saadab kallim esimesel jõulupühal kingiks põldpüü (a partridge) just selle viljapuu otsas.",
            answer: "Mis on pirnipuu (in a pear tree)?",
            note: "Kaheteistkümne päeva jooksul kordub see rida laulu iga salmi lõpus."
          }
        ]
      },
      {
        title: "Magusad pühad",
        questions: [
          {
            points: 100,
            clue: "Millisest vürtsikast tainast küpsetatakse jõuludeks söödavaid majakesi, mille seinad kleebitakse kokku sulasuhkru või glasuuriga?",
            answer: "Mis on piparkoogitainas (piparkoogimaja)?",
            note: "Piparkoogimajade mood sai hoo sisse pärast vendade Grimmide muinasjuttu „Hans ja Grete“."
          },
          {
            points: 200,
            clue: "Milline Eesti vanim ja tuntuim magusavabrik toodab pühadeks šokolaadist jõuluvanasid ning klassikalisi „Maiuspala“ komme?",
            answer: "Mis on Kalev?",
            note: "Tallinna martsipani- ja šokolaaditööstuse eelkäija alustas tegevust juba 1806. aastal."
          },
          {
            points: 300,
            clue: "Koduse piparkoogiglasuuri valmistamiseks vahustatakse tuhksuhkur vähese sidrunimahla ja just selle toore muna osaga, et glasuur jääks lumivalge ja kuivaks kõvaks.",
            answer: "Mis on munavalge?",
            note: "Ühe munavalge kohta kulub paksu glasuuri saamiseks umbes 150–200 grammi tuhksuhkrut."
          },
          {
            points: 400,
            clue: "Lisaks kaneelile, nelgile ja ingverile kuulub piparkoogivürtside segusse ja Skandinaavia pühadesaiadesse see roheliste kupardega aromaatne idamaine vürts.",
            answer: "Mis on kardemon?",
            note: "Kardemon on safrani ja vanilli järel üks maailma hinnalisemaid vürtse."
          },
          {
            points: 500,
            clue: "1982. aastal Itaalias turule toodud ümmargune sarapuupähkli-vahvlikomm, mis on mähitud kuldsesse fooliumpaberisse ja kuulub pühade ajal populaarseimate kinkekommide hulka.",
            answer: "Mis on Ferrero Rocher?",
            note: "Kommi keskel on terve röstitud sarapuupähkel pähklikreemi, krõbeda vahvlikesta ja šokolaadi-pähklikatte sees."
          }
        ]
      },
      {
        title: "Ümber maailma",
        questions: [
          {
            points: 100,
            clue: "Milline aastaaeg valitseb jõulupühade ajal lõunapoolkera riikides, näiteks Uus-Meremaal ja Argentinas, kus pühi tähistatakse sageli rannas ja grillides?",
            answer: "Mis on suvi?",
            note: "Detsember on lõunapoolkeral esimene suvekuu."
          },
          {
            points: 200,
            clue: "Millises meie naaberriigis on jõululaupäeval enne pidusööki peaaegu igas peres kindlaks pühadeosaks vaikselt jõulusaunas käimine (komme on omane ka Eesti maaperedele)?",
            answer: "Mis on Soome?",
            note: "Soomes köetakse joulusauna juba jõululaupäeva pärastlõunal enne pimeduse saabumist."
          },
          {
            points: 300,
            clue: "New Yorgis süüdatakse igal detsembril tuled maailmakuulsal hiigelkuusel, mis kõrgub uisuväljaku kohal just selle äri- ja meelelahutuskeskuse (... Center) ees.",
            answer: "Mis on Rockefeller Center?",
            note: "Sama kuuse all kohtub Kevin oma emaga filmi „Üksinda kodus 2“ lõpus."
          },
          {
            points: 400,
            clue: "Poolas, Tšehhis ja Slovakkias ei ole jõululaupäeva pidulaua peamiseks roaks mitte sealiha, vaid just see mageveekala, keda vanema kombe kohaselt hoiti enne pühi paar päeva isegi koduses vannis.",
            answer: "Mis on karpkala?",
            note: "Üht karpkala soomust kantakse rahakotis kaasas, et see tooks uuel aastal rahaõnne."
          },
          {
            points: 500,
            clue: "India ookeanis asub saar nimega Jõulusaar (Christmas Island), mis sai nime 1643. aasta esimesel jõulupühal ja on kuulus miljonite punaste krabide rände poolest. Millisele riigile see saar kuulub?",
            answer: "Mis on Austraalia?",
            note: "Teine samanimeline saar (Kiritimati) asub Vaikses ookeanis ja kuulub Kiribatile."
          }
        ]
      },
      {
        title: "Talveilm & taevas",
        questions: [
          {
            points: 100,
            clue: "Milline oranž köögivili torgatakse traditsiooniliselt lumememmele ninaks?",
            answer: "Mis on porgand?",
            note: "Silmadeks ja kuuenööpideks pannakse lumememmele tavaliselt söetükid või kivikesed."
          },
          {
            points: 200,
            clue: "Mitme Celsiuse kraadi juures hakkab puhas vesi jäätuma ning sulama?",
            answer: "Mis on 0 °C (null kraadi)?",
            note: "Rootsi astronoom Anders Celsius võttis vee külmumis- ja keemispunkti oma skaala aluseks 1742. aastal."
          },
          {
            points: 300,
            clue: "Kuidas nimetatakse põhjamaade talveöös taevas kumavaid rohekaid ja punakaid valguskardinaid (ladina keeles Aurora borealis)?",
            answer: "Mis on virmalised?",
            note: "Virmalised tekivad, kui Päikeselt pärit laetud osakesed põrkuvad Maa atmosfääri ülakihtidega."
          },
          {
            points: 400,
            clue: "Mis nime kannab soome keelest ka eesti keelde jõudnud mõiste, millega tähistatakse Lapimaa polaarööd ning laiemalt Põhjamaade sügavaimat ja pimedaimat talveaega?",
            answer: "Mis on kaamos?",
            note: "Põhja-Soomes Utsjoel kestab päikesetõusuta kaamoseaeg ligi kaks kuud."
          },
          {
            points: 500,
            clue: "Talveöödel paistab Eesti lõunataevas selgelt üks kuulus tähtkuju, mille keskel moodustavad kolm reas säravat tähte kreeka mütoloogia vägeva küti „vöö“ (eesti rahvaastronoomias ka Koot ja Reha). Mis tähtkuju see on?",
            answer: "Mis on Orion?",
            note: "Orioni kolme vöötähte on Euroopa rahvapärimuses kutsutud ka Kolmeks Kuningaks ehk kolmeks hommikumaa targaks."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Eesti televisioon",
      clue: "Alates 1999. aastast on Eesti Televisiooni (ETV) eetris igal esimesel jõulupühal, 25. detsembril, suur heategevuslik muusika- ja otsesaade, millega kogutakse vaatajate abiga annetusi abivajajate ja haiglate toetuseks. Mis nime see saade kannab?",
      answer: "Mis on „Jõulutunnel“?",
      note: "„Jõulutunnel“ on enam kui veerandsajandi jooksul kogunud Eesti inimeste toel miljoneid eurosid ravi- ja tugiseadmete soetamiseks."
    }
  },

  // =========================================================================
  // KOMPLEKT 4: Mälumängur (Krõbedam komplekt)
  // =========================================================================
  {
    id: "komplekt-4",
    name: "4. Mälumängur",
    difficulty: "Krõbedam",
    description: "Algne raskem komplekt: vanad rahvakombed, maailma folkloor, filmid, muusika ja ajalugu.",
    categories: [
      {
        title: "Eesti jõulukombed",
        questions: [
          {
            points: 100,
            clue: "Seda kruupide, sealiha ja verega valmistatud ahjurooga peetakse Eesti jõululaua kõige traditsioonilisemaks sümboliks.",
            answer: "Mis on verivorst?",
            note: "Verivorste serveeritakse Eestis traditsiooniliselt pohlamoosi ja kõrvitsasalatiga."
          },
          {
            points: 200,
            clue: "Vanarahva kombe kohaselt toodi jõuludeks tuppa just see materjal, millel mängiti jõulumänge ja mille lakke viskamisega ennustati uue aasta viljasaaki.",
            answer: "Mis on õled (jõuluõled)?",
            note: "Mida rohkem kõrsi laepalkide vahele rippuma jäi, seda paremat vilja-aastat oodati."
          },
          {
            points: 300,
            clue: "Enne punakuuelise jõuluvana levimist käis Eesti taludes perest peresse just see pahupidi kasuka ja sarvedega tegelane.",
            answer: "Kes on jõulusokk (näärisokk)?",
            note: "Jõulusokk puksis lapsi, kontrollis lugemisoskust ja tõi pererahvale uueks aastaks õnne."
          },
          {
            points: 400,
            clue: "Seda 21. detsembril tähistatavat rahvakalendri tähtpäeva peeti vanasti jõuluaja alguseks ja suureks suurpuhastuspäevaks, mil aeti majast välja Tahma-Toomas.",
            answer: "Mis on toomapäev?",
            note: "Toomapäevast alates ei tohtinud enam ketrustöid teha ning algas pühadeks valmistumine."
          },
          {
            points: 500,
            clue: "Pärimuse järgi püstitas 1441. aastal Tallinna Raekoja platsile ühe maailma esimese avaliku jõulupuu just see vallaliste kaupmeeste ühendus.",
            answer: "Mis on Mustpeade vennaskond?",
            note: "Tallinn ja Riia peavad siiani sõbralikku vaidlust maailma esimese avaliku jõulukuuse tiitli üle."
          }
        ]
      },
      {
        title: "Jõulufilmid",
        questions: [
          {
            points: 100,
            clue: "Selles 1990. aasta komöödias unustatakse 8-aastane Kevin McCallister pere Pariisi-reisile minnes kogemata pühadeks koju.",
            answer: "Mis on „Üksinda kodus“ (Home Alone)?",
            note: "Filmi peaosas säras Macaulay Culkin ning murdvargaid kehastasid Joe Pesci ja Daniel Stern."
          },
          {
            points: 200,
            clue: "See roheline karvane erak elab kõrgel mäel Kelleküla (Whoville) kohal koos koer Maxiga ja otsustab jõulud ära varastada.",
            answer: "Kes on Grinch?",
            note: "Tegelaskuju lõi lastekirjanik Dr. Seuss 1957. aasta raamatus."
          },
          {
            points: 300,
            clue: "Selles 1988. aasta märulifilmis võitleb New Yorgi politseinik John McClane jõulupeol Los Angelese pilvelõhkujas Nakatomi Plaza.",
            answer: "Mis on „Visa hing“ (Die Hard)?",
            note: "Bruce Willise kehastatud John McClane'i seiklus on üks kuulsamaid alternatiivseid jõulufilme."
          },
          {
            points: 400,
            clue: "Selles 2018. aasta Eesti koguperefilmis satub 10-aastane linnatüdruk talvevaheajaks salapärasesse Lõuna-Eesti tallu ja avastab ürgse metsa saladuse.",
            answer: "Mis on „Eia jõulud Tondikakul“?",
            note: "Filmi režissöör on Anu Aun ning peaosas mängis Paula Rits."
          },
          {
            points: 500,
            clue: "Selles 2003. aasta Briti romantilises komöödias põimuvad londonlaste jõulueelsed armastuslood ning vananev rokkstaar Billy Mack laulab hitti „Christmas Is All Around“.",
            answer: "Mis on „Armastus on see...“ (Love Actually)?",
            note: "Filmi lavastas Richard Curtis ning selles mängivad teiste seas Hugh Grant, Emma Thompson ja Alan Rickman."
          }
        ]
      },
      {
        title: "Jõululaulud",
        questions: [
          {
            points: 100,
            clue: "Just selle Ameerika lauljatari 1994. aasta megahitt „All I Want for Christmas Is You“ tõuseb igal detsembril uuesti maailma edetabelite tippu.",
            answer: "Kes on Mariah Carey?",
            note: "Lugu on striimitud Spotifys üle kahe miljardi korra."
          },
          {
            points: 200,
            clue: "1984. aastal ilmunud jõuluklassika „Last Christmas“, mille vältimise ümber käib detsembris ka „Whamageddoni“ mäng, esitas just see Briti popduo.",
            answer: "Mis on Wham!?",
            note: "Ansamblisse kuulusid George Michael ja Andrew Ridgeley."
          },
          {
            points: 300,
            clue: "Maailma tuntuim jõululaul „Püha öö“ (Stille Nacht) kanti esimest korda ette 1818. aasta jõuluõhtul kitarri saatel just selles Kesk-Euroopa riigis.",
            answer: "Mis on Austria?",
            note: "Laul kõlas esmakordselt Oberndorfi külas Salzburgi lähedal; viisi lõi Franz Xaver Gruber ja sõnad Joseph Mohr."
          },
          {
            points: 400,
            clue: "Kauni Eesti jõululaulu „Jõuluingel“ sõnad kirjutas Leelo Tungal ning viisi lõi see armastatud helilooja, kes on tuntud ka filmi „Nukitsamees“ muusika autorina.",
            answer: "Kes on Olav Ehala?",
            note: "Laul algab sõnadega: „Jõuluööl käib ingel igas toas, lendleb sääl ta küünlavalgusjoas...“"
          },
          {
            points: 500,
            clue: "Kelle 1942. aasta esituses kõlav „White Christmas“ on Guinnessi rekordite raamatu järgi läbi aegade enimmüüdud füüsiline singel maailmas (üle 50 miljoni koopia)?",
            answer: "Kes on Bing Crosby?",
            note: "Laulu autor on Ameerika helilooja Irving Berlin."
          }
        ]
      },
      {
        title: "Jõulud laias ilmas",
        questions: [
          {
            points: 100,
            clue: "Soomes asuv Korvatunturi mägi selles põhjapoolses maakonnas on tuntud jõuluvana põlise kodupaigana.",
            answer: "Mis on Lapimaa?",
            note: "Polaarjoonel asuvas Lapimaa keskuses Rovaniemis tegutseb Jõuluvana küla."
          },
          {
            points: 200,
            clue: "Selles Aasia riigis on alates 1974. aasta reklaamikampaaniast saanud miljonite perede jõululaupäeva traditsiooniks süüa pidusööki kiirtoiduketist KFC.",
            answer: "Mis on Jaapan?",
            note: "Kampaania loosung „Kurisumasu ni wa Kentakkii!“ muutis krõbekana Jaapanis jõulutoiduks, mida broneeritakse nädalaid ette."
          },
          {
            points: 300,
            clue: "Mehhikost pärit erkpunaste kõrglehtedega potitaim (inglise keeles poinsettia), mis on detsembris üks populaarsemaid toalilli, kannab eesti keeles just seda nime.",
            answer: "Mis on jõulutäht (kaunis piimalill)?",
            note: " Punased ei ole sellel taimel mitte õied, vaid väikesi kollaseid õisi ümbritsevad kõrglehed."
          },
          {
            points: 400,
            clue: "Islandi folklooris jagavad enne jõule sussi sisse kinke 13 jõuluselli (Jólasveinar), kuid laisku inimesi, kes pole pühadeks ühtki uut rõivaeset saanud, luurab hiiglaslik jõulu-...",
            answer: "Mis on jõulukass (Jólakötturinn)?",
            note: "Legendi eesmärk oli innustada talurahvast sügisest villatööd enne jõule valmis saama."
          },
          {
            points: 500,
            clue: "Itaalia lastele toob kolmekuningapäeva eelõhtul (5. jaanuaril) luua seljas lennates sussi sisse maiustusi või magusat sütt just see heatahtlik nõiamoor.",
            answer: "Kes on Befana (La Befana)?",
            note: "Pärimuse järgi otsib La Befana siiani Jeesuslast, jagades teel olles igale magavale lapsele kinke."
          }
        ]
      },
      {
        title: "Jõuluvana & põdrad",
        questions: [
          {
            points: 100,
            clue: "Just seda värvi on jõuluvana kuulsaima juhtpõhjapõdra Rudolphi udus helendav nina.",
            answer: "Mis on punane?",
            note: "Rudolphi tegelaskuju sündis 1939. aastal Robert L. May kirjutatud värssraamatus."
          },
          {
            points: 200,
            clue: "Kuigi punakuuelist jõuluvana joonistati varemgi, kinnistas 1931. aastal kunstnik Haddon Sundblomi reklaamidega tänapäevase muheda jõuluvana kuvandi just see joogitootja.",
            answer: "Mis on Coca-Cola?",
            note: "Sundblom maalis Coca-Cola jõulereklaamide jaoks jõuluvana üle 30 aasta."
          },
          {
            points: 300,
            clue: "Jõuluvana ajalooliseks eeskujuks on 4. sajandil Väike-Aasias Myra linnas elanud helde piiskop, kelle mälestuspäeva tähistatakse 6. detsembril.",
            answer: "Kes on püha Nikolaus (Saint Nicholas)?",
            note: "Hollandikeelsest nimekujuks Sinterklaas kujunes inglise keeles Santa Claus."
          },
          {
            points: 400,
            clue: "Zooloogiline fakt: kuna täiskasvanud isased põhjapõdrad heidavad sarved maha hilissügisel, kuid jõuluvana saanipõtradel on jõuluööl uhked sarved peas, on nad tõenäoliselt just sellest soost.",
            answer: "Mis on emased?",
            note: "Emased põhjapõdrad hoiavad oma sarvi kevadeni, et kaitsta talvel lume alt toidukohti."
          },
          {
            points: 500,
            clue: "1823. aasta luuletuses „A Visit from St. Nicholas“ nimetati esmakordselt jõuluvana algset põhjapõtrade rakendit (ilma hiljem lisandunud Rudolphita). Mitu põhjapõtra oli selles algses rakendis?",
            answer: "Mis on kaheksa (8)?",
            note: "Nende nimed on Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner ja Blitzen."
          }
        ]
      },
      {
        title: "Jõulumaitsed",
        questions: [
          {
            points: 100,
            clue: "Nende krõbedate jõuluküpsiste tainasse käivad siirup, kaneel, nelk, ingver ja kardemon ning peale tehakse tuhksuhkrust värviline glasuur.",
            answer: "Mis on piparkoogid?",
            note: "Piparkookide küpsetamise kunst jõudis Eestisse juba keskajal hansakaupmeeste kaudu."
          },
          {
            points: 200,
            clue: "Põhjamaades ja Eestis armastatud kuum vürtsitatud jõulujook, mille tassi põhja lisatakse sageli rosinaid ja mandlilaaste.",
            answer: "Mis on glögi (või hõõgvein)?",
            note: "Sõna „glögi“ tuleb rootsikeelsest väljendist glödgat vin ehk kuumutatud vein."
          },
          {
            points: 300,
            clue: "See kuivatatud õiepungadest koosnev tugeva aroomiga vürts torgatakse jõulude ajal sageli apelsini koore sisse, et tuba pühadepäraselt lõhnaks.",
            answer: "Mis on nelk?",
            note: "Nelgiga pikitud apelsini nimetatakse Euroopa traditsioonis pomanderiks."
          },
          {
            points: 400,
            clue: "Jaan Krossi kuulsas jutustuses „Mardileib“ segab Tallinna Raeapteegi sell Mart haigele raehärrale mõru ravimi asemel kokku ühe tänapäevalgi armastatud maiustuse. Mis maiustusest on jutt?",
            answer: "Mis on martsipan?",
            note: "Tallinn ja Lübeck on mõlemad tuntud oma sajanditepikkuse martsipanitraditsiooni poolest."
          },
          {
            points: 500,
            clue: "Kuidas nimetatakse Saksamaalt Dresdenist pärit kuulsat piklikku jõulukeeksi, mis sisaldab kuivatatud puuvilju ja martsipani ning kaetakse paksult või ja tuhksuhkruga?",
            answer: "Mis on stollen (Christstollen)?",
            note: "Dresdeni stollen'i retsepti ja nime kaitseb Euroopa Liidu geograafiline tähis."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Eesti jõuluajalugu",
      clue: "Tallinna raekoja aknalt kuulutatakse igal jõululaupäeva keskpäeval välja jõulurahu — tava, mille taaselustas 1993. aastal president Lennart Meri. Millise 17. sajandi Rootsi monarhi sõnadega jõulurahu välja kuulutatakse?",
      answer: "Kes on kuninganna Kristiina?",
      note: "Jõulurahu tava sai alguse Rootsi kuninganna Kristiina valitsusajal (1632–1654) ning kestab sümboolselt kanutipäevani, 13. jaanuarini."
    }
  }
];

window.DEFAULT_GAME_DATA = window.QUESTION_SETS[0];
