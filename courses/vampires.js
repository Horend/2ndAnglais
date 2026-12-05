/* Course data: Everlasting Vampires (Unit 13 · Créer et recréer · Seconde).
   Students do NOT need the textbook. The long reading texts are displayed from vampires-texts.js
   (window.TEXTS): the teacher pastes the texts there. Videos are YouTube links (loaded only after a click). */
(function () {
  function G(en, def, fr, extra) { var o = { en: en, def: def, fr: fr }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }

  var glossary = [
    /* 1 · The legend */
    G("bat", "a small flying animal that is active at night", "chauve-souris"),
    G("bloodsucker", "a creature that drinks blood, like a vampire", "suceur de sang"),
    G("bloodsucking", "drinking blood (adjective)", "qui suce le sang", { ipa: "/ˈblʌd-/" }),
    G("coffin", "a long box in which a dead person is buried", "cercueil"),
    G("crucifix", "a cross with the figure of Jesus on it", "crucifix", { ipa: "/ˈkruːsəfɪks/" }),
    G("fangs", "long, pointed teeth, like a vampire's canines", "crocs", { k: ["fang", "fangs"] }),
    G("slayer", "a person who kills (here: vampires)", "tueur, tueuse"),
    G("stake through the heart", "a pointed piece of wood pushed into the heart: the traditional way to kill a vampire", "pieu dans le cœur", { ipa: "/hɑːt/", k: ["stake through the heart", "stake"] }),
    /* 2 · The Gothic vampire */
    G("aristocratic", "belonging to the highest social class; noble", "aristocratique"),
    G("black", "the darkest colour, linked to night, mystery and death", "noir"),
    G("destroy", "to damage something so much that it no longer exists", "détruire", { k: ["destroy", "destroys", "destroyed"] }),
    G("Gothic", "a dark style of literature and art with mystery, fear and old castles", "gothique"),
    G("mysterious", "strange and not explained", "mystérieux"),
    G("mythological", "connected with myths: ancient stories about gods and imaginary beings", "mythologique"),
    G("sunlight", "light from the sun", "lumière du soleil"),
    G("Victorian", "from the 19th century in Britain, the time of Queen Victoria", "victorien"),
    /* 3 · The modern vampire */
    G("cravings", "very strong desires for something", "envies irrépressibles", { k: ["craving", "cravings"] }),
    G("hoodlum", "a violent young criminal", "voyou"),
    G("outcast", "a person rejected by a group or by society", "exclu, paria", { k: ["outcast", "outcasts"] }),
    G("pale", "with very light skin, with little colour", "pâle"),
    G("rebel", "a person who refuses to obey rules or authority", "rebelle", { ipa: "/ˈrebəl/", k: ["rebel", "rebels"] }),
    G("sensitivity", "the ability to feel and understand emotions; also being easily hurt", "sensibilité"),
    G("strength", "physical or mental power", "force", { ipa: "/streŋkθ/" }),
    G("supernatural", "impossible to explain by science or nature", "surnaturel"),
    /* 4 · Creation */
    G("cast a light on", "to help us understand something better", "éclairer, mettre en lumière", { k: ["cast a light on", "casts a light on", "casting a light on"] }),
    G("compose", "to write or create (a text, music)", "composer"),
    G("construct", "to build", "construire"),
    G("craft", "to make something with skill (verb)", "façonner, élaborer", { k: ["craft", "crafts", "crafted"] }),
    G("create", "to make something new", "créer", { k: ["create", "creates", "created"] }),
    G("rewrite", "to write again in a different way", "réécrire", { k: ["rewrite", "rewrites", "rewrote", "rewritten"] }),
    /* 5 · The story */
    G("characters", "the people in a story", "personnages", { ipa: "/ˈkærəktəz/", k: ["character", "characters"] }),
    G("cliffhanger", "an exciting ending that makes you want to know what happens next", "fin à suspense", { ipa: "/ˈklɪfhæŋə/" }),
    G("imagination", "the ability to create ideas or pictures in your mind", "imagination"),
    G("inventiveness", "the ability to find new, original ideas", "inventivité"),
    G("landscape", "everything you can see in an area of land; the setting", "paysage, décor"),
    G("originality", "the quality of being new and different", "originalité"),
    G("plot", "the series of events in a story", "intrigue"),
    G("values", "beliefs about what is right and important", "valeurs"),
    /* 6 · The readers */
    G("emotions", "strong feelings such as fear, love or anger", "émotions"),
    G("fascination", "a very strong interest in something", "fascination"),
    G("feelings", "what you feel inside: happy, sad, afraid…", "sentiments, ressentis"),
    G("readership", "the people who read a book, a magazine or a text", "lectorat, public de lecteurs"),
    G("seduction", "the act of attracting someone, often with charm", "séduction"),
    /* extra words met in the unit */
    G("legend", "a very old story that many people know, not always true", "légende"),
    G("dragon", "an imaginary animal with wings that breathes fire", "dragon"),
    G("devil", "the evil spirit in many religions", "diable"),
    G("immortal", "never dying; living for ever", "immortel"),
    G("prey", "an animal or person that is hunted", "proie"),
    G("foreigner", "a person from another country (a neutral, factual word)", "étranger (d'un autre pays)"),
    G("stranger", "a person you do not know; the word can suggest mystery", "étranger (inconnu), inconnu"),
    G("outsider", "a person who does not belong to a group (suggests exclusion)", "étranger, marginal (exclu du groupe)"),
    G("have bad blood", "to have feelings of hate between people because of arguments in the past", "avoir de la rancune (entre deux personnes)"),
    G("be out for blood", "to be determined to find someone to attack or blame", "vouloir la peau de quelqu'un"),
    G("new blood", "new members brought into a group to give it new life", "sang neuf"),
    G("too rich for someone's blood", "too expensive for one's budget", "trop cher pour ses moyens", { k: ["too rich for my blood", "too rich for your blood", "too rich for her blood", "too rich for his blood"] }),
    G("blood, sweat and tears", "a lot of effort and suffering", "sang, sueur et larmes", { k: ["blood, sweat and tears", "blood sweat and tears"] }),
    G("used to", "(+ verb) something that was true or happened often in the past but not now", "avoir l'habitude de (dans le passé) ; je faisais", { k: ["used to"] }),
    G("would", "(+ verb) a repeated action in the past that does not happen any more", "avoir l'habitude de (insiste sur la répétition)", { k: ["would"] }),
    /* Book Club: Soulless (footnotes) */
    G("spinster", "an unmarried woman (old-fashioned)", "femme célibataire (vieille fille)"),
    G("dour", "severe, serious and unfriendly", "sévère, austère"),
    G("equanimity", "calm, even in a difficult situation", "calme, sérénité", { ipa: "" }),
    G("chomp", "to bite noisily", "croquer, mordre"),
    G("abhor", "to hate very much", "détester, avoir horreur de"),
    G("shove", "to push roughly", "pousser brutalement"),
    G("buckshot", "little bullets used in a hunting gun", "plomb de chasse"),
    G("starched", "stiff, rigid", "empesé, raide"),
    G("squeal", "to make a high, loud cry", "pousser un cri aigu, glapir"),
    G("howl", "to yell loudly", "hurler"),
    G("hair stake", "a big wooden stick; here, a pointed stick used as a hair pin", "pieu (ici : épingle à cheveux)", { k: ["hair stake", "hair stick"] }),
    G("soulless", "without a soul", "sans âme")
  ];
  glossary.forEach(function (g) { if (!g.ipa) delete g.ipa; if (!g.k) g.k = [g.en.toLowerCase(), g.en.toLowerCase() + "s"]; });

  var MAP = [
    { n: 1, title: "The legend", words: ["bat", "bloodsucker", "bloodsucking", "coffin", "crucifix", "fangs", "slayer", "stake through the heart"] },
    { n: 2, title: "The Gothic vampire", words: ["aristocratic", "black", "destroy", "Gothic", "mysterious", "mythological", "sunlight", "Victorian"] },
    { n: 3, title: "The modern vampire", words: ["cravings", "hoodlum", "outcast", "pale", "rebel", "sensitivity", "strength", "supernatural"] },
    { n: 4, title: "Creation", words: ["cast a light on", "compose", "construct", "craft", "create", "rewrite"] },
    { n: 5, title: "The story", words: ["characters", "cliffhanger", "imagination", "inventiveness", "landscape", "originality", "plot", "values"] },
    { n: 6, title: "The readers", words: ["emotions", "fascination", "feelings", "readership", "seduction"] }
  ];
  var MAPWORDS = [].concat.apply([], MAP.map(function (c) { return c.words; }));
  var SINGLE = MAPWORDS.filter(function (w) { return w.indexOf(" ") < 0; });

  function open(id, q, extra) { var o = { type: "open", id: id, q: q }; for (var k in extra) o[k] = extra[k]; return o; }
  function readOld(ref, note) { return { type: "html", html: "<div class=\"callout read\"><strong>📖 Read first:</strong> " + ref + (note ? "<br><span class=\"counter\">" + note + "</span>" : "") + "</div>" }; }

  function read(key, note) { return { type: "reading", key: key, note: note }; }
  function yt(id, ytId, title, fr) { return { type: "youtube", id: id, ytId: ytId, title: title, fr: fr }; }

  window.COURSE = {
    id: "vampires",
    kicker: "Seconde · Unit 13 · Créer et recréer",
    title: "Everlasting Vampires",
    subtitle: "From <em>Dracula</em> to <em>Twilight</em>, why do vampires still seduce and fascinate?",
    meta: ["Level A2+ → B1+ (two paths)", "Culture: UK and USA", "Final project: a Vampire Shelfie post"],
    ranks: [{ min: 0, name: "Fledgling" }, { min: 20, name: "Night Walker" }, { min: 45, name: "Vampire Hunter" }, { min: 70, name: "Nosferatu" }, { min: 100, name: "Count / Countess" }],
    objectives: [
      { en: "Use the vocabulary of vampire stories: the legend, the Gothic and modern vampire, creation, the story, the readers.", fr: "Utiliser le vocabulaire des récits de vampires." },
      { en: "Understand how vampire stories reflect the fears and values of their time.", fr: "Comprendre comment ces récits reflètent les peurs et les valeurs de leur époque." },
      { en: "Compare vampires in novels, films and TV series, and give your opinion.", fr: "Comparer des vampires dans des romans, films et séries, et donner son avis." },
      { en: "Talk about past habits with <em>used to</em> and <em>would</em>, and place events in time (<em>already, finally, soon…</em>).", fr: "Parler d'habitudes passées et situer dans le temps." },
      { en: "Write an online post (a Vampire Shelfie) and reply to classmates.", fr: "Écrire un post en ligne et répondre à des camarades." }
    ],
    glossary: glossary,

    sections: [
      /* ============================ 1 ============================ */
      {
        id: "start", title: "Start here", short: "Start here", stage: "Discover", time: 10,
        intro: "<p>Welcome to <strong>Unit 13: Everlasting vampires</strong>. Work at your own pace but follow the order. Your answers are saved automatically <strong>in this browser only</strong>. At the end you will download your answers and send the file to your teacher.</p>",
        introFr: "Ton travail est enregistré automatiquement dans ce navigateur uniquement. À la fin, tu télécharges tes réponses pour les envoyer à ton enseignant.",
        items: [
          { type: "objectives" },
          { type: "name", id: "name" },
          { type: "html", html: "<h3>How to use this course</h3><ul class=\"clean\"><li><strong>Check my answers</strong> gives you the score and an explanation. You can always <strong>Try again</strong>.</li><li>Open questions have no automatic marking: write your own answer, your teacher will read it.</li><li>Click 📖 <strong>Glossary</strong> (top of the page) for definitions and French translations. Press 🔊 to hear a word.</li><li>The 🇫🇷 button shows or hides the help in French.</li><li>The red bar at the top shows your progress. Can you reach the rank of <em>Count / Countess</em>?</li></ul>" },
          { type: "html", html: "<h3>Culture note</h3><p><em>Dracula</em> (1897) by Bram Stoker is a Gothic horror novel that shaped modern vampire stories. It follows Count Dracula's move from Transylvania to England and the efforts to stop his evil plans. The novel explores Victorian fears of the unknown and mixes superstition with modern science. It introduced iconic vampire traits such as sleeping in coffins and avoiding garlic.</p>", fr: "<em>Dracula</em> (1897) est un roman d'horreur gothique : le comte quitte la Transylvanie pour l'Angleterre ; on essaie de l'arrêter. Le roman mêle superstition et science moderne." },
          { type: "map", id: "map-romania", title: "Where is Transylvania?", bbox: [19.5, 43.3, 29.8, 48.4], marker: [45.9, 25.0], zoom: 6, button: "🗺️ Load the map of Romania", credit: "Map © OpenStreetMap contributors.", fr: "Dracula quitte la Transylvanie (en Roumanie) pour l'Angleterre.", track: true },
          { type: "html", html: "<h3>Get ready!</h3><p class=\"counter\">Discovery questions: there are no wrong answers, write what you already know.</p>" },
          open("ready-1", "<b>1.</b> What do you already know about vampires? List films, books or TV series you may have seen. What powers or characteristics do vampires have in these stories?", { fr: "Que sais-tu déjà sur les vampires ? Films, livres, séries ; quels pouvoirs ou caractéristiques ?", rows: 4, minDone: 4 }),
          open("ready-2", "<b>2.</b> Think of the most famous images of Dracula (in paintings, posters, films). How is Dracula usually portrayed? What impression do you get from his appearance?", { fr: "Pense aux images célèbres de Dracula : comment est-il représenté ? Quelle impression donne son apparence ?", rows: 4, minDone: 4 }),
          yt("vid-intro", "D5QM1bpGsT4", "Video: Bram Stoker's Dracula, what's the difference?", "La vidéo se charge seulement quand tu cliques (YouTube)."),
          open("ready-3", "<b>3.</b> Watch the video and read the Culture note above. Sum up what you learn about the original novel. Do you notice any differences or changes?", { fr: "Regarde la vidéo et lis la Culture note. Résume ce que tu apprends sur le roman original. Vois-tu des différences ?", rows: 4, minDone: 5 }),
          { type: "html", html: "<div class=\"quote\">“Once again… welcome to my house. Come freely; and leave something of the happiness you bring.”<cite>— Bram Stoker, <em>Dracula</em>, 1897</cite></div>" },
          open("quote", "<b>Quote of the day.</b> What does this quote suggest about Count Dracula's intentions and personality?", { fr: "Que suggère cette citation sur les intentions et la personnalité de Dracula ?", rows: 3, minDone: 4 })
        ]
      },

      /* ============================ 2 ============================ */
      {
        id: "vocab", title: "Vampire vocabulary", short: "Vocabulary", stage: "Discover", time: 25,
        intro: "<p>Explore the mind map <em>Vampiric creations and bloody recreations</em>. Click a word to see its meaning, its French translation and hear it. Then play with the flashcards and train.</p>",
        introFr: "Explore la carte mentale : clique sur un mot pour voir sa définition, sa traduction, et l'écouter.",
        items: [
          { type: "wordmap", id: "vocab-map", title: "The mind map", core: "Vampiric creations and bloody recreations", cats: MAP, need: 20, q: "Click on the words. Explore at least 20 of them." },
          { type: "cards", id: "vocab-cards", title: "Flashcards", q: "Flip every card: say the word, guess its meaning, then check.", words: ["coffin", "fangs", "slayer", "cravings", "outcast", "rebel", "cliffhanger", "plot", "seduction", "readership", "mysterious", "supernatural"] },
          { type: "classify", id: "vocab-classify", title: "Put each word in the right branch", q: "Which branch of the mind map does each word belong to?", fr: "Dans quelle branche de la carte mentale se trouve chaque mot ?",
            cats: MAP.map(function (c) { return c.n + ". " + c.title; }),
            words: [["fangs", 0], ["coffin", 0], ["aristocratic", 1], ["Victorian", 1], ["outcast", 2], ["rebel", 2], ["compose", 3], ["rewrite", 3], ["plot", 4], ["cliffhanger", 4], ["emotions", 5], ["seduction", 5]].map(function (w) { return { t: w[0], c: w[1] }; }),
            explain: "Check the mind map above if you hesitated." },
          { type: "match", id: "vocab-match", title: "Words and meanings", q: "Match each word with its meaning.", fr: "Associe chaque mot à sa définition.",
            pairs: [
              { t: "slayer", d: "a person who kills vampires" },
              { t: "outcast", d: "someone rejected by a group or by society" },
              { t: "cliffhanger", d: "an exciting ending that makes you want to know what happens next" },
              { t: "cravings", d: "very strong desires for something" },
              { t: "readership", d: "the people who read a book or a magazine" },
              { t: "seduction", d: "attracting someone with charm" }
            ] },
          { type: "gap", id: "vocab-gap", title: "Complete the sentences", q: "Use the words in the bank.", fr: "Complète avec les mots de la banque.",
            bank: ["coffin", "fangs", "stake", "sunlight", "slayer", "cliffhanger", "crucifix", "bat"],
            text: "<p>1. A vampire sleeps in a {{coffin}} during the day.</p><p>2. Dracula bites his victims with his sharp {{fangs}}.</p><p>3. In the legend, the only way to kill a vampire is a {{stake}} through the heart.</p><p>4. Vampires cannot stand {{sunlight}}.</p><p>5. A vampire {{slayer}} hunts and kills vampires.</p><p>6. The episode ends with a {{cliffhanger}}: we want to know what happens next!</p>",
            explain: "Words 1–4 come from the branches “The legend” and “The Gothic vampire”." },
          { type: "dictation", id: "vocab-dict", title: "Listen and write", q: "Press 🔊 and write the sentence you hear. Use the 🐢 button for a slower voice.", fr: "Écoute (🔊) et écris la phrase. Le bouton 🐢 ralentit la voix.",
            sentences: ["The vampire sleeps in a coffin.", "Garlic and sunlight are dangerous for vampires.", "The author wrote a plot with a surprising cliffhanger.", "Modern vampires are often rebels and outcasts."] },
          open("vocab-tips", "<b>Let's learn!</b> Using the mind map, think of three tips for someone learning about vampires for the first time (warnings, survival tricks or fun facts). Write them down. In class, swap with a partner and vote for the most useful or surprising piece of advice!", { rows: 4, minDone: 8, fr: "Écris trois conseils pour quelqu'un qui découvre les vampires (avertissements, astuces de survie, anecdotes).", req: { glossary: 2 } })
        ]
      },

      /* ============================ 3 ============================ */
      {
        id: "origins", title: "Where it started, and where it's going", short: "Where it started", stage: "Understand", time: 25,
        intro: "<p>Discover where the vampire comes from, and how vampire books changed with their time.</p>",
        introFr: "D'où vient le vampire et comment les romans de vampires ont évolué avec leur époque.",
        items: [
          yt("vid-ultimate", "7uiyz3139tE", "Video: How did Dracula become the world's most famous vampire? (TED-Ed, Stanley Stepanic)", "La vidéo se charge seulement quand tu cliques (YouTube)."),
          read("sethi"),
          { type: "mcq", id: "or-1", q: "Who is Dracula possibly inspired by?", options: ["Vlad Dracul III, a 15th-century Romanian prince", "Bram Stoker himself", "a Victorian doctor in London", "a saint of the Catholic Church"], answer: 0, explain: "Vlad Dracul III, better known as Vlad the Impaler, prince of Wallachia." },
          { type: "mcq", id: "or-2", q: "What does “Dracul” literally mean?", options: ["the Dragon", "the Devil", "the Impaler", "the Count"], answer: 0, explain: "“Dracul” literally means the Dragon. “Drac” is the word that refers to a devil in modern Romanian and in Wallachian. “The Impaler” is a nickname of Vlad III." },
          { type: "mcq", id: "or-3", q: "Why does the author find the name “Dracula” funny?", options: ["It is practically synonymous with “vampire” but it comes from the word “dragon”, another mythical being.", "It is the name of a famous Romanian city.", "It means “the Catholic Order” in Romanian.", "It was invented by Bram Stoker in 1897."], answer: 0, explain: "Both the vampire and the dragon are mythical beings, but they are different creatures." },
          { type: "gap", id: "or-gap", title: "Summary", q: "Complete the summary with ONE word.", fr: "Complète le résumé avec un mot.",
            text: "<p>Vlad Dracul III is better known as Vlad the {{Impaler}}. His father joined the Order of the {{Dragon}}, a Catholic order. “Dracul” literally means the {{Dragon}}. In modern Romanian, “drac” is used to refer to a {{devil}}.</p>", explain: "Answers come from the text “From dragons to vampires”." },
          { type: "match", id: "or-plot", title: "Dracula's literary legacy · the stories", q: "Match each book with its story.", fr: "Associe chaque livre à son histoire.",
            pairs: [
              { t: "1954 · <i>I Am Legend</i> (Richard Matheson)", d: "In a post-apocalyptic world, the last human lives among zombie-like vampiric creatures." },
              { t: "1975 · <i>'Salem's Lot</i> (Stephen King)", d: "A writer discovers that his hometown is being overtaken by vampires." },
              { t: "1991 · <i>The Vampire Diaries</i> (L.J. Smith)", d: "A young girl becomes involved with two vampire brothers in a small American town." },
              { t: "2005 · <i>Fledgling</i> (Octavia E. Butler)", d: "A genetically modified, amnesiac vampire appears as a young Black girl." },
              { t: "2009 · <i>The Strain</i> (Guillermo del Toro and Chuck Hogan)", d: "A viral outbreak in New York transforms people into parasitic vampire-like creatures." }
            ] },
          { type: "match", id: "or-ctx", title: "Dracula's literary legacy · the context", q: "Match each book with the context it reflects.", fr: "Associe chaque livre au contexte qu'il reflète.",
            pairs: [
              { t: "1954 · <i>I Am Legend</i>", d: "Cold War anxieties and fears of contagion" },
              { t: "1975 · <i>'Salem's Lot</i>", d: "1970s disillusionment with the idyllic American lifestyle" },
              { t: "1991 · <i>The Vampire Diaries</i>", d: "the 1990s surge in young adult literature" },
              { t: "2005 · <i>Fledgling</i>", d: "growing conversations about race and systemic inequality" },
              { t: "2009 · <i>The Strain</i>", d: "post-9/11 anxieties and fears of pandemics" }
            ], explain: "Vampire stories change with the fears and concerns of each period." },
          open("or-q2", "<b>Question 2.</b> Pick out examples showing how cultural and societal changes influenced the way vampires are portrayed in literature.", { fr: "Relève des exemples montrant comment les changements culturels et sociaux ont influencé les vampires dans la littérature.", rows: 4, minDone: 8 }),
          open("or-q3", "<b>Question 3.</b> Why do you think the vampire myth has remained so popular and adaptable over time?", { fr: "Pourquoi le mythe du vampire est-il resté populaire et adaptable ?", rows: 4, minDone: 8 }),
          open("or-bg", "<b>Background check.</b> What are the key characteristics of the vampires in myth and literature? What human emotions do they embody?", { fr: "Quelles sont les caractéristiques clés des vampires dans les mythes et la littérature ? Quelles émotions humaines incarnent-ils ?", rows: 4, minDone: 8 }),
          open("or-learn", "<b>Let's learn!</b> Name one modern fear or trend that a vampire could symbolise today!", { rows: 2, minDone: 3 })
        ]
      },

      /* ============================ 4 ============================ */
      {
        id: "monster", title: "Who's the monster? You're the monster!", short: "Who's the monster?", stage: "Understand", time: 25,
        intro: "<p>A magazine article says that vampires are back… and that they are “just like us”. Choose <strong>Path A</strong> (A2+) or <strong>Path B</strong> (B1+).</p>",
        introFr: "Un article de <em>Time</em> explique que les vampires reviennent… et qu'ils sont « comme nous ». Choisis le parcours A (A2+) ou B (B1+).",
        items: [
          read("berman"),
          { type: "tfng", id: "mo-tf", title: "True, false or not given?", q: "Read the article, then decide. Answer only from the text.", fr: "Réponds uniquement d'après le texte. « Not given » = le texte ne le dit pas.", correct: true,
            statements: [
              { s: "The article says vampire stories are popular again about ten years after the last wave of <em>Twilight</em>-driven vampire media.", a: "T", why: "First paragraph: roughly a decade after the last wave subsided." },
              { s: "The new vampires hang out with roommates and argue with their parents.", a: "T", why: "First paragraph: they hang out with roommates and squabble with parents." },
              { s: "<em>First Kill</em> was a very long series that lasted for many seasons.", a: "F", why: "Third paragraph: it debuted in June and was quickly cancelled." },
              { s: "Juliette's family wants her to kill her first victim.", a: "T", why: "Third paragraph: her immortal family keeps pressuring her to complete this rite of passage." },
              { s: "The article gives the number of episodes of <em>First Kill</em>.", a: "NG", why: "The extract never says how many episodes there are." }
            ] },
          { type: "paths", id: "mo-paths", label: "Choose your path", tabs: [
            { key: "A", label: "Path A · A2+", items: [
              open("mo-1a", "<span class=\"tag\">A</span> <b>1-A.</b> Pick out words showing that vampire stories are a trend going in and out of popularity.", { rows: 3, minDone: 3, fr: "Relève des mots montrant que les histoires de vampires vont et viennent dans la popularité." }),
              open("mo-2a", "<span class=\"tag\">A</span> <b>2-A.</b> Find two ways modern vampires are “just like us”.", { rows: 3, minDone: 5, fr: "Trouve deux façons dont les vampires modernes sont « comme nous »." }),
              open("mo-3a", "<span class=\"tag\">A</span> <b>3-A.</b> What makes Juliette feel different from others? Is it only related to being a vampire?", { rows: 3, minDone: 5, fr: "Qu'est-ce qui fait que Juliette se sent différente ? Est-ce uniquement lié au fait d'être une vampire ?" })
            ] },
            { key: "B", label: "Path B · B1+", items: [
              open("mo-1b", "<span class=\"tag\">B</span> <b>1-B.</b> What universal problems do these vampires face?", { rows: 3, minDone: 5 }),
              open("mo-2b", "<span class=\"tag\">B</span> <b>2-B.</b> How do the new vampires “blur the line” between monsters and humans?", { rows: 3, minDone: 6 }),
              open("mo-3b", "<span class=\"tag\">B</span> <b>3-B.</b> How does <em>First Kill</em> use the vampire myth to explore teenage identity? What are the similarities between teenagers and vampires?", { rows: 4, minDone: 8 })
            ] }
          ] },
          { type: "html", html: "<h3>Let's talk this out!</h3>" },
          open("mo-4", "<b>4.</b> Share your findings and sum up the ways vampire stories mirror real life.", { rows: 3, minDone: 6, fr: "Partage tes trouvailles et résume comment les histoires de vampires reflètent la vraie vie." }),
          open("mo-5", "<b>5.</b> Do you think it's a good thing to rewrite vampire stories, or should we stick to the stories we know? Why?", { rows: 4, minDone: 8, fr: "Est-ce bien de réécrire les histoires de vampires, ou vaut-il mieux garder celles que l'on connaît ? Pourquoi ?" }),
          open("mo-own", "<b>Over to you! Create your own.</b> Imagine 21st-century vampires. What traits would they have? Which modern behaviours would they adopt, and which ones would they reject? (If you can, draw them on paper too.)", { rows: 6, req: { words: [30, 100], targets: { label: "Try to use some words from the mind map:", list: ["pale", "outcast", "rebel", "sensitivity", "strength", "supernatural", "cravings", "hoodlum", "values", "feelings"], need: 3 } }, fr: "Imagine des vampires du XXIᵉ siècle : quels traits, quels comportements modernes adopteraient-ils ou refuseraient-ils ?" })
        ]
      },

      /* ============================ 5 ============================ */
      {
        id: "seductive", title: "Vampires, as fascinating as they are seductive", short: "Fascinating & seductive", stage: "Understand", time: 30,
        intro: "<p>Three famous vampires, three texts. You are <strong>in charge of one text</strong>, then you compare with the others (jigsaw reading).</p>",
        introFr: "Trois vampires célèbres, trois textes. Tu es responsable d'un texte, puis vous comparez (lecture en puzzle).",
        items: [
          { type: "html", html: "<h3>The three texts</h3><dl class=\"kv\"><dt>Group 1</dt><dd><em>Interview with the Vampire</em>, Anne Rice, 1976 . A vampire, Louis, tells his life story to a young journalist.</dd><dt>Group 2</dt><dd><em>Twilight</em>, Stephenie Meyer, 2005 . A human narrator sees a vampire in the sunlight.</dd><dt>Group 3</dt><dd><em>Woman, Eating</em>, Claire Kohda, 2022 . Lydia is a half-Japanese, half-English vampire grappling with her identity.</dd></dl>" },
          { type: "reading", key: "rice", collapsed: true },
          { type: "reading", key: "meyer", collapsed: true },
          { type: "reading", key: "kohda", collapsed: true },
          { type: "match", id: "g1-words", title: "Group 1 · Words from the extract", q: "Match the words with their meaning.", fr: "Associe chaque mot à son sens.",
            pairs: [
              { t: "grasp", d: "to take or hold something firmly" },
              { t: "collar", d: "the part of a shirt around the neck" },
              { t: "gasp", d: "a sudden breath of surprise" },
              { t: "smooth", d: "having an even surface, not rough" },
              { t: "shudder", d: "to shake a little from fear or cold" },
              { t: "glimpse", d: "to see something briefly or partially" }
            ] },
          { type: "match", id: "g1-adv", title: "Group 1 · Adverbs", q: "Match each adverb with its opposite.", fr: "Associe chaque adverbe à son contraire.",
            pairs: [
              { t: "slowly", d: "quickly" },
              { t: "seemingly", d: "really" },
              { t: "distractedly", d: "intently" },
              { t: "utterly", d: "somewhat" },
              { t: "loudly", d: "softly" },
              { t: "cheerfully", d: "wistfully" }
            ] },
          { type: "vote", id: "se-group", title: "My text", q: "Which text are you in charge of?", options: ["Group 1 · Interview with the Vampire", "Group 2 · Twilight", "Group 3 · Woman, Eating"] },
          { type: "html", html: "<h3>Questions on your text</h3><p class=\"counter\">Answer about the text you are in charge of.</p>" },
          open("se-1", "<b>1.</b> How is the vampire's appearance and behaviour described in your document? How does he or she react to light?", { rows: 4, minDone: 8, fr: "Comment l'apparence et le comportement du vampire sont-ils décrits ? Comment réagit-il à la lumière ?" }),
          open("se-2", "<b>2.</b> How does the human character react to the vampire, and what does this reveal about their feelings or perspectives?", { rows: 4, minDone: 8, fr: "Comment le personnage humain réagit-il et que révèle cela de ses sentiments ?" }),
          open("se-3", "<b>3.</b> What challenges do vampires face in fitting into the human world? How do they handle them?", { rows: 4, minDone: 8, fr: "Quelles difficultés les vampires rencontrent-ils pour s'intégrer au monde humain ? Comment les gèrent-ils ?" }),
          { type: "table", id: "se-table", title: "Compare the three vampires", q: "After your group's presentation, take notes: how are the vampires similar or different in each text?", fr: "Prends des notes pendant les présentations : ressemblances et différences.", rows: [
            { l: "Group 1 · <em>Interview with the Vampire</em>" }, { l: "Group 2 · <em>Twilight</em>" }, { l: "Group 3 · <em>Woman, Eating</em>" }
          ] },
          { type: "html", html: "<h3>Let's talk this out!</h3>" },
          open("se-5", "<b>5.</b> What do these stories tell us about changing attitudes towards “outsiders” or “monsters” in society?", { rows: 4, minDone: 8, fr: "Que disent ces histoires de l'évolution des attitudes envers les « étrangers » ou les « monstres » ?" }),
          { type: "vote", id: "se-6", title: "Which vampire feels the most human to you?", q: "Choose one and explain why.", options: ["Louis (Interview with the Vampire)", "The vampire in Twilight", "Lydia (Woman, Eating)"], reason: "Because…" },
          { type: "vote", id: "se-exit", title: "Exit ticket", q: "Which extract did you prefer today? Give the reason (use it for the class vote for your favourite vampire).", options: ["Interview with the Vampire", "Twilight", "Woman, Eating"], reason: "My reason:" },
          { type: "html", id: "se-fte", html: "<h3>From French to English: la traduction de « étranger »</h3><p class=\"frhelp\">Le terme <em>foreigner</em> est le plus factuel : il désigne une personne venant d'un autre territoire. Le mot <em>stranger</em> suggère l'idée de mystère et de différence. <em>Outsider</em> implique l'exclusion.</p><p class=\"counter\">Rule: <b>foreigner</b> = from another country · <b>stranger</b> = unknown, mysterious · <b>outsider</b> = excluded from a group.</p>" },
          { type: "mcq", id: "fte-1", q: "Count Dracula is a ___ who arrives in England from Transylvania.", fr: "Dracula est un étranger qui arrive en Angleterre depuis la Transylvanie.", options: ["foreigner", "stranger", "outsider"], answer: 0, explain: "He comes from another territory: the factual word is <em>foreigner</em>." },
          { type: "mcq", id: "fte-2", q: "A ___ knocked at the castle door at midnight. Nobody knew who he was.", fr: "Un étranger (inconnu) a frappé à la porte du château à minuit. Personne ne savait qui il était.", options: ["foreigner", "stranger", "outsider"], answer: 1, explain: "Nobody knows him: mystery, so <em>stranger</em>." },
          { type: "mcq", id: "fte-3", q: "At school, the new vampire girl is an ___: nobody invites her to join their group.", fr: "À l'école, la nouvelle vampire est une étrangère (exclue) : personne ne l'invite dans son groupe.", options: ["foreigner", "stranger", "outsider"], answer: 2, explain: "She is excluded from the group: <em>outsider</em>." },
          { type: "mcq", id: "fte-4", q: "The journalist does not know the man in front of him. He is a complete ___.", fr: "Le journaliste ne connaît pas l'homme en face de lui : c'est un parfait inconnu.", options: ["foreigner", "stranger", "outsider"], answer: 1, explain: "He is unknown to the journalist: <em>stranger</em>." },
          open("se-interview", "<b>Over to you! Interview the vampire yourself.</b> In pairs, one is a journalist for a publication of your choice, the other is Lestat, Louis, Lydia or Edward. Write five questions for the vampire and imagine the answers.", { rows: 8, req: { words: [40, 150] }, fr: "Par deux : un·e journaliste et un vampire (Lestat, Louis, Lydia ou Edward). Écris cinq questions et imagine les réponses." })
        ]
      },

      /* ============================ 6 ============================ */
      {
        id: "art", title: "Art Exploration: vampire series", short: "Vampire series", stage: "Understand", time: 20,
        intro: "<p>Five TV series, five vampire worlds. You are in charge of <strong>one TV series</strong>.</p>",
        introFr: "Cinq séries télé. Tu t'occupes d'une série.",
        items: [
          { type: "match", id: "ar-match", title: "The five series", q: "Match each series with its creator and years .", fr: "Associe chaque série à son créateur et ses dates.",
            pairs: [
              { t: "<i>Buffy the Vampire Slayer</i>", d: "Joss Whedon, 1997–2003" },
              { t: "<i>A Discovery of Witches</i>", d: "Deborah Harkness, 2018–2022" },
              { t: "<i>Legacies</i>", d: "Julie Plec, 2018–2022" },
              { t: "<i>First Kill</i>", d: "Jet Wilkinson, 2022" },
              { t: "<i>What We Do in the Shadows</i>", d: "Jemaine Clement, 2019–2024" }
            ] },
          { type: "vote", id: "ar-pick", title: "My series", q: "Which TV series are you in charge of?", options: ["Buffy the Vampire Slayer", "A Discovery of Witches", "Legacies", "First Kill", "What We Do in the Shadows"] },
          { type: "html", html: "<h3>Find the trailer</h3><p class=\"counter\">These links open a search on YouTube in a new tab (YouTube has its own privacy rules).</p><ul class=\"clean\"><li><a href=\"https://www.youtube.com/results?search_query=Buffy+the+Vampire+Slayer+trailer\" target=\"_blank\" rel=\"noopener noreferrer\">Buffy the Vampire Slayer trailer</a></li><li><a href=\"https://www.youtube.com/results?search_query=A+Discovery+of+Witches+trailer\" target=\"_blank\" rel=\"noopener noreferrer\">A Discovery of Witches trailer</a></li><li><a href=\"https://www.youtube.com/results?search_query=Legacies+trailer\" target=\"_blank\" rel=\"noopener noreferrer\">Legacies trailer</a></li><li><a href=\"https://www.youtube.com/results?search_query=First+Kill+Netflix+trailer\" target=\"_blank\" rel=\"noopener noreferrer\">First Kill trailer</a></li><li><a href=\"https://www.youtube.com/results?search_query=What+We+Do+in+the+Shadows+trailer\" target=\"_blank\" rel=\"noopener noreferrer\">What We Do in the Shadows trailer</a></li></ul>" },
          { type: "table", id: "ar-notes", title: "1 · First impressions", q: "Look at the poster, watch the trailer and note down your first impressions.", fr: "Observe l'affiche, regarde la bande-annonce et note tes premières impressions.", rows: [
            { l: "Atmosphere" }, { l: "Setting" }, { l: "Music" }, { l: "Characters" }
          ] },
          open("ar-2", "<b>2.</b> Research the TV series online to find more about the plot, the characters and the actors. Sum up what you find.", { rows: 6, minDone: 15, fr: "Recherche la série en ligne : intrigue, personnages, acteurs. Résume." }),
          open("ar-3", "<b>3.</b> Does this show keep the myth of the fascinating, dangerous yet seductive vampire alive? In what ways does it reinvent the myth?", { rows: 4, minDone: 10, fr: "Cette série garde-t-elle vivant le mythe du vampire fascinant, dangereux et séduisant ? Comment le réinvente-t-elle ?" }),
          { type: "html", html: "<h3>Let's talk this out!</h3>" },
          open("ar-4", "<b>4.</b> Present your film or TV series to your group and decide together which one you would most like to watch. Note your decision and why.", { rows: 3, minDone: 6 }),
          open("ar-5", "<b>5.</b> In your opinion, which series is closest to your idea of what a vampire is like? Which is the most different and original? Why?", { rows: 4, minDone: 10 })
        ]
      },

      /* ============================ 7 ============================ */
      {
        id: "spotlight", title: "Spotlight: one film, mixed reviews", short: "Spotlight: Nosferatu", stage: "Understand", time: 25,
        intro: "<p><em>Nosferatu</em> (2024, Robert Eggers): a reviewer shares his opinion. Choose <strong>Path A</strong> (A2+, the text) or <strong>Path B</strong> (B1+, the video).</p>",
        introFr: "<em>Nosferatu</em> (2024) vu par un critique. Parcours A : le texte ; parcours B : la vidéo.",
        items: [
          read("hurtado"),
          { type: "tfng", id: "sp-tf", title: "True, false or not given?", q: "Answer only from the text.", fr: "Réponds uniquement d'après le texte.", correct: true,
            statements: [
              { s: "The 1922 film by F. W. Murnau was created because the Stoker estate would not grant permission to officially adapt the story.", a: "T", why: "First paragraph of the review." },
              { s: "Eggers's film follows Murnau's story and characters.", a: "T", why: "First paragraph: it follows Murnau's story and characters." },
              { s: "The reviewer says the themes and plot are very different from all other <em>Dracula</em> adaptations.", a: "F", why: "First paragraph: the themes and general plot remain largely the same." },
              { s: "The reviewer finds the film emotionally powerful.", a: "F", why: "Second paragraph: the film does little to elicit an emotional or visceral response from him." },
              { s: "The reviewer thinks the film is framed impeccably.", a: "T", why: "Second paragraph: it “may be framed impeccably”, but he is not moved." },
              { s: "<em>Nosferatu</em> was the first vampire film ever made.", a: "NG", why: "The review does not say that." }
            ] },
          { type: "paths", id: "sp-paths", label: "Choose your path", tabs: [
            { key: "A", label: "Path A · A2+ (text)", items: [
              open("sp-1a", "<span class=\"tag\">A</span> <b>1-A.</b> Focus on the text. Pick out information on the original version of <em>Nosferatu</em>. How does it connect to <em>Dracula</em>?", { rows: 4, minDone: 8 }),
              open("sp-2a", "<span class=\"tag\">A</span> <b>2-A.</b> What are the reviewer's main complaints about the film? Find words that show his disappointment.", { rows: 4, minDone: 8 }),
              open("sp-3a", "<span class=\"tag\">A</span> <b>3-A.</b> The reviewer asks, “why do it again?” What do you think?", { rows: 3, minDone: 6 })
            ] },
            { key: "B", label: "Path B · B1+ (video)", items: [
              yt("sp-vid", "n4y8U19WdV0", "Video review: We NEED to Talk About NOSFERATU"),
              open("sp-1b", "<span class=\"tag\">B</span> <b>1-B.</b> Focus on the video. Note down the summary of the new <em>Nosferatu</em> film.", { rows: 4, minDone: 10 }),
              open("sp-2b", "<span class=\"tag\">B</span> <b>2-B.</b> List elements the reviewer praises about the film. Pick out expressions she uses to show her love for the film.", { rows: 4, minDone: 8 }),
              open("sp-3b", "<span class=\"tag\">B</span> <b>3-B.</b> The reviewer says the film feels like “stepping into a dream or a nightmare”. What do you think this means?", { rows: 3, minDone: 6 })
            ] }
          ] },
          { type: "html", html: "<h3>Let's talk this out!</h3>" },
          open("sp-4", "<b>4.</b> Sum up what you learnt about the origins of <em>Nosferatu</em> and the style of this adaptation.", { rows: 4, minDone: 8 }),
          { type: "table", id: "sp-5", title: "5 · Compare the reviewers' opinions", q: "List what they agree and disagree on.", fr: "Liste ce sur quoi ils sont d'accord et en désaccord.", rows: [{ l: "They agree on…" }, { l: "They disagree on…" }] },
          open("sp-6", "<b>6.</b> Based on what you have learnt, would you like to watch this film? What elements have convinced you? If you have already seen it, what do you think?", { rows: 4, minDone: 8 }),
          open("sp-review", "<b>Over to you! Review a vampire story.</b> Choose a film or TV series that features these iconic creatures and write a short review (you can also record it). Share your thoughts on how the vampires are portrayed: are they the classic bloodsuckers, or is there a twist? Finally, say whether it is a must-watch or a pass, and why!", { rows: 7, req: { words: [50, 120], targets: { label: "Useful words for a review:", list: ["classic", "twist", "must-watch", "a pass", "atmosphere", "characters", "plot", "originality"], need: 3 } }, fr: "Choisis un film ou une série de vampires et écris une courte critique : vampires classiques ou avec une touche originale ? À voir absolument ou à éviter ?" })
        ]
      },

      /* ============================ 8 ============================ */
      {
        id: "bookclub", title: "Book Club: Soulless", short: "Book Club", stage: "Understand", time: 25,
        intro: "<p>An extract from <em>Soulless</em> by Gail Carriger. A comic Victorian-style scene with a very polite vampire and a very determined lady.</p>",
        introFr: "Un extrait de <em>Soulless</em> (Gail Carriger), une scène comique dans une Angleterre victorienne alternative.",
        items: [
          { type: "html", html: "<h3>The book</h3><p><em>Soulless</em> by Gail Carriger blends fantasy and comedy in an alternate Victorian-era setting. In this world, vampires, werewolves and other supernatural beings are not only real but integrated into British high society. The novel follows Alexia Tarabotti, a strong-willed heroine who is soulless, giving her the unique ability to neutralise supernatural powers with a touch.</p><h3>The author and her work</h3><p>Gail Carriger is an American author known for her witty and imaginative steampunk series, <em>The Parasol Protectorate</em>, which begins with <em>Soulless</em>. Her works are characterised by sharp humour, strong female protagonists and richly-built alternate stories, with elements of romance, mystery and social satire.</p>" },
          { type: "mcq", id: "bc-1", q: "What kind of book is <em>Soulless</em>?", options: ["A mix of fantasy and comedy", "A real historical biography", "A science textbook", "A horror story without any humour"], answer: 0, explain: "It blends fantasy and comedy." },
          { type: "mcq", id: "bc-2", q: "Where and when is the story set?", options: ["In an alternate Victorian-era Britain", "In a post-apocalyptic New York", "In a small American town in the 1990s", "In Romania in the 15th century"], answer: 0, explain: "In this alternate world, supernatural beings are part of British high society." },
          { type: "mcq", id: "bc-3", q: "What is Alexia Tarabotti's special ability?", options: ["She can neutralise supernatural powers with a touch.", "She can fly like a bat.", "She can read minds.", "She can turn into a werewolf."], answer: 0, explain: "She is soulless: a touch cancels supernatural powers." },
          read("carriger"),
          { type: "match", id: "bc-vocab", title: "Help with the words", q: "Match the words from the extract (marked with a number in the text) with their meaning.", fr: "Associe les mots de l'extrait à leur sens.",
            pairs: [
              { t: "spinsters", d: "unmarried women" },
              { t: "dour", d: "severe" },
              { t: "equanimity", d: "calm" },
              { t: "chomp", d: "bite" },
              { t: "abhorred", d: "hated" },
              { t: "shoved", d: "pushed" },
              { t: "buckshot", d: "little bullets" },
              { t: "starched", d: "stiff, rigid" }
            ] },
          { type: "table", id: "bc-q", title: "Questions a to j", q: "Answer in full sentences when you can.", fr: "Réponds par des phrases complètes quand tu peux.", rows: [
            { l: "<b>a)</b> Pick out how both characters felt about the way their evening was going." },
            { l: "<b>b)</b> What is particular about Miss Tarabotti?" },
            { l: "<b>c)</b> What effect does it have on the vampire when he touches her?" },
            { l: "<b>d)</b> What does the vampire try to do next? How does Alexia Tarabotti react?" },
            { l: "<b>e)</b> What does she finally do to defend herself?" },
            { l: "<b>f)</b> How did Miss Tarabotti react to the squashing of the dessert (the treacle tart)?" },
            { l: "<b>g)</b> What is particular about her parasol?" },
            { l: "<b>h)</b> What did she do with it?" },
            { l: "<b>i)</b> What is Miss Tarabotti trying to do in the second half of the extract?" },
            { l: "<b>j)</b> Why have the vampire's fangs disappeared here, and why do they grow back just afterwards?" }
          ] },
          open("bc-next", "<b>Over to you! What happens next?</b> Gail Carriger has been bitten by a vampire and depends on you to write the next part of her new bestselling series while she tries to recover! As this is only the beginning of the story, you can take it where you want. Choose between writing or drawing (or pair up and do one each) and continue the story. If you draw, describe your drawing in a few sentences here.", { rows: 7, req: { words: [40, 150] }, fr: "Écris (ou dessine) la suite de l'histoire. Si tu dessines, décris ton dessin en quelques phrases." })
        ]
      },

      /* ============================ 9 ============================ */
      {
        id: "language", title: "Language in Progress", short: "Language in Progress", stage: "Practise", time: 35,
        intro: "<p>Train <em>used to</em> and <em>would</em> for past habits, time adverbs, idioms and vocabulary. Check your answers as you go.</p>",
        introFr: "Entraîne-toi sur <em>used to</em> / <em>would</em>, les adverbes de temps, les idioms et le vocabulaire.",
        items: [
          { type: "html", html: "<h3>Past habits: <em>used to</em> and <em>would</em></h3><p>Both talk about things we did regularly in the past but do not do any more.</p><ul class=\"clean\"><li><strong>used to + verb</strong>: past habits <em>and</em> past states. <span class=\"counter\">I used to read vampire books. / Dracula used to live in Transylvania.</span></li><li><strong>would + verb</strong>: only repeated <em>actions</em> (it insists on the routine). <span class=\"counter\">I would watch vampire films every Thursday.</span></li><li>Do not mix up with <strong>be used to + -ing</strong> (= to be accustomed to something now): <span class=\"counter\">I'm used to sleeping late.</span></li></ul><p class=\"frhelp\"><strong>Fonctionnement :</strong> <em>used to</em> et <em>would</em> parlent de choses que l'on avait l'habitude de faire mais que l'on ne fait plus. <em>Used to</em> se traduit souvent par l'imparfait. <em>Would</em> insiste sur la répétition. Pour un état (être, aimer, habiter, avoir), on utilise seulement <em>used to</em>.</p>" },
          { type: "gap", id: "la-1", title: "1 · would or used to?", q: "Complete with <b>would</b> or <b>used to</b>. When both are possible, write either one.", fr: "Complète avec would ou used to. Quand les deux sont possibles, une seule réponse suffit.",
            text: "<p>a) When I was in my vampire phase, I {{would|used to}} watch vampire movies every weekend.</p><p>b) Before he moved to England, Count Dracula {{used to}} live in Transylvania.</p><p>c) Every night, the old vampire {{would|used to}} fly out of the castle as a bat.</p><p>d) I {{used to}} love vampire stories, but now they bore me.</p>",
            explain: "b) and d) describe states (live, love): only <em>used to</em>. a) and c) are repeated actions: both are possible." },
          { type: "gap", id: "la-2", title: "2 · Put it in the past", q: "Rewrite the end of each sentence in the past with <b>used to</b> or <b>would</b>.", fr: "Mets la fin de chaque phrase au passé.",
            text: "<p>a) Present: Every winter, we visit a haunted castle. → Past: Every winter, we {{would|used to}} visit a haunted castle.</p><p>b) Present: She thinks vampires are scary. → Past: She {{used to}} think vampires were scary.</p><p>c) Present: He reads vampire novels every night. → Past: He {{would|used to}} read vampire novels every night.</p><p>d) Present: They have a coffin in the cellar. → Past: They {{used to}} have a coffin in the cellar.</p>",
            explain: "State verbs (think, have): only <em>used to</em>." },
          { type: "gap", id: "la-3", title: "3 · Time adverbs", q: "Complete with the adverb that fits.", fr: "Complète avec l'adverbe qui convient.",
            bank: ["afterwards", "already", "soon", "weekly", "today", "finally"],
            text: "<p>a) We watched the film, and {{afterwards}} we talked about the ending.</p><p>b) Have you {{already}} read <em>Dracula</em>?</p><p>c) The sun will rise {{soon}}. The vampire must go back to his coffin!</p><p>d) The vampire club meets every week: it is a {{weekly}} meeting.</p><p>e) Vampires were once only monsters. {{Today}}, they are often rebels and outcasts.</p><p>f) After three hours of waiting, the film {{finally}} started.</p>",
            explain: "Time adverbs usually go at the end of the sentence. <em>Already, finally, soon</em> can also go before the main verb: I have <u>already</u> read Dracula." },
          { type: "match", id: "la-4a", title: "4 · Idioms of the week (meaning)", q: "Match each idiom with its meaning.", fr: "Associe chaque expression à son sens.",
            pairs: [
              { t: "have bad blood", d: "to have feelings of hate between people because of arguments in the past" },
              { t: "be out for blood", d: "to be determined to find someone to attack or blame" },
              { t: "new blood", d: "new members brought into a group to revive it" },
              { t: "too rich for someone's blood", d: "too expensive for one's budget" },
              { t: "blood, sweat and tears", d: "a lot of effort and suffering" }
            ] },
          { type: "gap", id: "la-4b", title: "4 · Idioms of the week (use them)", q: "Complete each sentence with the right idiom.", fr: "Complète avec la bonne expression.",
            bank: ["have bad blood", "out for blood", "new blood", "too rich for my blood", "blood, sweat and tears"],
            text: "<p>a) After the argument, the two families still {{have bad blood}} between them.</p><p>b) The detective is {{out for blood}}: she wants to catch the thief at any price.</p><p>c) The team needs some {{new blood}} to bring fresh ideas.</p><p>d) This designer bag is {{too rich for my blood}}: I cannot afford it.</p><p>e) Learning a language takes {{blood, sweat and tears|blood sweat and tears}}.</p>" },
          { type: "gap", id: "la-5", title: "5 · Find the word", q: "Find the word on the mind map (Vocabulary section) that matches each definition.", fr: "Retrouve le mot de la carte mentale.",
            text: "<p>a) The place where vampires sleep: {{coffin}}</p><p>b) The name for the vampire's canines (pointy teeth): {{fangs}}</p><p>c) The only way to kill a vampire: a {{stake}} through the heart</p><p>d) The natural element that vampires cannot stand: {{sunlight}}</p>" },
          { type: "dictation", id: "la-dict", title: "6 · Listen and write (would)", q: "Press 🔊 and write what you hear. Notice how <em>would</em> sounds when it is stressed: /wʊd/.", fr: "Écoute et écris. Observe la prononciation de <em>would</em> accentué.",
            sentences: ["She wouldn't wake up before sunset.", "Would you like to meet a vampire? Yes, I would.", "I wouldn't open that coffin if I were you.", "They would sleep in the castle every day."] },
          open("la-6", "<b>7 · Write a paragraph.</b> Choose one topic and write a paragraph with at least six words from the mind map in the Vocabulary section.", { topics: ["Should we continue to write stories about vampires, or move on to something else?", "What attracts readers to stories about vampires?", "What should a 21st-century, post-Covid vampire look and behave like?", "How have your feelings about vampire stories evolved since starting this chapter?"], rows: 7, req: { words: [60, 150], targets: { label: "Mind-map words you can use:", list: SINGLE, need: 6 } }, fr: "Choisis un sujet et rédige un paragraphe avec au moins six mots de la carte mentale p. 191." }),
          open("la-chron", "<b>The Vampire Chronicles.</b> In groups, you are writing the memoirs of a vampire who has lived for centuries. Write one page of the memoirs: the vampire's past life, habits and events. Focus on how your vampire's habits have changed over time and contrast their ancient ways with modern life, using time adverbs like “recently” or “already”. Choose an era and a setting (e.g. medieval times) and discuss how the vampire used to live. You can also think about human-vampire interactions: friendships, rivalries or misunderstandings.", { rows: 9, req: { words: [60, 160], targets: { label: "Try to use:", list: ["used to", "would", "recently", "already", "then", "today", "afterwards", "finally", "soon", "now"], need: 5 } }, fr: "Écris une page des mémoires d'un vampire vieux de plusieurs siècles. Utilise <em>used to</em>, <em>would</em> et des adverbes de temps." })
        ]
      },

      /* ============================ 10 ============================ */
      {
        id: "final", title: "Final project: the Vampire Shelfie", short: "Final project", stage: "Create", time: 35,
        intro: "<div class=\"callout\"><strong>The scenario.</strong> As a book influencer, you've noticed that in today's digital world, many people watch vampire stories on screen but rarely read the books that inspired them. You want to change that! To encourage your followers to rediscover vampires through literature, you will use a <strong>Vampire Shelfie</strong> (like a selfie, for your bookshelf) to spark discussion.</div>",
        introFr: "Tu es influenceur·euse littéraire. Tu publies un « Vampire Shelfie » (un selfie de ta bibliothèque) pour donner envie à tes abonnés de lire des livres de vampires.",
        items: [
          { type: "paths", id: "fp-paths", label: "Choose your project", tabs: [
            { key: "main", label: "Main project · Discuss it online!", note: "Post your Vampire Shelfie on your class discussion platform (Padlet, Framapad…) and start the conversation. Which one is your favourite vampire? Are you scared of them or just a little bit in love with them?", items: [
              { type: "checklist", id: "fp-steps", title: "Let's do it!", steps: [
                "<b>Choose your vampire:</b> go over your notes from this unit and select a vampire for your shelfie. Think about their personality, backstory and what makes them stand out.",
                "<b>Create your Vampire Shelfie:</b> take a picture of your vampire books, draw a shelfie.",
                "<b>Craft your post:</b> write a short, engaging message for your followers. Share your thoughts on your chosen vampire and ask questions to spark discussion.",
                "<b>Engage with others:</b> read your classmates' posts, respond to at least two, and keep the discussion going!"
              ] },
              open("fp-notes", "<b>Step 1 · My notes.</b> Which vampire do you choose? What is their personality and backstory? What makes them stand out?", { rows: 4, minDone: 10, fr: "Quel vampire choisis-tu ? Personnalité, histoire, ce qui le distingue." }),
              { type: "html", html: "<h3>How to write an online comment</h3><dl class=\"kv\"><dt>Hook</dt><dd>Start by reacting directly to the post.</dd><dt>Development</dt><dd>Add information, share your opinion or tell an anecdote linked to the topic.</dd><dt>Interaction</dt><dd>End with a question or an invitation to reply.</dd></dl><p>Style: adapt your tone to the platform while staying natural: you can be more relaxed than in a classic written text, but respect the conventions of the language. <b>Check your spelling and grammar</b> and make sure your comment is clear and easy to understand. Remember to come back to earlier conversations: reread the previous exchanges, relaunch the discussion or go deeper into a topic.</p>", fr: "<b>Préparation :</b> lis bien le post et repère les mots-clés. <b>Structure :</b> accroche, développement, interaction (question ou invitation à répondre). <b>Style :</b> ton adapté à la plateforme, orthographe vérifiée. <b>Interaction :</b> reviens sur les échanges précédents." },
              open("fp-post", "<b>Step 3 · My Vampire Shelfie post.</b> Write a short, engaging message for your followers. Share your thoughts on your chosen vampire and ask a question to spark discussion. Are you scared of them, or just a little bit in love?", { rows: 7, req: { words: [40, 100], glossary: 3, targets: { label: "Words from the unit you can use:", list: ["fangs", "pale", "supernatural", "mysterious", "outcast", "rebel", "strength", "seduction", "fascination", "feelings", "emotions", "plot", "characters", "values"], need: 3 } }, fr: "Écris un message court et engageant pour tes abonnés : ton avis sur ton vampire et une question pour lancer la discussion." }),
              open("fp-r1", "<b>Step 4 · Reply 1.</b> Copy the classmate's post you reply to, then write your reply (react, add your opinion, ask a question). Do you agree or disagree? Maybe you discovered a new vampire to read about!", { rows: 5, minDone: 12 }),
              open("fp-r2", "<b>Step 4 · Reply 2.</b> Copy another classmate's post, then write your reply.", { rows: 5, minDone: 12 })
            ] },
            { key: "alt", label: "Alternative project · Record a voice-over", note: "Bring your Vampire Shelfie to life with a voice-over! Introduce your favourite vampire, describe how you imagine them, and share whether you find them terrifying or a bit charming. Speak directly to your audience as if you were creating a reel for social media.", items: [
              { type: "checklist", id: "fp-alt-steps", title: "Let's do it!", steps: [
                "<b>Choose your vampire:</b> select a vampire for your shelfie. Think about their personality, backstory and what makes them stand out.",
                "<b>Plan your voice-over:</b> write a short script or bullet points: an introduction to your vampire, your personal reaction (scary? mysterious? fascinating?) and a question or invitation for your audience to respond.",
                "<b>Practise your delivery:</b> read your script out loud. Experiment with your tone, pace and expression to make your voice-over engaging and dynamic.",
                "<b>Set up your recording space:</b> find a quiet spot with minimal background noise and check your recording device (phone, computer, microphone) to make sure the audio is clear.",
                "<b>Record!</b> Then send the recording to your teacher the way you were asked."
              ] },
              open("fp-script", "<b>My voice-over script (or bullet points).</b>", { rows: 8, req: { words: [40, 120], glossary: 3 }, fr: "Écris ton script ou tes points clés : présentation du vampire, ta réaction, une question pour le public." })
            ] }
          ] },
          { type: "rubric", id: "fp-rubric", title: "Self-assessment", q: "Before you send your work, choose the level that best describes it for each criterion.", fr: "Auto-évaluation : choisis, pour chaque critère, le niveau qui décrit le mieux ton travail.", levels: ["A2", "A2+", "B1", "B1+"], criteria: [
            { l: "Task achievement", levels: ["Very poor content, off topic or copied, no interaction", "Short text, simple descriptive elements, little interaction", "Clear presentation, with reasons, good interaction", "Clear, argued presentation with relevant examples; I react and relaunch the discussion"] },
            { l: "Coherence and organisation", levels: ["Little or no organisation of ideas", "Some effort to organise; simple text, few or no linking words", "Fairly developed and structured comment; good use of linking words", "Coherent and logical comment; linking words well used; appropriate tone"] },
            { l: "Language", levels: ["Very simple language, many calques from French", "Simple but correct sentences; I reuse a few words and structures from the unit", "Correct syntax; I reuse vocabulary and structures from the unit", "Few mistakes; good use of the structures and vocabulary of the unit"] },
            { l: "Cultural content", levels: ["Little or no cultural content", "A few references to what we saw in the unit", "Coherent use of the cultural content of the unit", "References to the unit and to my own knowledge"] }
          ] }
        ]
      }
    ]
  };
})();
