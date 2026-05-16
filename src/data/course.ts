export type Material = {
  label: string;
  type: "Aurkezpena" | "Dokumentua" | "PDF" | "Bideoa" | "Proiektua";
  url: string;
  primary?: boolean;
};

export type UnitStatus = "prest" | "prestatzen" | "laster";

export type Unit = {
  id: string;
  title: string;
  evaluation: 1 | 2 | 3;
  status: UnitStatus;
  guidingQuestion: string;
  summary: string;
  objectives: string[];
  keyIdeas: string[];
  materials: Material[];
  activities: string[];
  deliverables: string[];
  sensitive?: boolean;
};

export type Project = {
  id: string;
  title: string;
  evaluation: 1 | 2 | 3;
  summary: string;
  materials: Material[];
};

export const introMaterial: Material = {
  label: "Ikasgaiaren aurkezpena 2025-2026",
  type: "Aurkezpena",
  url: "https://docs.google.com/presentation/d/16wHbv7Ekjuxby7PaBIt1-KDHtT8mAh_i/edit?usp=drivesdk&ouid=105439417032199741808&rtpof=true&sd=true",
  primary: true
};

export const units: Unit[] = [
  {
    id: "01-zer-da-psikologia",
    title: "01. Zer da Psikologia?",
    evaluation: 1,
    status: "prest",
    guidingQuestion: "Zer laguntzen digu psikologiak geure burua eta besteak hobeto ulertzeko?",
    summary:
      "Psikologiaren sorrera historikoa, ikuspegi klasikoak eta gaur egungo begirada integratua lantzeko lehen ibilbidea.",
    objectives: [
      "Psikologia zientzia gisa definitzea eta uste oker nagusiak bereiztea.",
      "Filosofia, Wundt, Freud, konduktismoa eta kognitibismoa kokatzea.",
      "Teoriak eguneroko portaera eta gaur egungo gizartearekin lotzea."
    ],
    keyIdeas: [
      "Psikologia portaera eta prozesu mentalak aztertzen dituen zientzia da.",
      "Ikuspegi bakar batek ez du gizakia azaltzen: datuak, interpretazioa, testuingurua eta emozioa batera irakurri behar dira.",
      "Psikologia ikasteak zintzotasuna, pentsamendu kritikoa eta norbere buruari begiratzeko ausardia eskatzen du."
    ],
    materials: [
      {
        label: "01 Zer da psikologia",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1Sg24mFwisAdjG2185Zbl3gRUFCcUoMhaDZF4XvfJo5Y/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "Fredo - Platon: Psikologiaren hastapenak",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/1nrF-PqHnuFdwCaYu7r7Yd45kAIjwRLEEH_hN8k7_KIk/edit?usp=drivesdk"
      }
    ],
    activities: [
      "Nietzscheren esaldiaren inguruko talde txikiko hausnarketa.",
      "Freud, Watson eta Skinner eguneroko egoeretan aplikatzeko konparaketa.",
      "AIarekin ikerketa txikia: arimaren kontzeptuak gaur egun zer zentzu izan dezakeen."
    ],
    deliverables: [
      "Taldeko definizioa: psikologia guretzat zer den.",
      "Teoria psikologikoen aplikazio-taula egoera zehatzetan.",
      "Ikasitako ideia nagusien laburpen pertsonal laburra."
    ]
  },
  {
    id: "02-portaeraren-oinarri-biologikoak",
    title: "02. Portaeraren oinarri biologikoak",
    evaluation: 1,
    status: "prest",
    guidingQuestion: "Nola eragiten dute garunak, gorputzak eta inguruneak gure portaeran?",
    summary:
      "Eboluzioa, herentzia, nerbio-sistema, garuna eta portaeraren erantzukizunari buruzko kasuak lantzen dira.",
    objectives: [
      "Gizakia izaki biopsikosozial gisa ulertzea.",
      "Herentzia genetikoa eta ingurunea portaeran nola elkarreragiten duten azaltzea.",
      "Garuneko eremuak eta portaeraren aldaketak kasu errealekin lotzea."
    ],
    keyIdeas: [
      "Portaera ez da zuzenean heredatzen; joerak, gaitasunak eta mugak baldintzatzen dira.",
      "Inguruneak potentzial biologikoa garatzeko edo mugatzeko modua baldintzatzen du.",
      "Garuneko aldaketek nortasuna, emozioak eta erantzukizunaren inguruko galderak ireki ditzakete."
    ],
    materials: [
      {
        label: "02 Portaeraren oinarri biologikoak",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1ANETf-VmQ8SaIKTnpqe-uK4git-ydudWs4Acn9AXaFw/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "Bahiketa amigdalarra - Galderak",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/1hb0VBWJAHyBKtjgdxiIBoi7qieS4skUYmIFuq80_AK4/edit?usp=drivesdk"
      },
      {
        label: "Neuromitoak",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/12f5zabkqHoWrD29IDxgV_nWNr1EtmYrbiHW9KxQEx74/edit?usp=drivesdk"
      }
    ],
    activities: [
      "Herentzia, ingurunea eta elkarreragina ehunekotan eztabaidatzea.",
      "Phineas Gage eta Charles Whitman kasuen inguruko eztabaida gidatua.",
      "Neuromitoak identifikatu eta ebidentziarekin alderatzea."
    ],
    deliverables: [
      "Herentzia-ingurunea taula arrazoitua.",
      "Kasu baten inguruko erantzukizunari buruzko gogoeta laburra."
    ]
  },
  {
    id: "03-pertzepzioa-arreta-oroimena",
    title: "03. Pertzepzioa, arreta eta oroimena",
    evaluation: 1,
    status: "prest",
    guidingQuestion: "Ikusten, gogoratzen eta interpretatzen duguna fidagarria al da beti?",
    summary:
      "Pertzepzioaren, arretaren eta oroimenaren mekanismoak lantzen dira, Black Mirror bezalako baliabideekin lotuta.",
    objectives: [
      "Pertzepzioa eta oroimena eraikuntza-prozesu aktibo gisa ulertzea.",
      "Arretak informazioa aukeratzeko eta galtzeko duen rola aztertzea.",
      "Fikziozko egoerak kontzeptu psikologikoekin lotzea."
    ],
    keyIdeas: [
      "Pertzepzioa ez da munduaren kopia hutsa.",
      "Arretak gure esperientzia antolatzen du, baina mugak ditu.",
      "Oroimena berreraiki egiten da, eta horrek identitatearekin lotura zuzena du."
    ],
    materials: [
      {
        label: "03 Pertzepzioa, arreta eta oroimena",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1oy1R8KreYLI8fJk5nK6svhEIdHJWw8wImmaeLoR3ecw/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "03 Pertzepzioa, arreta eta oroimena.pdf",
        type: "PDF",
        url: "https://drive.google.com/file/d/1eSCGbRkvWoCPHcjrnO80Xb1ze83lrkw-/view?usp=drivesdk"
      },
      {
        label: "The Entire History of You - Black Mirror S1E3",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/186YaOqYM_9wYvKlLdfF5Z4rBAeqbjWqde40AO-btgi0/edit?usp=drivesdk"
      }
    ],
    activities: [
      "Ikusmenaren eta oroimenaren mugak erakusten dituzten adibideak aztertzea.",
      "Black Mirror atal baten bidez oroimena eta identitatea eztabaidatzea."
    ],
    deliverables: [
      "Atalaren inguruko galdera gidatuak.",
      "Pertzepzioa eta oroimena lotzen dituen ondorio pertsonala."
    ]
  },
  {
    id: "04-ikaskuntza-psikologiatik",
    title: "04. Ikaskuntza, psikologiatik",
    evaluation: 1,
    status: "prestatzen",
    guidingQuestion: "Nola ikasten dugu, eta zer baldintzek errazten dute ikaskuntza?",
    summary: "Unitatearen materiala oraindik osatzen ari da.",
    objectives: ["Ikaskuntzaren ikuspegi psikologiko nagusiak kokatzea."],
    keyIdeas: ["Ikaskuntza ez da informazioa jasotzea bakarrik: ohiturak, emozioak eta testuingurua ere badira."],
    materials: [],
    activities: ["Irakasleak ikasturtean zehar gehituko dituen jarduerak."],
    deliverables: ["Zehazteke."]
  },
  {
    id: "05-garapen-psikologikoa",
    title: "05. Garapen psikologikoa",
    evaluation: 2,
    status: "laster",
    guidingQuestion: "Nola aldatzen gara bizitzan zehar?",
    summary: "Unitatearen fitxa publikoa sortuta dago, baina materiala gehitzeko dago.",
    objectives: ["Garapen psikologikoaren etapa eta faktore nagusiak identifikatzea."],
    keyIdeas: ["Pertsonaren garapena biologikoa, soziala eta kulturala da."],
    materials: [],
    activities: ["Laster argitaratuko dira."],
    deliverables: ["Zehazteke."]
  },
  {
    id: "06-motibazioa-eta-emozioak",
    title: "06. Motibazioa eta emozioak",
    evaluation: 2,
    status: "prest",
    guidingQuestion: "Zerk mugitzen gaitu, eta nola eragiten dute emozioek gure erabakietan?",
    summary:
      "Motibazioa eta emozioak aztertzen dira, barne-prozesuak, film-analisia eta egoera errealekin lotuz.",
    objectives: [
      "Motibazioaren eta emozioen arteko harremana azaltzea.",
      "Egoera pertsonal eta sozialetan emozioen funtzioa identifikatzea.",
      "Film edo kasu baten analisi psikologikoa egitea."
    ],
    keyIdeas: [
      "Emozioak ez dira oztopo hutsak; informazioa eta orientazioa ematen dute.",
      "Motibazioak portaera bideratzen du, baina testuinguruak eta interpretazioek moldatzen dute.",
      "Analisi psikologikoak kontzeptuak bizipen zehatzekin lotzea eskatzen du."
    ],
    materials: [
      {
        label: "06-1 Motibazioa eta ...",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1EYaa7V-goCSsY-jdtps6IZr6-KBTGZDo21CWMjT_Rx8/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "06-2 ... emozioak",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1JeudO5g10bEQJZ_zCJt0S-clvhuKBKedOky86smQ3w0/edit?usp=drivesdk"
      },
      {
        label: "Whiplash emozioen eta motibazioaren analisia",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1dmf7qldjTLw-dyW1vl6ustsLVJR4zcihu4jf3DDsZYc/edit?usp=drivesdk"
      }
    ],
    activities: [
      "Egoera emozional baten osagaiak identifikatzea.",
      "Whiplash filmaren analisi psikologikoa egitea."
    ],
    deliverables: [
      "Kontzeptu nagusien fitxa.",
      "Film edo eszena baten analisi laburra."
    ]
  },
  {
    id: "07-pentsamendua-eta-sormena",
    title: "07. Pentsamendua eta sormena",
    evaluation: 2,
    status: "laster",
    guidingQuestion: "Nola pentsatzen dugu, eta nola sortzen dira ideia berriak?",
    summary: "Unitatearen material publikoa gehitzeko dago.",
    objectives: ["Pentsamenduaren eta sormenaren oinarrizko prozesuak bereiztea."],
    keyIdeas: ["Sormena ez da inspirazio hutsa: prozesua, testuingurua eta arriskua ere bada."],
    materials: [],
    activities: ["Laster argitaratuko dira."],
    deliverables: ["Zehazteke."]
  },
  {
    id: "08-hizkuntza-eta-komunikazioa",
    title: "08. Hizkuntza eta komunikazioa",
    evaluation: 2,
    status: "laster",
    guidingQuestion: "Hizkuntzak pentsamendua sortzen du ala pentsamenduak hizkuntza?",
    summary: "Unitatearen fitxa publikoa prest dago, materiala gehitzeko zain.",
    objectives: ["Hizkuntza, pentsamendua eta identitatea lotzea."],
    keyIdeas: ["Hizkuntza ez da tresna hutsa; mundua eraikitzeko modu bat da."],
    materials: [],
    activities: ["Pinker, Genie eta hizkuntzaren ikaskuntzari buruzko eztabaidak gehituko dira."],
    deliverables: ["Zehazteke."]
  },
  {
    id: "09-nortasuna-defentsa-mekanismoak",
    title: "09. Nortasuna eta defentsa-mekanismoak",
    evaluation: 3,
    status: "laster",
    guidingQuestion: "Nola eraikitzen da nortasuna, eta nola babesten gara barne-gatazken aurrean?",
    summary: "Materiala gehitzeko dago.",
    objectives: ["Nortasunaren eraikuntza eta defentsa-mekanismoen funtzioa ulertzea."],
    keyIdeas: ["Jokabidearen azpian balioak, beldurrak, esperientziak eta defentsak egon daitezke."],
    materials: [],
    activities: ["Laster argitaratuko dira."],
    deliverables: ["Zehazteke."]
  },
  {
    id: "10-harremanak-psikologia-soziala",
    title: "10. Harremanak eta psikologia soziala",
    evaluation: 3,
    status: "prest",
    guidingQuestion: "Nola eragiten digute besteek gure pentsamenduetan, emozioetan eta erabakietan?",
    summary:
      "Harremanak, talde-presioa, psikologia soziala eta diseinu sozialari lotutako proiektuak lantzen dira.",
    objectives: [
      "Taldeak eta testuinguru sozialak portaeran duten eragina azaltzea.",
      "Harremanetan agertzen diren dinamika psikologikoak identifikatzea.",
      "Gizarte egoera bat diseinu edo proiektu bidez aztertzea."
    ],
    keyIdeas: [
      "Pertsona ez da isolatuta ulertzen: harremanek eta taldeek eragin handia dute.",
      "Talde-presioa eta onarpen beharra portaera sozialaren giltzak izan daitezke.",
      "Psikologia sozialak eguneroko egoerak modu kritikoan irakurtzen laguntzen du."
    ],
    materials: [
      {
        label: "10 Harremanak eta psikologia soziala",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1b3WE8wi9TBkbCgnUSZtpxwAgnApVdjMQP3a_vgAzj7w/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "Proiektua: Bi mundu, diseinu bat",
        type: "Proiektua",
        url: "https://docs.google.com/presentation/d/1M0cPr24mc1qURsU815COwwRzK3rxkn9BApgRW8ybiY4/edit?usp=drivesdk"
      }
    ],
    activities: [
      "Talde-presioaren adibideak aztertzea.",
      "Harreman edo espazio sozial baten diseinu psikologikoa pentsatzea."
    ],
    deliverables: [
      "Proiektuaren proposamen laburra.",
      "Psikologia sozialeko kontzeptuak aplikatzen dituen analisia."
    ]
  },
  {
    id: "11-giza-sexualitatea",
    title: "11. Giza sexualitatea",
    evaluation: 3,
    status: "laster",
    guidingQuestion: "Nola ulertu sexualitatea ikuspegi psikologiko, sozial eta arduratsutik?",
    summary: "Material publikoa gehitzeko dago.",
    objectives: ["Sexualitatea dimentsio biopsikosozial gisa lantzea."],
    keyIdeas: ["Sexualitatea identitatearekin, harremanekin, gorputzarekin eta kulturarekin lotuta dago."],
    materials: [],
    activities: ["Laster argitaratuko dira."],
    deliverables: ["Zehazteke."]
  },
  {
    id: "12-osasun-mentala-nahasteak",
    title: "12. Osasun mentala eta nahasteak",
    evaluation: 3,
    status: "prestatzen",
    guidingQuestion: "Zer da osasun mentala, eta nola hitz egin dezakegu nahasteez modu arduratsuan?",
    summary:
      "Osasun mentalaren inguruko mini-proiektu baterako materiala dago, baina web-fitxa oraindik osatzen ari da.",
    objectives: [
      "Osasun mentala estigma gabe eta zehaztasunez lantzea.",
      "Nahaste psikologikoei buruzko informazio fidagarria eta errespetuzkoa erabiltzea."
    ],
    keyIdeas: [
      "Osasun mentala ez da arazo indibidual hutsa: testuingurua, laguntza eta baliabideak ere badira.",
      "Nahasteei buruz hitz egitean hizkuntza zaindua eta ebidentzian oinarritua behar da."
    ],
    materials: [
      {
        label: "12 osasun_mentala_mini_proiektua_3_saioak",
        type: "Proiektua",
        url: "https://drive.google.com/file/d/1j266iTMoBKS3yV3sw3d-zFjqOM1qJw61/view?usp=drivesdk",
        primary: true
      }
    ],
    activities: ["Mini-proiektu gidatua hiru saiotan."],
    deliverables: ["Taldeko mini-proiektuaren emaitza."]
  },
  {
    id: "13-nor-naiz-ni",
    title: "13. Amaierarako: Nor naiz ni",
    evaluation: 3,
    status: "prest",
    guidingQuestion: "Nola kontatu dezaket nor naizen psikologiaren ideiekin lotuta?",
    summary:
      "Ikasturte amaierako autoezagutza eta identitate jarduera, bi saiotarako materialekin.",
    objectives: [
      "Ikasturteko kontzeptuak norbere identitatearekin lotzea.",
      "Autoezagutza ariketa bat egitea modu zainduan eta errespetuz."
    ],
    keyIdeas: [
      "Identitatea ez da erantzun itxi bat: kontakizuna, harremanak eta esperientziak biltzen ditu.",
      "Psikologiak norbere burua hobeto irakurtzeko hiztegia eskaintzen du."
    ],
    materials: [
      {
        label: "Nor_naiz_ni_1_saioa",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1ELuqQab6_MJCV3CrLdmeoBaJ5dmcs6nG/edit?usp=drivesdk&ouid=105439417032199741808&rtpof=true&sd=true",
        primary: true
      },
      {
        label: "Nor_naiz_ni_2_saioa_lanarekin",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1S0U9i4O4yJ-wg_l2BtW0W4Jf3x6Os4XQ/edit?usp=drivesdk&ouid=105439417032199741808&rtpof=true&sd=true"
      },
      {
        label: "Fitxak_Nor_naiz_ni_2_saioak",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/1b8scmZKlCVDXLFgPLVZFjPABeYkaqlSB/edit?usp=drivesdk&ouid=105439417032199741808&rtpof=true&sd=true"
      }
    ],
    activities: [
      "Autoezagutza galdera gidatuak.",
      "Ikasturteko kontzeptuekin lotutako identitate-maparen lanketa."
    ],
    deliverables: [
      "Nor naiz ni jarduera-fitxa.",
      "Amaierako gogoeta pertsonala."
    ]
  },
  {
    id: "14-katarsia-errege-kopa-2026",
    title: "14. Katarsia: errege kopa 2026",
    evaluation: 3,
    status: "prest",
    guidingQuestion: "Nola bihurtzen dira emozio kolektiboak kontakizun eta katarsi?",
    summary:
      "Gertaera kolektibo baten bidez emozioak, identitatea eta talde-esperientzia lantzeko amaierako saioa.",
    objectives: [
      "Katarsia eta emozio kolektiboak psikologiaren ikuspegitik aztertzea.",
      "Gertaera sozial edo kirol baten esanahi emozionala interpretatzea."
    ],
    keyIdeas: [
      "Emozioak pertsonalak eta kolektiboak izan daitezke aldi berean.",
      "Talde-kontakizunek identitatea eta pertenentzia sentimendua indartu ditzakete."
    ],
    materials: [
      {
        label: "Hiri_bat_lehertzen_denean_psikologia_saioa",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1CEN0sxFvmckAS57ctIUH99LKOymSblpzL1hn1Kker9c/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "Hiri_bat_lehertzen_denean_lan_fitxak",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/19xOf_5GaQ52aDdbJ57tlaNu1fLw6uqJBwNK_jB13nh8/edit?usp=drivesdk"
      }
    ],
    activities: [
      "Euforia, pertenentzia eta katarsiaren inguruko eztabaida gidatua.",
      "Gertaera kolektibo baten irakurketa psikologikoa."
    ],
    deliverables: [
      "Lan-fitxak.",
      "Katarsiaren inguruko ondorio laburra."
    ]
  }
];

