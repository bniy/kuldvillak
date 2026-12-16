/**
 * Jõulukuldvillak — Küsimustekomplektid (4 täismahus komplekti: 120 küsimust + 4 Finaalvillakut)
 * Seda faili saab vabalt muuta otse GitHubis või mängusiseses küsimuste redaktoris.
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
            clue: "Just selles Eesti külmapealinnana tuntud Kesk-Eesti linnas kuulutatakse igal kolmandal advendil välja üle-eestiline jõulurahu.",
            answer: "Mis on Jõgeva?",
            note: "Jõgeval mõõdeti 1940. aastal ka Eesti ametlik külmarekord −43,5 °C."
          },
          {
            points: 500,
            clue: "Rahvakalendri järgi kestavad jõulupühad 6. jaanuarini, mil kuusk traditsiooniliselt toast välja viiakse. Mis tähtpäev on 6. jaanuaril?",
            answer: "Mis on kolmekuningapäev?",
            note: "Põhjamaades ja vanas Tallinnas pikendati pühadeaega vahel veel nädala võrra nuudi- ehk kanutipäevani (13. jaanuar)."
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
            clue: "2003. aasta jõulukomöödias „Päkapikk“ (Elf) kasvab jõuluvana töökojas üles tavaline inimene Buddy, keda mängib just see pikka kasvu Ameerika koomik.",
            answer: "Kes on Will Ferrell?",
            note: "Buddy rändab filmis põhjapooluselt New Yorki oma pärisisa otsima."
          },
          {
            points: 500,
            clue: "Selles 2006. aasta romantilises komöödias vahetavad Cameron Diaze ja Kate Winsleti tegelased pühadeks omavahel kodud — üks kolib Los Angelesse ja teine lumisesse Inglise maakülla.",
            answer: "Mis on „Puhkus“ (The Holiday)?",
            note: "Meeste peaosi mängivad filmis Jude Law ja Jack Black."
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
            clue: "1989. aastal ilmunud ülipopulaarse jõulukasseti ja -albumi „Kauneid jõule“ salvestas just see Karl Madise juhitud Eesti ansambel.",
            answer: "Mis on Karavan?",
            note: "Karavani jõuluplaadid kõlavad Eesti kodudes pühade ajal tänaseni."
          },
          {
            points: 400,
            clue: "See Kanada laulja on oma 2011. aasta megamenuka albumiga „Christmas“ saanud hüüdnimeks moodsa aja jõuluhääl, kes ärkab igal novembril „talveunest“.",
            answer: "Kes on Michael Bublé?",
            note: "Albumit on üle maailma müüdud enam kui 16 miljonit eksemplari."
          },
          {
            points: 500,
            clue: "Kuulus talvelaul „Jingle Bells“ („Aisakell“) kirjutati 1857. aastal USA-s algselt hoopis ühe teise sügisese püha, mitte jõulude tähistamiseks. Mis pühaks see loodi?",
            answer: "Mis on tänupüha (Thanksgiving)?",
            note: " Lisaks oli „Jingle Bells“ 1965. aastal esimene laul, mida astronaudid kosmoses pillidel mängisid."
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
            note: " Õige eesti sült tarretub kontidest keedetud loodusliku kollageeni abil ilma želatiini lisamata."
          },
          {
            points: 400,
            clue: "USA-s ja Suurbritannias populaarne kreemjas pühadejook eggnog valmistatakse piimast, koorest, suhkrust, vürtsidest ja just sellest toiduainest.",
            answer: "Mis on muna?",
            note: "Traditsiooniliselt klopitakse munakollased suhkruga vahule ja peale riivitakse muskaatpähklit."
          },
          {
            points: 500,
            clue: "Seda kõrget kuplikujulist rosinate ja sukaadiga Itaalia pühadesaia, mis on pärit Milanost, müüakse detsembris suurtes kinkekarpides ka Eesti poodides.",
            answer: "Mis on panettone?",
            note: "Õhulise tekstuuri saamiseks kergitatakse panettone tainast juuretisega mitu ööpäeva."
          }
        ]
      },
      {
        title: "Talv & loodus",
        questions: [
          {
            points: 100,
            clue: "Mitu sümmeetrilist haru ehk tippu on tavalisel looduslikul lumehelbel?",
            answer: "Mis on kuus (6)?",
            note: "Kuusnurkne kuju tuleneb veemolekulide paiknemisest jääkristalli võres."
          },
          {
            points: 200,
            clue: "See musta pealae ja erkpunase kõhuga talilind on sagedane modell põhjamaistel jõulukaartidel ja -markidel.",
            answer: "Mis on leevike?",
            note: "Erkpunane kõht on ainult isaslinnul; emaslinnu kõhualune on hallikaspruun."
          },
          {
            points: 300,
            clue: "Paljud pered toovad kuuse asemel tuppa just selle okaspuu (nt kaukaasia ...), sest selle pehmed lapikud okkad ei pudene kuivades põrandale.",
            answer: "Mis on nulg?",
            note: "Kaukaasia nulg on Euroopas üks populaarsemaid istandustes kasvatatud jõulupuid."
          },
          {
            points: 400,
            clue: "Inglise ja Ameerika jõulutraditsioonis riputatakse ukseavasse igihaljas taim (mistletoe), mille all kohtudes tuleb teineteisele suudlus anda. Mis taim see on eesti keeles?",
            answer: "Mis on puuvõõrik?",
            note: "Valgete marjadega puuvõõrik kasvab poolparasiidina lehtpuude okstel."
          },
          {
            points: 500,
            clue: "Jõulukaartidel joonistatakse jääkarusid ja pingviine sageli koos lumes mängima. Miks ei kohtu nad vabas looduses tegelikult mitte kunagi?",
            answer: "Mis on see, et jääkarud elavad põhjapoolkeral (Arktikas) ja pingviinid lõunapoolkeral?",
            note: "Ainus erand on Galápagose pingviin, kes ujub vahel ekvaatori lähedal vaevu põhjapoolkerale, kuid Arktikasse ei jõua kunagi."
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
            clue: "Millist jooki ja millist maiust jäetakse USA-s ja Kanadas jõuluööl jõuluvanale kuuse juurde lauale kehakinnituseks?",
            answer: "Mis on piim ja küpsised?",
            note: "Suurbritannias jäetakse jõuluvanale piima asemel tihti hoopis klaasike šerrit ja porgand põhjapõdrale."
          },
          {
            points: 400,
            clue: "Jõuluvana ametlik peapostkontor, kuhu saabub igal aastal üle poole miljoni kirja kogu maailmast, asub Soomes polaarjoonel just selles linnas.",
            answer: "Mis on Rovaniemi?",
            note: "Rovaniemi on Lapimaa maakonna keskus."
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
            clue: "Vanasti sulatati pühade ja aastavahetuse ajal kulbis metalli ning valati külma vette, et varju kuju järgi uut aastat ennustada. Mis metalli nime see komme kannab?",
            answer: "Mis on õnnetina (tinavalamine)?",
            note: "Tänapäeval soovitatakse plii sisalduse tõttu kasutada puhast tina või mesilasvaha."
          },
          {
            points: 400,
            clue: "13. detsembril tähistatakse Rootsis ja Eesti rannarootsi aladel valgusepüha, mil valges kleidis neiu kannab peas küünlapärga. Mis püha see on?",
            answer: "Mis on luutsinapäev (püha Lucia päev)?",
            note: "Luutsinapäeval küpsetatakse Rootsis kollaseid safraniga saiakesi nimega lussekatter."
          },
          {
            points: 500,
            clue: "Astronoomilise talve alguses detsembri lõpus saab üks Lõuna-Eesti linn ametlikult Eesti talvepealinna tiitli. Mis linn see on?",
            answer: "Mis on Otepää?",
            note: "Kevadpealinn on Türi, suvepealinn Pärnu ja sügispealinn Narva."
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
            clue: "Selles Janno Põldma ja Heiki Ernitsa 2001. aasta Eesti joonisfilmis satuvad kaks täpilist putukat Tim ja Mia koos maha saetud metsakuusega inimeste tuppa.",
            answer: "Mis on „Lepatriinude jõulud“?",
            note: "Tegu oli esimese täispika Eesti animafilmiga, mis jõudis kinolevisse."
          },
          {
            points: 300,
            clue: "Mis on filmi „Üksinda kodus“ peategelase Kevini ja tema suure perekonna perekonnanimi?",
            answer: "Mis on McCallister?",
            note: "Kevini täisnimi filmis on Kevin McCallister."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse Tim Burtoni 1993. aasta kultuslikku nukufilmi, kus Halloweeni-linna kõrvitsakuningas Jack Skellington otsustab jõuluvana ameti üle võtta?",
            answer: "Mis on „Jõulueelne õuduslugu“ (The Nightmare Before Christmas)?",
            note: "Filmi lavastas Henry Selick Tim Burtoni loo ja tegelaskujude põhjal."
          },
          {
            points: 500,
            clue: "1946. aasta Ameerika jõuluklassikas „See imeline elu“ (It's a Wonderful Life) näitab kaitseingel Clarence peategelasele George Baileyle, milline oleks kodulinn siis, kui George...",
            answer: "Mis on: poleks kunagi sündinud?",
            note: "James Stewarti kehastatud George mõistab tänu sellele, kui paljude inimeste elu ta paremaks on muutnud."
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
            clue: "Kuldollane magushapu hoidis nelgi ja kaneeliga marineeritud suurest aedviljast, mis käib Eestis verivorsti ja prae kõrvale.",
            answer: "Mis on kõrvitsasalat (marineeritud kõrvits)?",
            note: "Nelgiterad annavad marineeritud kõrvitsale iseloomuliku jõulumaitse."
          },
          {
            points: 300,
            clue: "Millisest teraviljast keedetakse piimaga Põhjamaade traditsiooniline valge jõulupuder, mille sisse peidetakse õnnemandel?",
            answer: "Mis on riis (riisipuder)?",
            note: "Sajandeid tagasi oli imporditud riis Põhjamaades kallis pidupäevatoit."
          },
          {
            points: 400,
            clue: "Suurbritannias ja Põhja-Ameerikas on jõululaua keskpunktiks enamasti just see suur ahjus küpsetatud kodulind.",
            answer: "Mis on kalkun?",
            note: "Enne Ameerikast pärit kalkuni levimist küpsetati Inglismaal jõuludeks sagedamini hane."
          },
          {
            points: 500,
            clue: "Prantsusmaal serveeritakse jõuludeks šokolaadikreemiga kaetud rullbiskviiti Bûche de Noël, mis imiteerib oma kujult ja mustrilt just seda kaminasse pandavat eset.",
            answer: "Mis on puuhalg (jõuluhalg)?",
            note: "Magustoit meenutab vana Euroopa kommet põletada koldes pühade ajal suurt jõuluhalgu."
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
            clue: "Mitu küünalt on klassikalisel lauale pandaval advendipärjal?",
            answer: "Mis on neli (4)?",
            note: "Igal advendipühapäeval süüdatakse üks küünal juurde."
          },
          {
            points: 300,
            clue: "Mitu luuki on traditsioonilisel advendikalendril, mis loeb päevi esimesest detsembrist kuni jõululaupäevani?",
            answer: "Mis on 24?",
            note: "Esimesed trükitud advendikalendrid valmistati 20. sajandi alguses Saksamaal."
          },
          {
            points: 400,
            clue: "Eestis ja Skandinaavias särab detsembris paljudel aknalaudadel kolmnurkne elektriline advendiküünlajalg. Mitu pirni ehk küünalt sellel traditsiooniliselt on?",
            answer: "Mis on seitse (7)?",
            note: "Esimese elektrilise seitsmeharulise aknaküünlajala konstrueeris rootslane Oskar Andersson 1934. aastal."
          },
          {
            points: 500,
            clue: "Enne kui Saksamaal hakati 19. sajandil puhuma klaasist jõulukuule, riputati kuuseokstele punaseid söödavaid vilju, millest jõulukuulid ka oma ümara kuju said. Mis vilju kuusele riputati?",
            answer: "Mis on õunad?",
            note: "Legendi järgi hakkasid Lauscha klaasipuhujad klaasõunu valmistama aastal, mil õunasaak ikaldus."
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
            clue: "Mitu hommikumaa tarka ehk kuningat tõid piibliloo järgi Jeesuslapsele kingituseks kulda, viirukit ja mürri?",
            answer: "Mis on kolm (3)?",
            note: "Hiljem said nad kristlikus pärimuses nimedeks Caspar, Melchior ja Balthasar."
          },
          {
            points: 400,
            clue: "Maailma esimene trükitud jõulukaart saadeti 1843. aastal teele just selles Euroopa pealinnas, kus samal talvel ilmus ka Charles Dickensi „Jõululugu“.",
            answer: "Mis on London?",
            note: "Esimese jõulukaardi tellis Sir Henry Cole, et säästa aega käsitsi pühadekirjade kirjutamiselt."
          },
          {
            points: 500,
            clue: "1914. aasta detsembris ronisid Saksa ja Briti sõdurid läänerindel kaevikutest välja, vahetasid suveniire, laulsid jõululaule ja mängisid eikellegimaal jalgpalli. Millise sõja ajal see kuulus jõuluvaherahu toimus?",
            answer: "Mis on Esimene maailmasõda?",
            note: "Spontaanne relvarahu leidis aset sõja esimesel jõuluõhtul Belgias Ypres'i ümbruses."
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
            clue: "Millises Maa kõige põhjapoolsemas geograafilises punktis asub Ameerika jõulufilmide järgi jõuluvana mänguasjatehas?",
            answer: "Mis on põhjapoolus (põhjanaba)?",
            note: "Euroopas paigutatakse jõuluvana kodu seevastu enamasti Soome Lapimaale või Gröönimaale."
          },
          {
            points: 300,
            clue: "Taani mänguasjatootja, kelle klotsikomplektid ja teemalised advendikalendrid on aastakümneid olnud laste jõulusoovide tipus.",
            answer: "Mis on LEGO?",
            note: "Nimi LEGO tuleb taanikeelsest väljendist „leg godt“ ehk „mängi hästi“."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse seltskondlikku kingivahetust (inglise keeles Secret Santa), kus iga osaleja tõmbab sedeliga ühe kaaslase nime ja teeb kingi vaid talle?",
            answer: "Mis on loosipakk?",
            note: "Loosipakk on levinud tava nii Eesti kooliklassides, kontorites kui ka suuremates peredes."
          },
          {
            points: 500,
            clue: "1997. aasta jõulude üks kuulsamaid hitte oli väike munakujuline võtmehoidja Jaapanist, mille ekraanil elavat digitaalset lemmiklooma tuli iga päev toita. Mis mänguasi see oli?",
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
            clue: "Rootsis koguneb pea pool riiki igal jõululaupäeval kell 15 teleri ette vaatama ühe kuulsa meremehesärgis Disney pardi pühadesaadet. Kes on see tegelane?",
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
            clue: "Esimeses „Üksinda kodus“ filmis jätavad murdvargad Harry ja Marv igas tühjendatud majas kraanikausis vee jooksma. Millise veeuputusele viitava hüüdnimega nad oma duot kutsuvad?",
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
            clue: "Millise ingliskeelse uusaastasooviga lõpeb tuntud laulurida: „We wish you a Merry Christmas and a ...“?",
            answer: "Mis on „Happy New Year“?",
            note: "Laul pärineb 16. sajandi Inglismaalt."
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
            note: "Eestikeelsete sõnade autoriks on kirikuõpetaja Karl August Hermann / Martin Lipp."
          },
          {
            points: 400,
            clue: "Elvis Presley kuulsas kurvameelses pühadehitis ei ole ilma kallimata veedetud jõulud mitte valged, vaid just seda värvi („... Christmas“).",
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
            clue: "See aromaatne pruun vürts, mida saadakse troopilise puu kuivatatud koorest ja müüakse ka rullikeerdunud koorepulgana, annab maitse nii piparkookidele kui kaneelirullidele.",
            answer: "Mis on kaneel?",
            note: "Kaneelikoort kasutatakse terve pulgana sageli ka hõõgveini maitsestamiseks."
          },
          {
            points: 400,
            clue: "Koduse piparkoogiglasuuri valmistamiseks vahustatakse tuhksuhkur vähese happe ja just selle toore muna osaga, et glasuur jääks lumivalge ja kuivaks kõvaks.",
            answer: "Mis on munavalge?",
            note: "Ühe munavalge kohta kulub paksu glasuuri saamiseks umbes 150–200 grammi tuhksuhkrut."
          },
          {
            points: 500,
            clue: "Martsipani valmistamiseks segatakse suhkruga kokku peeneks jahvatatud mass just nendest pähklilaadsetest luuviljadest.",
            answer: "Mis on mandlid?",
            note: "Mida suurem on mandlite osakaal suhkru suhtes, seda kvaliteetsemaks martsipani peetakse."
          }
        ]
      },
      {
        title: "Ümber maailma",
        questions: [
          {
            points: 100,
            clue: "Milline aastaaeg valitseb jõulupühade ajal Austraalias ja Uus-Meremaal, kus pühi tähistatakse sageli rannaliival ja grillides?",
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
            clue: "Venezuela pealinnas Caracases suletakse jõuluhommikul tänavad autodele, sest tuhanded elanikud veerevad varahommikusele jumalateenistusele just nende ratastega jalanõudega.",
            answer: "Mis on rulluisud?",
            note: "Lapsed lähevad seal jõuluööl varakult magama, et hommikul koos perega rulluisutama jõuda."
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
            clue: "Kuidas nimetatakse eesti keeles tugeva tuulega lumesadu, mis keerutab lund õhus ja kuhjab teedele hangesid?",
            answer: "Mis on tuisk?",
            note: "Madalat tuisku, mis kannab lund vaid mööda maapinda ilma et lund juurde sajaks, kutsutakse pinnatuisuks."
          },
          {
            points: 500,
            clue: "Jõululugudes juhatas kolme tarka Jeesuslapse sünnikohani taevasse ilmunud eriline ere valgusobjekt. Kuidas seda nimetatakse?",
            answer: "Mis on Petlemma täht (jõulutäht)?",
            note: "Astronoomid on oletanud, et tegu võis olla Jupiteri ja Saturni haruldase lähenemisega ehk konjunktsiooniga."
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
  // KOMPLEKT 4: Mälumängur (Algne krõbedam komplekt)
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
            clue: "1970. aastal Puerto Rico laulja José Feliciano kirjutatud kakskeelne jõuluhitt, mille kahesõnaline hispaaniakeelne pealkiri tähendab tõlkes „Häid jõule“.",
            answer: "Mis on „Feliz Navidad“?",
            note: "Laulus on kokku vaid 19 erinevat sõna — 6 hispaania ja 13 inglise keeles."
          }
        ]
      },
      {
        title: "Jõulud laias ilmas",
        questions: [
          {
            points: 100,
            clue: "Soomes asuv Rovaniemi linn ja Korvatunturi mägi selles põhjapoolses maakonnas on tuntud jõuluvana ametliku kodupaigana.",
            answer: "Mis on Lapimaa?",
            note: "Polaarjoonel asuvas Rovaniemi Jõuluvana külas käib igal aastal sadu tuhandeid külastajaid."
          },
          {
            points: 200,
            clue: "Selles Aasia riigis on alates 1974. aasta reklaamikampaaniast saanud miljonite perede jõululaupäeva traditsiooniks süüa pidusööki kiirtoiduketist KFC.",
            answer: "Mis on Jaapan?",
            note: "Kampaania loosung „Kurisumasu ni wa Kentakkii!“ muutis krõbekana Jaapanis jõulutoiduks, mida broneeritakse nädalaid ette."
          },
          {
            points: 300,
            clue: "Skandinaavia maades peidetakse jõulupudru sisse üksainus selline kooritud pähkel ehk luuvili — leidjale ennustab see uueks aastaks head õnne.",
            answer: "Mis on mandel?",
            note: "Mandli leidja saab sageli auhinnaks martsipanist põrsa."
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
            clue: "Jõuluvana ajalooliseks eeskujuks on 4. sajandil Väike-Aasias Myra linnas elanud helde piiskop, kelle mälestuspäeva tähistatakse 6. detsembril.",
            answer: "Kes on püha Nikolaus (Saint Nicholas)?",
            note: "Hollandikeelsest nimekujuks Sinterklaas kujunes inglise keeles Santa Claus."
          },
          {
            points: 300,
            clue: "Kuigi punakuuelist jõuluvana joonistati varemgi, kinnistas 1931. aastal kunstnik Haddon Sundblomi reklaamidega tänapäevase muheda jõuluvana kuvandi just see joogitootja.",
            answer: "Mis on Coca-Cola?",
            note: "Sundblom maalis Coca-Cola jõulereklaamide jaoks jõuluvana üle 30 aasta."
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
            clue: "Seda kuivatatud puuviljade, martsipani ja paksu tuhksuhkrukattega piklikku Saksa jõulukeeksi küpsetatakse eriti kuulsalt Dresdeni linnas.",
            answer: "Mis on stollen (Christstollen)?",
            note: "Dresdeni stollen'i retsepti ja nime kaitseb Euroopa Liidu geograafiline tähis."
          },
          {
            points: 500,
            clue: "Jaan Krossi kuulsas jutustuses segab Tallinna Raeapteegi sell Mart raehärrale ravimi asemel kokku mandlitest ja suhkrust maiuse. Mis maiustusest on jutt?",
            answer: "Mis on martsipan („Mardileib“)?",
            note: "Tallinn ja Lübeck on mõlemad tuntud oma sajanditepikkuse martsipanitraditsiooni poolest."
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
