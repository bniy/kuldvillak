/**
 * Jõulukuldvillak — Küsimustekomplektid (4 täismahus komplekti: 120 küsimust + 4 Finaalvillakut)
 * Kalibreeritud täiskasvanute ja nutika seltskonna Kuldvillaku tasemele (100 = aus soojendus, 500 = tugev mälumänguküsimus).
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
            clue: "Rahvakalendri järgi kestavad jõulupühad 6. jaanuarini, mil kuusk traditsiooniliselt toast välja viiakse. Mis tähtpäev on 6. jaanuaril?",
            answer: "Mis on kolmekuningapäev?",
            note: "Kirikukalendris tähistatakse sel päeval hommikumaa tarkade jõudmist Jeesuslapse juurde."
          },
          {
            points: 200,
            clue: "Alates 1999. aastast on ETV eetris igal esimesel jõulupühal suur heategevuslik muusika- ja otsesaade, millega kogutakse annetusi abivajajate ja haiglate toetuseks. Mis saade see on?",
            answer: "Mis on „Jõulutunnel“?",
            note: "„Jõulutunnel“ on veerandsajandi jooksul kogunud Eesti vaatajate abiga miljoneid eurosid."
          },
          {
            points: 300,
            clue: "Kui Tallinna raekoja aknalt kuulutatakse jõulurahu välja 24. detsembril, siis üle-eestiline jõulurahu kuulutatakse igal kolmandal advendil välja just selles maakonnalinnas.",
            answer: "Mis on Jõgeva?",
            note: "Eesti külmapealinnas Jõgeval kuulutatakse üle-eestilist jõulurahu välja alates 2006. aastast."
          },
          {
            points: 400,
            clue: "Pilliroost või rukkikõrtest kokku seotud geomeetrilistest lülidest laekaunistus, mille Eesti rannarahvas ja talupered riputasid jõuludeks elutoa lae alla õnne ja kaitse sümboliks.",
            answer: "Mis on jõulukroon?",
            note: "Mitmekorruselisi kaheksatahulisi jõulukroone kaunistati sageli munakoorte, sulgede ja lõngatuttidega."
          },
          {
            points: 500,
            clue: "Tallinna ajaloolise jõulurahusõnumi ning Lääne-Eesti ja Põhjamaade rahvakalendri järgi lõpeb jõulurahu lõplikult alles nädal pärast kolmekuningapäeva ehk 13. jaanuaril. Mis tähtpäev on 13. jaanuaril?",
            answer: "Mis on nuudipäev (ehk kanutipäev)?",
            note: "Päev on nime saanud Taani kuninga Knud Püha järgi; rannakülades käisid mehed sel päeval õlest nuutidega pühi ära saatmas."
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
            clue: "Selles 2004. aasta jõuluanimatsioonis sõidab jõuluvanasse kahtlev poiss jõuluööl salapärase aururongiga põhjapoolusele.",
            answer: "Mis on „Polaarekspress“ (The Polar Express)?",
            note: "Tom Hanks kehastas liikumispüüde abil filmis kuut eri tegelast, sealhulgas rongikonduktorit."
          },
          {
            points: 300,
            clue: "2003. aasta jõulukomöödias „Päkapikk“ (Elf) kasvab jõuluvana töökojas üles tavaline inimene Buddy, keda kehastab just see pikka kasvu Ameerika koomik.",
            answer: "Kes on Will Ferrell?",
            note: "Buddy rändab filmis põhjapooluselt New Yorki oma pärisisa otsima."
          },
          {
            points: 400,
            clue: "Selles 2006. aasta romantilises jõulukomöödias vahetavad Inglismaal elav ajakirjanik Iris ja Los Angeleses elav treilerimonteerija Amanda pühadeks omavahel kodud.",
            answer: "Mis on „Puhkus“ (The Holiday)?",
            note: "Peaosades mängivad Kate Winslet, Cameron Diaz, Jude Law ja Jack Black."
          },
          {
            points: 500,
            clue: "Milline Ameerika filmilavastaja (kes lavastas hiljem ka kaks esimest „Harry Potteri“ filmi) lavastas 1990. aastal jõuluklassika „Üksinda kodus“ ja selle järje?",
            answer: "Kes on Chris Columbus?",
            note: "Chris Columbus tõi ekraanile ka sellised hitid nagu „Meie issi – proua Doubtfire“ (Mrs. Doubtfire)."
          }
        ]
      },
      {
        title: "Tuntud jõuluviisid",
        questions: [
          {
            points: 100,
            clue: "Kuidas kõlab eesti keeles tuntud talve- ja jõululaulu „Winter Wonderland“ pealkiri („Kellad helisevad, kas sa kuuled...“)?",
            answer: "Mis on „Talvevõlumaa“?",
            note: "Eestikeelsed sõnad kirjutas 1934. aasta Ameerika laulule Vello Salumets."
          },
          {
            points: 200,
            clue: "See Kanada laulja on oma 2011. aasta megamenuka albumiga „Christmas“ saanud hüüdnimeks moodsa aja jõuluhääl, kes ärkab igal novembril „talveunest“.",
            answer: "Kes on Michael Bublé?",
            note: "Albumit on üle maailma müüdud enam kui 16 miljonit eksemplari."
          },
          {
            points: 300,
            clue: "1989. aastal ilmunud ülipopulaarse Eesti jõulukasseti ja -albumi „Kauneid jõule“ salvestas just see popansambel.",
            answer: "Mis on Karavan?",
            note: "Karl Madise juhitud Karavani jõuluplaadid kõlavad Eesti kodudes pühade ajal tänaseni."
          },
          {
            points: 400,
            clue: "Kuulus talvelaul „Jingle Bells“ („Aisakell“) kirjutati 1857. aastal USA-s algselt hoopis ühe teise Ameerika püha, mitte jõulude tähistamiseks. Mis pühaks see loodi?",
            answer: "Mis on tänupüha (Thanksgiving)?",
            note: "Lisaks oli „Jingle Bells“ 1965. aastal esimene laul, mida astronaudid kosmoses pillidel mängisid."
          },
          {
            points: 500,
            clue: "1986. aastal ilmunud Briti jõuluklassika „Driving Home for Christmas“ sündis siis, kui laulu autor pidi koos abikaasaga lumises liiklusummikus Londonist kodulinna Middlesbrough'sse sõitma. Kes on selle laulu autor ja esitaja?",
            answer: "Kes on Chris Rea?",
            note: "Plaadifirma ei uskunud esialgu loo edusse ja avaldas selle vaid B-poole loona, enne kui sellest sai pühade püsihitt."
          }
        ]
      },
      {
        title: "Pühadetoit & jook",
        questions: [
          {
            points: 100,
            clue: "Magushapu punane metsamarjamoos, mis käib Eestis traditsiooniliselt verivorstide kõrvale.",
            answer: "Mis on pohlamoos?",
            note: "Pohlad säilivad tänu looduslikule bensoehappele hästi ka vähese suhkruga."
          },
          {
            points: 200,
            clue: "Millise teravilja kooritud ja lihvitud teradest ehk kruupidest keedetakse traditsiooniliste eesti verivorstide täidis?",
            answer: "Mis on oder (odrakruubid)?",
            note: "Enne verivorsti levikut 19. sajandil valmistati Eesti taludes jõuludeks peamiselt valgeid tanguvorste."
          },
          {
            points: 300,
            clue: "Kuidas nimetatakse ingliskeelses maailmas populaarset rammusat pühadejooki, mida valmistatakse vahustatud munadest, piimast, koorest, suhkrust ja muskaatpähklist?",
            answer: "Mis on eggnog (munapunš / munaliköör)?",
            note: "Täiskasvanute versioonile lisatakse sageli ka rummi, brändit või burbooni."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse Itaaliast Milanost pärit kõrget kuplikujulist rosinate ja suhkrustatud puuviljadega pühadesaia, mida müüakse detsembris suurtes kinkekarpides?",
            answer: "Mis on panettone?",
            note: "Õhulise tekstuuri saamiseks kergitatakse panettone tainast juuretisega mitu ööpäeva."
          },
          {
            points: 500,
            clue: "Eesti verivorstide iseloomuliku maitse annab üks vahemerelise päritoluga huulõieline maitsetaim, mida on rahvasuus kutsutud ka vorstirohuks. Mis ürt see on?",
            answer: "Mis on majoraan (aedmajoraan)?",
            note: "Majoraan (Origanum majorana) on hariliku pune ehk oreganoga samasse perekonda kuuluv lähisugulane."
          }
        ]
      },
      {
        title: "Talv & loodus",
        questions: [
          {
            points: 100,
            clue: "See musta pealae ja erkpunase kõhuga talilind on sagedane tegelane põhjamaistel jõulukaartidel ja -markidel.",
            answer: "Mis on leevike?",
            note: "Erkpunane kõht on ainult isaslinnul; emaslinnu kõhualune on hallikaspruun."
          },
          {
            points: 200,
            clue: "Jõulukaartidel joonistatakse jääkarusid ja pingviine sageli koos lumes mängima. Miks ei kohtu nad vabas looduses tegelikult mitte kunagi?",
            answer: "Mis on see, et jääkarud elavad põhjapoolkeral (Arktikas) ja pingviinid lõunapoolkeral?",
            note: "Ainus ekvaatorini ulatuv liik on Galápagose pingviin, kuid Arktikasse ei jõua ükski pingviin."
          },
          {
            points: 300,
            clue: "Paljud pered toovad jõuludeks hariliku kuuse asemel tuppa ühe teise okaspuu perekonna esindaja, sest selle pehmed lapikud okkad ei torgi ega pudene kuivades põrandale. Mis puu see on?",
            answer: "Mis on nulg?",
            note: "Euroopa istandustes kasvatatakse jõulupuuks kõige sagedamini kaukaasia nulgu."
          },
          {
            points: 400,
            clue: "Inglise ja Ameerika jõulutraditsioonis riputatakse ukseavasse valgete marjadega poolparasiitne igihaljas taim (inglise keeles mistletoe), mille all kohtudes tuleb suudlus anda. Mis on selle taime eestikeelne nimi?",
            answer: "Mis on puuvõõrik?",
            note: "Puuvõõrik kasvab kerajate puhmastena lehtpuude okstel ning on viimastel kümnenditel levinud ka Eestisse."
          },
          {
            points: 500,
            clue: "See omapärase risti kaarduva nokaga Eesti metsalind ei oota kevadet, vaid ehitab pesa ja haub pojad välja sageli keset südatalvist pakast, kui kuuskedel on rikkalikult seemneid.",
            answer: "Kes on käbilind (kuuse-käbilind)?",
            note: "Ristuv nokk on kohastunud kuuse- ja männikäbide soomuste lahtikangutamiseks."
          }
        ]
      },
      {
        title: "Jõuluvana maailm",
        questions: [
          {
            points: 100,
            clue: "Millist jooki ja millist küpsetist jäetakse USA-s ja Kanadas jõuluööl jõuluvanale kuuse juurde lauale kehakinnituseks?",
            answer: "Mis on piim ja küpsised?",
            note: "Suurbritannias jäetakse jõuluvanale piima asemel tihti hoopis klaasike šerrit ja porgand põhjapõdrale."
          },
          {
            points: 200,
            clue: "Millise Soome linna lähedal polaarjoonel tegutseb Jõuluvana küla ja ametlik peapostkontor, kuhu saabub igal aastal üle poole miljoni kirja?",
            answer: "Mis on Rovaniemi?",
            note: "Rovaniemi on Lapimaa maakonna halduskeskus."
          },
          {
            points: 300,
            clue: "Austria ja Lõuna-Saksamaa Alpi-pärimuses saadab detsembri alguses püha Nikolausi sarvede ja karvase kasukaga hirmuäratav deemonlik kaaslane, kes karistab ulakaid lapsi. Mis on tema nimi?",
            answer: "Kes on Krampus?",
            note: "5. detsembri õhtul peetakse Austrias ja Baierimaal tänaseni lärmakaid Krampuse rongkäike."
          },
          {
            points: 400,
            clue: "Hollandis ja Belgias tähistatakse detsembri alguses jõuluvana eelkäija Sinterklaasi püha. Millisest Lõuna-Euroopa riigist saabub Sinterklaas sealse pärimuse järgi igal sügisel aurulaevaga kohale?",
            answer: "Mis on Hispaania?",
            note: "Hollandi pärimuse järgi elab Sinterklaas ülejäänud aasta Hispaanias ja toob sealt laevaga kaasa ka mandariine."
          },
          {
            points: 500,
            clue: "Soome pärimuse järgi asub jõuluvana päris salajane kodu ja töökoda mitte Rovaniemis, vaid Ida-Lapimaal Vene piiri ääres kõrguva tundramäe sees, mille nimi viitab võimele kuulda laste soove. Mis mägi see on?",
            answer: "Mis on Korvatunturi?",
            note: "486 meetri kõrgusel Korvatunturil („Kõrvatundrul“) on kolm kõrvakujulist tippu."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Jõulud kalendris",
      clue: "Kui Eestis peetakse peamist jõuluõhtut 24. detsembril ning USA-s ja Suurbritannias avatakse kingitused 25. detsembri hommikul, siis millisel kuupäeval (ja kuul) tähistavad esimest jõulupüha vana ehk Juliuse kalendrit järgivad õigeusu kirikud?",
      answer: "Mis on 7. jaanuar?",
      note: "Juliuse ja Gregoriuse kalendri vahe on 20. ja 21. sajandil 13 päeva (25. detsember + 13 päeva = 7. jaanuar)."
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
            clue: "Millise Eesti linna Raekoja platsil peetakse igal talvel jõuluturgu, mis valiti 2019. aastal Euroopa parimaks jõuluturuks?",
            answer: "Mis on Tallinn?",
            note: "Tallinna jõuluturu südameks on sajanditepikkuse traditsiooniga Raekoja platsi jõulupuu."
          },
          {
            points: 200,
            clue: "Kuidas nimetati Eestis vanasti aastavahetuse pühi (skandinaavia laensõnaga „uus aasta“), mida Nõukogude perioodil tähistati ametlikult jõulude asemel?",
            answer: "Mis on näärid?",
            note: "Sõna pärineb alamsaksa või rootsi väljendist nyår ehk uus aasta."
          },
          {
            points: 300,
            clue: "13. detsembril tähistatakse Rootsis ja Eesti rannarootsi aladel valgusepüha, mil valges rüüs neiu kannab peas põlevate küünaldega pärga. Mis päev see on?",
            answer: "Mis on luutsinapäev (püha Lucia päev)?",
            note: "Püha Lucia nime seostatakse ladinakeelse sõnaga lux ehk valgus."
          },
          {
            points: 400,
            clue: "6. detsembril tähistatav jõuluvana eelkäija püha Nikolause mälestuspäev, mis vanarahva uskumuse järgi pidi veed kinni kaanetama, kannab eesti rahvakalendris just seda nime.",
            answer: "Mis on nigulapäev?",
            note: "Püha Nikolaus oli meremeeste ja kaupmeeste kaitsepühak, kellele pühitseti ka Tallinna Niguliste kirik."
          },
          {
            points: 500,
            clue: "Eesti vanas jõulukombestikus küpsetati pühadeks eriline seakujuline leib, mida hoiti õnne ja viljakuse tagamiseks kogu pühadeaja laual ning jagati kevadel loomadele. Mis nime see jõululeib kandis?",
            answer: "Mis on jõuluorikas?",
            note: "Põhja-Eestis ja saartel tuntud jõuluorikas (Hiiumaal ka jõulukult) pidi tagama hea vilja- ja karjaõnne."
          }
        ]
      },
      {
        title: "Ekraanilemmikud",
        questions: [
          {
            points: 100,
            clue: "Mis on filmi „Üksinda kodus“ peategelase Kevini ja tema suure perekonna perekonnanimi?",
            answer: "Mis on McCallister?",
            note: "Macaulay Culkini kehastatud poisi täisnimi on Kevin McCallister."
          },
          {
            points: 200,
            clue: "Selles Janno Põldma ja Heiki Ernitsa 2001. aasta Eesti joonisfilmis satuvad kaks väikest putukat Tim ja Mia koos maha saetud metsakuusega inimeste tuppa.",
            answer: "Mis on „Lepatriinude jõulud“?",
            note: "Tegu oli esimese täispika Eesti animafilmiga, mis jõudis kinolevisse."
          },
          {
            points: 300,
            clue: "Kuidas nimetatakse Tim Burtoni 1993. aasta kultuslikku nukufilmi, kus Halloweeni-linna kõrvitsakuningas Jack Skellington otsustab jõuluvana ameti üle võtta?",
            answer: "Mis on „Jõulueelne õuduslugu“ (The Nightmare Before Christmas)?",
            note: "Filmi lavastas Henry Selick Tim Burtoni poeemi ja tegelaskujude põhjal."
          },
          {
            points: 400,
            clue: "1994. aasta menukomöödias „Jõulumees“ (The Santa Clause) kukub jõuluvana katuselt alla ning tavaline pereisa Scott Calvin peab tema kuue selga tõmbama ja ameti üle võtma. Milline Ameerika näitleja mängib peaosa?",
            answer: "Kes on Tim Allen?",
            note: "Tim Allen (tuntud ka sarjast „Kodu korda“) kehastas jõuluvana ka filmi kahes järjes ja hilisemas telesarjas."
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
            clue: "Millises keeles lauldakse nimirida José Feliciano kuulsas pühadehitis „Feliz Navidad“?",
            answer: "Mis on hispaania keel?",
            note: "„Feliz Navidad, próspero año y felicidad“ tähendab häid jõule, edukat aastat ja õnne."
          },
          {
            points: 200,
            clue: "See Pjotr Tšaikovski muinasjutuline ballett, kus jõuluõhtul ärkab ellu puust mängusõdur ja võitleb Hiirekuningaga, kuulub igal detsembril maailma teatrite mängukavva.",
            answer: "Mis on „Pähklipureja“?",
            note: "Ballett esietendus Peterburis Maria teatris detsembris 1892."
          },
          {
            points: 300,
            clue: "Maailmakuulus koorilaul „Carol of the Bells“ (tuntud ka filmist „Üksinda kodus“) põhineb 1916. aastal loodud uusaastalaulul „Štšedrõk“, mis pärineb just sellest Ida-Euroopa riigist.",
            answer: "Mis on Ukraina?",
            note: "Helilooja Mõkola Leontovõtši kooriteos sai ingliskeelsed jõulusõnad 1936. aastal USA-s."
          },
          {
            points: 400,
            clue: "1984. aastal salvestasid Briti ja Iiri popstaarid (sh Bono, Sting ja George Michael) Etioopia näljahäda leevendamiseks heategevusliku jõuluhiti „Do They Know It's Christmas?“. Mis nime kandis see supergrupp?",
            answer: "Mis on Band Aid?",
            note: "Algatuse vedajad Bob Geldof ja Midge Ure korraldasid järgmisel suvel ka kuulsa Live Aidi kontserdi."
          },
          {
            points: 500,
            clue: "Georg Friedrich Händeli kuulsaim kooriosa „Halleluuja“ kõlab sageli jõulukontsertidel üle maailma. Mis on selle 1741. aastal loodud Händeli suurteose (oratooriumi) pealkiri, kust see koor pärineb?",
            answer: "Mis on „Messias“?",
            note: "Pärimuse järgi tõusis Inglise kuningas George II Londoni esiettekandel „Halleluuja“ ajal püsti, pannes aluse publiku püstitõusmise tavale."
          }
        ]
      },
      {
        title: "Jõululaud & köök",
        questions: [
          {
            points: 100,
            clue: "Kuldkollane magushapu hoidis nelgi ja kaneeliga marineeritud suurest aedviljast, mis käib Eestis verivorsti ja seaprae kõrvale.",
            answer: "Mis on kõrvitsasalat (marineeritud kõrvits)?",
            note: "Nelgiterad ja kaneelikoor annavad marineeritud kõrvitsale iseloomuliku jõulumaitse."
          },
          {
            points: 200,
            clue: "Millisest teraviljast keedetakse piimaga Põhjamaade traditsiooniline valge jõulupuder, mille sisse peidetakse üks õnnemandel?",
            answer: "Mis on riis (riisipuder)?",
            note: "Sajandeid tagasi oli imporditud riis Põhjamaades haruldane ja kallis pidupäevatoit."
          },
          {
            points: 300,
            clue: "Prantsusmaa traditsiooniline jõulukook Bûche de Noël on šokolaadikreemiga kaetud rullbiskviit, mille pind kujundatakse kahvliga puukoore sarnaseks. Mida sõna „bûche“ tähendab ehk mida see kook sümboliseerib?",
            answer: "Mis on jõuluhalg (puuhalg)?",
            note: "Magustoit meenutab vana Euroopa kommet põletada koldes pühade ajal suurt jõuluhalgu."
          },
          {
            points: 400,
            clue: "Rootsi jõuluaja kuulsatele S-tähe kujulistele kollastele saiakestele (lussekatter) annab iseloomuliku kuldse värvi ja aroomi just see maailma kalleimaks peetav vürts.",
            answer: "Mis on safran?",
            note: "Safranit saadakse safrankrookuse käsitsi korjatud kuivatatud emakasuudmetest."
          },
          {
            points: 500,
            clue: "Poola, Leedu ja Ukraina traditsioonilisel jõululaupäeva õhtusöögil (Wigilia / Kūčios) kaetakse laud kindla arvu erinevate lihavabade paasturoogadega. Mitu rooga peab sel pidulaual olema?",
            answer: "Mis on 12 (kaksteist)?",
            note: "Kaksteist rooga sümboliseerivad Jeesuse kahtteist apostlit ja aasta kahtteist kuud."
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
            clue: "Eestis ja Skandinaavias särab detsembris paljudel aknalaudadel kolmnurkne elektriline advendiküünlajalg. Mitu pirni ehk küünalt sellel traditsiooniliselt on?",
            answer: "Mis on seitse (7)?",
            note: "Esimese elektrilise seitsmeharulise aknaküünlajala konstrueeris rootslane Oskar Andersson 1934. aastal."
          },
          {
            points: 300,
            clue: "Enne kui Saksamaal hakati 19. sajandil puhuma klaasist jõulukuule, riputati kuuseokstele söödavaid vilju, mille ümara kuju järgi esimesed klaasehted loodi. Mis vilju kuusele riputati?",
            answer: "Mis on õunad?",
            note: "Pärimuse järgi hakkasid Lauscha klaasipuhujad klaasõunu valmistama aastal, mil õunasaak ikaldus."
          },
          {
            points: 400,
            clue: "Rootsi linnas Gävles püstitatakse alates 1966. aastast igal advendiajal keskväljakule 13 meetri kõrgune õlgedest jõulukuju, mis on saanud kurikuulsaks sellega, et süütajad on selle kümneid kordi maha põletanud. Mis looma see kuju kujutab?",
            answer: "Mis on jõulusokk (kits / Gävle sokk)?",
            note: "Gävle soku (Gävlebocken) käekäiku jälgitakse igal detsembril otsekaameratest üle maailma."
          },
          {
            points: 500,
            clue: "See läikivate ogaliste lehtede ja erkpunaste marjadega igihaljas põõsas (inglise keeles holly) on Inglismaa ja Ameerika jõulupärgade ning -kaartide klassikaline sümbol. Mis on selle taime eestikeelne nimi?",
            answer: "Mis on iileks (teravalehine iileks)?",
            note: "Teravalehine iileks (Ilex aquifolium) talub pehmet merelist kliimat ja kasvab Eestis kohati ka Lääne-Eesti saartel."
          }
        ]
      },
      {
        title: "Kingikott & ajalugu",
        questions: [
          {
            points: 100,
            clue: "Uue Testamendi jõululoo järgi sündis Jeesuslaps Juudamaal just selles linnas.",
            answer: "Mis on Petlemm?",
            note: "Maarja ja Joosep rändasid Petlemma Rooma keisri Augustuse rahvaloenduse tõttu."
          },
          {
            points: 200,
            clue: "Millise suure sõja esimesel talvel ronisid Saksa ja Briti sõdurid jõuluõhtul läänerindel kaevikutest välja, laulsid jõululaule ja pidasid eikellegimaal maha kuulsa jõuluvaherahu?",
            answer: "Mis on Esimene maailmasõda?",
            note: "Spontaanne relvarahu leidis aset 1914. aasta jõulude ajal Belgias Ypres'i ümbruses."
          },
          {
            points: 300,
            clue: "Hommikumaa targad tõid piibliloo järgi vastsündinud Jeesusele kolm väärtuslikku kingitust: kulda, viirukit ja veel üht lõhnavat puuvaiku. Mis oli see kolmas kingitus?",
            answer: "Mis on mürr?",
            note: "Mürri kasutati antiikajal kallite salvide, parfüümide ja ravimite koostisosana."
          },
          {
            points: 400,
            clue: "Maailma esimene trükitud ja müügiks toodetud jõulukaart saadeti 1843. aastal postiga laiali just selles Euroopa pealinnas.",
            answer: "Mis on London?",
            note: "Esimese 1000 eksemplaris trükitud jõulukaardi tellis Londonis Sir Henry Cole."
          },
          {
            points: 500,
            clue: "Esimesel jõulupühal, 25. detsembril 800. aastal kroonis paavst Leo III Rooma Püha Peetruse basiilikas Lääne-Rooma eeskujul keisriks ühe Euroopa ajaloo kuulsaima valitseja. Kelle?",
            answer: "Kes on Karl Suur (Charlemagne)?",
            note: "Frangi kuninga Karl Suure jõulukroonimine pani aluse hilisemale Pühale Rooma keisririigile."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Kirjandusklassika",
      clue: "Charles Dickensi kuulsas 1843. aasta jutustuses „Jõululugu“ (A Christmas Carol) külastavad ihnsat vanameest jõuluööl kolm jõuluvaimu. Mis on selle peategelase perekonnanimi?",
      answer: "Kes on (Ebenezer) Scrooge?",
      note: "Inglise keeles muutus sõna „scrooge“ selle raamatu mõjul kitsipunga üldnimeks (sama nime kannab inglise keeles ka Onu Robert — Scrooge McDuck)."
    }
  },

  // =========================================================================
  // KOMPLEKT 3: Pere & sõbrad (Sujuv–mõõdukas, ilma titeküsimusteta)
  // =========================================================================
  {
    id: "komplekt-3",
    name: "3. Pere & sõbrad",
    difficulty: "Sujuv–mõõdukas",
    description: "Kingilood, perefilmid, kaasalaulmine, magusad pühad, maailma jõulud ja talvetaevas.",
    categories: [
      {
        title: "Päkapiku töökoda",
        questions: [
          {
            points: 100,
            clue: "Kuidas nimetatakse seltskondlikku kingivahetust (inglise keeles Secret Santa), kus iga osaleja tõmbab sedeliga ühe kaaslase nime ja teeb kingi vaid talle?",
            answer: "Mis on loosipakk?",
            note: "Loosipakk on levinud tava nii Eesti koolides, töökollektiivides kui ka suuremates peredes."
          },
          {
            points: 200,
            clue: "Selle 1932. aastal asutatud Taani mänguasjatootja teemalised advendikalendrid (nt City, Friends ja Star Wars) kuuluvad igal detsembril laste menukaimate kingisoovide hulka.",
            answer: "Mis on LEGO?",
            note: "Nimi LEGO tuleb taanikeelsest väljendist „leg godt“ ehk „mängi hästi“."
          },
          {
            points: 300,
            clue: "1980. aasta jõulude ülemaailmseks müügihitiks sai ühe Ungari arhitektuuriprofessori leiutatud kuuevärviline pööratavate tahkudega nuputamismänguasi. Mis mänguasi see on?",
            answer: "Mis on Rubiku kuubik?",
            note: "Ernő Rubiku leiutist on maailmas müüdud üle poole miljardi eksemplari."
          },
          {
            points: 400,
            clue: "1997. aasta jõulude kuumim elektrooniline kingihitt oli väike munakujuline võtmehoidja Jaapanist, mille ekraanil elavat digitaalset lemmiklooma tuli iga päev toita. Mis mänguasi see oli?",
            answer: "Mis on Tamagotchi?",
            note: "Tamagotchisid on maailmas müüdud kokku ligi 100 miljonit."
          },
          {
            points: 500,
            clue: "Ingliskeelne pehme mängukaru nimetus sai 1902. aastal alguse ühe USA presidendi hüüdnimest, kes keeldus jahikäigul kinni seotud karupoega tulistamast. Millise USA presidendi järgi kaisukaru nime sai?",
            answer: "Kes on Theodore (Teddy) Roosevelt?",
            note: "USA 26. presidendi jahilugu inspireeris ajalehekarikatuuri, mille põhjal valmistati esimesed „Teddy's bear“ kaisukarud."
          }
        ]
      },
      {
        title: "Perefilmid & multikad",
        questions: [
          {
            points: 100,
            clue: "Mis nime kannab Disney animafilmi „Lumekuninganna ja igavene talv“ (Frozen) rõõmsameelne lumememm, kes unistab soojast suvest?",
            answer: "Kes on Olaf?",
            note: "Eestikeelses dublaažis andis Olafile hääle Karol Kuntsel."
          },
          {
            points: 200,
            clue: "Rootsis koguneb pea pool riiki igal jõululaupäeval kell 15 teleri ette vaatama ühe kuulsa meremehesärgis ja kergesti ärrituva Disney pardi pühadesaadet. Kes on see tegelane?",
            answer: "Kes on Piilupart Donald (Kalle Anka)?",
            note: "Traditsiooniline saade „Kalle Anka och hans vänner önskar God Jul“ on Rootsi eetris igal aastal alates 1960. aastast."
          },
          {
            points: 300,
            clue: "1984. aasta jõuluaja komöödias „Gremlinid“ kingitakse poisile armas karvane olend Gizmo, keda ei tohi mitte mingil juhul toita pärast just seda kellaaega.",
            answer: "Mis on südaöö (kell 00.00)?",
            note: "Pärast südaööd söötmisel muutuvad armsad mogwaid pahatahtlikeks gremliniteks."
          },
          {
            points: 400,
            clue: "Esimeses „Üksinda kodus“ filmis jätavad murdvargad Harry ja Marv oma visiitkaardina igas tühjendatud majas kraanikausis vee jooksma. Millise hüüdnimega nad oma duot ise kutsuvad?",
            answer: "Mis on Märjad Bandiidid (Wet Bandits)?",
            note: "Teises filmis nimetab Marv nad kleeplindi järgi ümber Kleepuvateks Bandiitideks (Sticky Bandits)."
          },
          {
            points: 500,
            clue: "Millise Ameerika lastekirjaniku ja illustraatori (kodanikunimega Theodor Geisel) 1957. aasta värssraamatust pärineb jõule varastava Grinchi tegelaskuju?",
            answer: "Kes on Dr. Seuss?",
            note: "Dr. Seussi tuntuimate teoste hulka kuulub ka „Kübaraga kass“ (The Cat in the Hat)."
          }
        ]
      },
      {
        title: "Laulame kaasa",
        questions: [
          {
            points: 100,
            clue: "Millise kuulsa Rootsi neliku 1980. aasta aastavahetuse hitt kannab pealkirja „Happy New Year“?",
            answer: "Mis on ABBA?",
            note: "Lugu ilmus ABBA albumil „Super Trouper“."
          },
          {
            points: 200,
            clue: "Mis keeles kirjutati algselt maailma tuntuim jõululaul „Püha öö“ enne, kui see tõlgiti enam kui 300 keelde?",
            answer: "Mis on saksa keel („Stille Nacht“)?",
            note: "Laul sündis 1818. aastal Salzburgi lähedal."
          },
          {
            points: 300,
            clue: "Elvis Presley kuulsas pühadehitis ei ole ilma kallimata veedetud jõulud mitte valged, vaid just seda värvi („... Christmas without you“).",
            answer: "Mis on sinine („Blue Christmas“)?",
            note: "Inglise keeles tähendab „blue“ ühtlasi kurba või igatsevat meeleolu."
          },
          {
            points: 400,
            clue: "Inglise jõululaulus „The Twelve Days of Christmas“ saadab kallim esimesel jõulupühal kingiks põldpüü (a partridge) just selle viljapuu otsas.",
            answer: "Mis on pirnipuu (in a pear tree)?",
            note: "Kaheteistkümne päeva jooksul kordub see rida laulu iga salmi lõpus."
          },
          {
            points: 500,
            clue: "1971. aastal ilmunud sõjavastase sõnumiga jõuluklassika „Happy Xmas (War Is Over)“ („So this is Christmas, and what have you done...“) kirjutas ja laulis kuulsaks just see Briti rokkmuusik.",
            answer: "Kes on John Lennon?",
            note: "Lennon salvestas loo New Yorgis koos Yoko Ono ja Harlemi lastekooriga."
          }
        ]
      },
      {
        title: "Magusad pühad",
        questions: [
          {
            points: 100,
            clue: "Milline Eesti vanim ja tuntuim magusavabrik toodab pühadeks šokolaadist jõuluvanasid ning klassikalisi „Maiuspala“ komme?",
            answer: "Mis on Kalev?",
            note: "Tallinna martsipani- ja šokolaaditööstuse eelkäija alustas tegevust juba 1806. aastal."
          },
          {
            points: 200,
            clue: "Koduse piparkoogiglasuuri valmistamiseks vahustatakse tuhksuhkur vähese sidrunimahla ja just selle toore muna osaga, et glasuur jääks lumivalge ja kuivaks kõvaks.",
            answer: "Mis on munavalge?",
            note: "Ühe munavalge kohta kulub paksu glasuuri saamiseks umbes 150–200 grammi tuhksuhkrut."
          },
          {
            points: 300,
            clue: "Lisaks kaneelile, nelgile ja ingverile kuulub piparkoogivürtside segusse ja Skandinaavia pühadesaiadesse see roheliste kupardega aromaatne vürts.",
            answer: "Mis on kardemon?",
            note: "Kardemon on safrani ja vanilli järel üks maailma hinnalisemaid vürtse."
          },
          {
            points: 400,
            clue: "1982. aastal Itaalias turule toodud ümmargune sarapuupähkli-vahvlikomm, mis on mähitud kuldsesse fooliumpaberisse ja kuulub pühade ajal populaarseimate kinkekommide hulka.",
            answer: "Mis on Ferrero Rocher?",
            note: "Kommi keskel on terve röstitud sarapuupähkel pähklikreemi ja vahvlikesta sees."
          },
          {
            points: 500,
            clue: "Kuidas nimetatakse suhkrusiirupis läbi keedetud ja kuivatatud puuviljakoore (enamasti apelsini- või sidrunikoore) tükikesi, mida lisatakse rikkalikult jõulukeeksidesse ja pühadesaiadesse?",
            answer: "Mis on sukaad?",
            note: "Traditsiooniliselt valmistati sukaadi eriti paksu koorega näsiniin- ehk sukaaditsitrusest."
          }
        ]
      },
      {
        title: "Ümber maailma",
        questions: [
          {
            points: 100,
            clue: "Millises meie naaberriigis on jõululaupäeva pärastlõunal enne pidusööki peaaegu igas peres kindlaks pühadeosaks vaikselt jõulusaunas käimine?",
            answer: "Mis on Soome?",
            note: "Jõulusauna komme oli vanasti laialt levinud ka Eesti taluperedes."
          },
          {
            points: 200,
            clue: "New Yorgis süüdatakse igal detsembril tuled maailmakuulsal hiigelkuusel, mis kõrgub uisuväljaku kohal just selle Manhattani äri- ja meelelahutuskeskuse (... Center) ees.",
            answer: "Mis on Rockefeller Center?",
            note: "Sama kuuse all kohtub Kevin oma emaga filmi „Üksinda kodus 2“ lõpus."
          },
          {
            points: 300,
            clue: "Poolas, Tšehhis ja Slovakkias ei ole jõululaupäeva pidulaua peamiseks roaks mitte sealiha, vaid just see mageveekala, kelle soomust kantakse uuel aastal rahakotis rahaõnneks.",
            answer: "Mis on karpkala?",
            note: "Vanema kombe kohaselt toodi elus karpkala paar päeva enne pühi koju vanni ujuma."
          },
          {
            points: 400,
            clue: "India ookeanis asub Jõulusaar (Christmas Island), mis sai nime 1643. aasta esimesel jõulupühal ja on kuulus miljonite punaste krabide iga-aastase rände poolest. Millisele riigile see saar kuulub?",
            answer: "Mis on Austraalia?",
            note: "Teine samanimeline korallatoll (Kiritimati) asub Vaikses ookeanis ja kuulub Kiribatile."
          },
          {
            points: 500,
            clue: "Alates 1947. aastast saadab üks Euroopa pealinn Londonile tänutäheks Teise maailmasõja aegse toetuse eest igal talvel suure jõulukuuse, mis püstitatakse Trafalgari väljakule. Milline linn selle kuuse kingib?",
            answer: "Mis on Oslo?",
            note: "Norra kuningas Haakon VII ja valitsus tegutsesid Teise maailmasõja ajal Saksa okupatsiooni eest eksiilis Londonis."
          }
        ]
      },
      {
        title: "Talveilm & taevas",
        questions: [
          {
            points: 100,
            clue: "Kuidas nimetatakse põhjamaade talveöös taevas kumavaid rohekaid ja punakaid valguskardinaid (ladina keeles Aurora borealis)?",
            answer: "Mis on virmalised?",
            note: "Virmalised tekivad, kui Päikeselt pärit laetud osakesed põrkuvad Maa atmosfääri ülakihtidega."
          },
          {
            points: 200,
            clue: "Kuidas nimetatakse detsembri teises pooles saabuvat astronoomilist hetke, mil põhjapoolkeral on aasta kõige lühem päev ja kõige pikem öö?",
            answer: "Mis on talvine pööripäev?",
            note: "Pärast talvist pööripäeva hakkavad päevad põhjapoolkeral taas kukesammu võrra pikenema."
          },
          {
            points: 300,
            clue: "Mis nime kannab soome keelest ka eesti keelde jõudnud mõiste, millega tähistatakse Lapimaa polaarööd ning laiemalt Põhjamaade kõige pimedamat talveaega?",
            answer: "Mis on kaamos?",
            note: "Põhja-Soomes Utsjoel kestab päikesetõusuta kaamoseaeg ligi kaks kuud."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse pakaselisel talvepäeval või -ööl tekkivat optilist atmosfäärinähtust, kus õhus hõljuvates jääkristallides murduv valgus moodustab päikese või kuu ümber heleda rõnga?",
            answer: "Mis on halo?",
            note: "Kõige sagedamini esineb 22-kraadine haloring; vanarahvas ennustas halo järgi ilmamuutust või külma süvenemist."
          },
          {
            points: 500,
            clue: "Millist nime kannab kogu öise tähistaeva kõige heledam täht, mis särab talveöödel Eesti lõunataevas Orioni vööst vasakule alla vaadates Suure Peni tähtkujus?",
            answer: "Mis on Siirius?",
            note: "Siirius asub Maast vaid 8,6 valgusaasta kaugusel ning on tuntud ka Orjatähe nime all."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Talvised muinasjutud",
      clue: "Taani muinasjutuvestja Hans Christian Andersen kirjutas kurva vana-aastaõhtu loo vaesest paljasjalgsest lapsest, kes süütab tänavanurgal külma peletamiseks ükshaaval oma müügiks mõeldud kauba ning näeb leekides sooja ahju, jõulupraadi, säravat kuuske ja oma vanaema. Mis on selle kuulsa muinasjutu pealkiri?",
      answer: "Mis on „Tütarlaps väävlitikkudega“?",
      note: "1845. aastal ilmunud „Den lille Pige med Svovlstikkerne“ on üks Anderseni tuntuimaid lühijutte kogu maailmas."
    }
  },

  // =========================================================================
  // KOMPLEKT 4: Mälumängur (Krõbedam komplekt)
  // =========================================================================
  {
    id: "komplekt-4",
    name: "4. Mälumängur",
    difficulty: "Krõbedam",
    description: "Raskem komplekt: vanad rahvakombed, maailma folkloor, filmikunst, muusika ja ajalugu.",
    categories: [
      {
        title: "Eesti jõulukombed",
        questions: [
          {
            points: 100,
            clue: "Vanarahva kombe kohaselt toodi jõuludeks tuppa põrandale just see materjal, millel mängiti jõulumänge ja mille lakke viskamisega ennustati uue aasta viljasaaki.",
            answer: "Mis on õled (jõuluõled)?",
            note: "Mida rohkem kõrsi laepalkide vahele rippuma jäi, seda paremat vilja-aastat oodati."
          },
          {
            points: 200,
            clue: "Enne punakuuelise jõuluvana levimist käis Eesti taludes perest peresse just see pahupidi kasuka ja sarvedega tegelane.",
            answer: "Kes on jõulusokk (näärisokk)?",
            note: "Jõulusokk puksis lapsi, kontrollis lugemisoskust ja tõi pererahvale uueks aastaks õnne."
          },
          {
            points: 300,
            clue: "Seda 21. detsembril tähistatavat rahvakalendri tähtpäeva peeti vanasti jõuluaja alguseks ja suureks suurpuhastuspäevaks, mil viidi salaja naabri ukse taha vanadest riietest ja õlgedest topis.",
            answer: "Mis on toomapäev?",
            note: "Mustust ja laiskust sümboliseerivat topist kutsuti Tahma-Toomaks ning toomapäevast alates lõpetati ketrustööd."
          },
          {
            points: 400,
            clue: "Pärimuse järgi püstitas 1441. aastal Tallinna Raekoja platsile ühe maailma esimese avaliku jõulupuu just see vallaliste kaupmeeste ühendus.",
            answer: "Mis on Mustpeade vennaskond?",
            note: "Tallinn ja Riia peavad siiani sõbralikku vaidlust maailma esimese avaliku jõulukuuse tiitli üle."
          },
          {
            points: 500,
            clue: "Teine jõulupüha, 26. detsember, on Eesti põhjaranniku ja Soome rahvakalendris tuntud püha Stefanose järgi ka hobustepühana, mil hobustele pakuti õlut ja kaeru. Mis nime see rahvakalendri päev kannab?",
            answer: "Mis on tabanipäev (ehk tehvanipäev)?",
            note: "Soomes on sama päev tänaseni tuntud kui Tapaninpäivä; Põhja-Eestis käisid sel päeval ringi ka tabanisandid."
          }
        ]
      },
      {
        title: "Jõulufilmid",
        questions: [
          {
            points: 100,
            clue: "Selles 1988. aasta märulifilmis võitleb New Yorgi politseinik John McClane jõulupeol Los Angelese pilvelõhkujas Nakatomi Plaza.",
            answer: "Mis on „Visa hing“ (Die Hard)?",
            note: "Bruce Willise kehastatud John McClane'i seiklus on kuulsaim alternatiivne jõulufilm."
          },
          {
            points: 200,
            clue: "Selles 2018. aasta Eesti koguperefilmis satub 10-aastane linnatüdruk talvevaheajaks salapärasesse Lõuna-Eesti tallu ja avastab ürgse metsa saladuse.",
            answer: "Mis on „Eia jõulud Tondikakul“?",
            note: "Filmi režissöör on Anu Aun ning peaosas mängis Paula Rits."
          },
          {
            points: 300,
            clue: "Selles 2003. aasta Briti romantilises komöödias põimuvad londonlaste jõulueelsed lood ning vananev rokkstaar Billy Mack püüab jõuluedetabeli tippu vallutada looga „Christmas Is All Around“.",
            answer: "Mis on „Armastus on see...“ (Love Actually)?",
            note: "Filmi lavastas Richard Curtis."
          },
          {
            points: 400,
            clue: "Milline legendaarne filmilavastaja tõi 1999. aastal ekraanile oma viimaseks jäänud psühholoogilise draama „Silmad pärani kinni“ (Eyes Wide Shut), mille kogu tegevustik hargneb keset jõulutuledes New Yorki?",
            answer: "Kes on Stanley Kubrick?",
            note: "Peaosades mängisid Tom Cruise ja Nicole Kidman; Kubrick suri vaid mõni päev pärast montaaži lõpetamist."
          },
          {
            points: 500,
            clue: "Millise Põhjamaade filmiklassiku 1982. aasta neli Oscarit võitnud perekonnadraama „Fanny ja Alexander“ algab unustamatu, ligi tunnipikkuse 1907. aasta jõulupeoga Uppsala suguvõsahäärberis?",
            answer: "Kes on Ingmar Bergman?",
            note: "Poolautobiograafiline suurfilm võitis parima võõrkeelse filmi Oscari."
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
            clue: "1984. aastal ilmunud jõuluklassika „Last Christmas“, mille kuulmise vältimisest on detsembris saanud ülemaailmne naljamäng, esitas just see Briti popduo.",
            answer: "Mis on Wham!?",
            note: "Ansamblisse kuulusid George Michael ja Andrew Ridgeley ning kuulmise vältimise mäng kannab nime Whamageddon."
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
            clue: "Soome kõige põhjapoolsem ja pindalalt suurim maakond, mida tuntakse üle maailma jõuluvana kodupaigana.",
            answer: "Mis on Lapimaa?",
            note: "Lapimaa pindala moodustab ligi kolmandiku kogu Soomest."
          },
          {
            points: 200,
            clue: "Selles Aasia riigis on alates 1974. aasta reklaamikampaaniast saanud miljonite perede jõululaupäeva traditsiooniks süüa pidusööki kiirtoiduketist KFC.",
            answer: "Mis on Jaapan?",
            note: "Kampaania loosung „Kurisumasu ni wa Kentakkii!“ muutis krõbekana Jaapanis jõulutoiduks, mida broneeritakse nädalaid ette."
          },
          {
            points: 300,
            clue: "Detsembris erkpunaste kõrglehtedega õitsev populaarne potitaim jõulutäht (inglise keeles poinsettia) pärineb looduslikult just sellest Põhja-Ameerika riigist, kus asteegid seda juba sajandeid tagasi kasutasid.",
            answer: "Mis on Mehhiko?",
            note: "Taime tõi 1820. aastatel USA-sse esimene Ühendriikide saadik Mehhikos Joel Roberts Poinsett."
          },
          {
            points: 400,
            clue: "Islandi folklooris jagavad enne jõule sussi sisse kinke 13 jõuluselli (Jólasveinar), kuid laisku inimesi, kes pole pühadeks ühtki uut rõivaeset saanud, luurab pühadeajal üks hiiglaslik koduloom. Mis loom?",
            answer: "Mis on kass (jõulukass / Jólakötturinn)?",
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
            clue: "Mis nime kannab 1939. aastal Robert L. May loodud jõuluvana kuulsaim juhtpõhjapõder, kelle helendav punane nina näitab saanile udus teed?",
            answer: "Kes on Rudolph?",
            note: "Rudolph loodi algselt Ameerika kaubamajaketi Montgomery Ward tasuta pühadevihiku jaoks."
          },
          {
            points: 200,
            clue: "Kuigi punakuuelist jõuluvana joonistati varemgi, kinnistas 1931. aastal kunstnik Haddon Sundblomi reklaamidega tänapäevase muheda jõuluvana kuvandi just see joogitootja.",
            answer: "Mis on Coca-Cola?",
            note: "Sundblom maalis Coca-Cola jõulereklaamide jaoks jõuluvana üle 30 aasta."
          },
          {
            points: 300,
            clue: "Jõuluvana ajalooliseks eeskujuks on 4. sajandil Väike-Aasias Myra linnas tegutsenud helde piiskop. Mis on tema nimi?",
            answer: "Kes on püha Nikolaus (Saint Nicholas)?",
            note: "Hollandikeelsest nimekujust Sinterklaas kujunes inglise keeles Santa Claus."
          },
          {
            points: 400,
            clue: "Zooloogiline fakt: kuna täiskasvanud isased põhjapõdrad heidavad sarved maha hilissügisel, kuid jõuluvana saanipõtradel on jõuluööl uhked sarved peas, on nad bioloogiliselt just sellest soost.",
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
            clue: "Nende krõbedate jõuluküpsiste tainasse käivad tume siirup ja soojad idamaised vürtsid ning peale tehakse tuhksuhkrust glasuur.",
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
            clue: "Jaan Krossi kuulsas jutustuses „Mardileib“ segab keskaegse Tallinna Raeapteegi sell Mart haigele raehärrale mõru ravimi asemel kokku ühe tänapäevalgi armastatud maiustuse. Mis maiustusest on jutt?",
            answer: "Mis on martsipan?",
            note: "Tallinn ja Lübeck on mõlemad tuntud oma sajanditepikkuse martsipanitraditsiooni poolest."
          },
          {
            points: 400,
            clue: "Kuidas nimetatakse Saksamaalt Dresdenist pärit kuulsat piklikku jõulukeeksi, mis sisaldab kuivatatud puuvilju ja martsipani ning kaetakse paksult sulavõi ja tuhksuhkruga?",
            answer: "Mis on stollen (Christstollen)?",
            note: "Dresdeni stollen'i retsepti ja nime kaitseb Euroopa Liidu geograafiline tähis."
          },
          {
            points: 500,
            clue: "Norra, Rootsi ja Soome jõululauale kuulub sajanditevanune tarretisesarnase tekstuuriga kalaroog, mille valmistamiseks leotatakse kuivatatud valget kala päevade kaupa leeliselises lahuses ja seejärel külmas vees. Mis roog see on?",
            answer: "Mis on libekala (lutefisk / lipeäkala)?",
            note: "Esimese kirjaliku teate skandinaavia libekala kohta pani 1555. aastal kirja Rootsi õpetlane Olaus Magnus."
          }
        ]
      }
    ],
    finalJeopardy: {
      category: "Eesti jõuluajalugu",
      clue: "Tallinna raekoja aknalt kuulutatakse igal jõululaupäeva keskpäeval välja ajalooline jõulurahu. Millise 17. sajandi Rootsi valitseja sõnadega Tallinna linnapea jõulurahu välja kuulutab?",
      answer: "Kes on kuninganna Kristiina?",
      note: "Jõulurahu tava sai alguse Rootsi kuninganna Kristiina valitsusajal (1632–1654); Eestis taaselustati see 1993. aastal."
    }
  }
];

window.DEFAULT_GAME_DATA = window.QUESTION_SETS[0];