export const projects: Project[] = [
  {
    id: "maitasuna-kartografiatzen",
    title: "Maitasuna kartografiatzen",
    evaluation: 2,
    summary: "Harreman afektiboak, maitasunaren mapak eta ikuspegi psikologikoa lantzeko proiektua.",
    materials: [
      {
        label: "Maitasuna mapeatzen",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1mSLbI_euPhyK71YcSLcjNKw-MYB3d16n0_Xc1BIVrL4/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "Maitasuna eta harreman afektiboak",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1L06Nv4Bf6jxZZw6nWh4WMNewUold2avkQTT1Uh6_QVU/edit?usp=drivesdk"
      },
      {
        label: "Te doy mis ojos - Galdetegia",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/1Wba8MBf7XYhefxykKbI9QUK3NL0qiNjUaMDkdT5hN_g/edit?usp=drivesdk"
      }
    ]
  },
  {
    id: "bi-mundu-diseinu-bat",
    title: "Bi mundu, diseinu bat",
    evaluation: 3,
    summary: "Psikologia soziala eta diseinuaren bidez bi testuinguru edo bizipen alderatzeko proiektua.",
    materials: [
      {
        label: "Proiektua: Bi mundu, diseinu bat",
        type: "Proiektua",
        url: "https://docs.google.com/presentation/d/1M0cPr24mc1qURsU815COwwRzK3rxkn9BApgRW8ybiY4/edit?usp=drivesdk",
        primary: true
      }
    ]
  },
  {
    id: "test-proiektiboak",
    title: "Test proiektiboak psikologian",
    evaluation: 3,
    summary: "Test proiektiboen inguruko saioa eta ikasleentzako fitxak.",
    materials: [
      {
        label: "test_proiektiboak_psikologian",
        type: "Aurkezpena",
        url: "https://docs.google.com/presentation/d/1bzyhWxQam6X6GOdLnS_10UcXJ_dfsfDcsQKi3YPi80k/edit?usp=drivesdk",
        primary: true
      },
      {
        label: "basoaren_testa_ikasleentzat",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/1CHfrdRgfaZ_1juftjKDj83tcqly9BLg0LlgFC2E6Rzc/edit?usp=drivesdk"
      },
      {
        label: "etxearen_testa_EDITAGARRIA",
        type: "Dokumentua",
        url: "https://docs.google.com/document/d/1Z1S5cz2X5mPYhYaCUNgRpHGffSjcmS19wf2MeN4h7Gs/edit?usp=drivesdk"
      }
    ]
  }
];

export const evaluations = [
  {
    id: 1,
    title: "1. ebaluazioa",
    description: "Psikologiaren sarrera, oinarri biologikoak, pertzepzioa, arreta, oroimena eta ikaskuntza."
  },
  {
    id: 2,
    title: "2. ebaluazioa",
    description: "Garapena, motibazioa, emozioak, pentsamendua, sormena, hizkuntza eta harreman afektiboak."
  },
  {
    id: 3,
    title: "3. ebaluazioa",
    description: "Nortasuna, psikologia soziala, sexualitatea, osasun mentala eta amaierako proiektuak."
  }
] as const;

export const publicAssessment = [
  "Kontzeptuen ulermena eta definizio egokiak.",
  "Azalpenaren koherentzia, sakontasuna eta adibide zehatzak.",
  "Ikasitakoa bizitzako egoera errealekin lotzeko gaitasuna.",
  "Hausnarketa pertsonal eta kritikoa.",
  "Aurkezpen zaindua, hizkuntza egokia eta ortografia."
];
