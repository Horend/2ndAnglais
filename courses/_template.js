/* TEMPLATE: copy this file to courses/<my-course-id>.js, edit it, then add the course
   to the list in courses/index.js. The id must use only a-z, 0-9 and "-".
   The course opens at course.html?c=<my-course-id>.

   Every interactive item needs a UNIQUE id (it is the key used to save the answer).
   Item types:
     html       { type:"html", html:"<p>…</p>", fr:"help in French (optional)" }
     mcq        { type:"mcq", id, q, options:[…], answer:0 | [0,2] (several), explain }
     tfng       { type:"tfng", id, q, statements:[{s, a:"T"|"F"|"NG", why}], noNG:true (T/F only), correct:true (ask a correction when False) }
     gap        { type:"gap", id, q, bank:[…], text:"I {{would|used to}} go…"  ({{a|b}} = accepted answers) , explain }
     match      { type:"match", id, q, pairs:[{t:"term", d:"definition"}] }
     classify   { type:"classify", id, q, cats:["A","B"], words:[{t:"word", c:0}] }
     open       { type:"open", id, q, rows, topics:[…], req:{ words:[min,max], glossary:n, targets:{list:[…],need:n,label}, phrases:{list,need} }, model:"…" }
     table      { type:"table", id, q, rows:[{l:"label", model:"optional"}] }
     dictation  { type:"dictation", id, q, sentences:["…"] }   (browser voice reads the sentence)
     wordmap    { type:"wordmap", id, core, cats:[{n,title,words:[…]}], need }   (words are looked up in the glossary)
     cards      { type:"cards", id, words:[…] }                                  (flashcards from the glossary)
     vote       { type:"vote", id, q, options:[…], reason:true }
     checklist  { type:"checklist", id, title, steps:["…"] }
     rubric     { type:"rubric", id, levels:[…], criteria:[{l, levels:[…]}] }
     paths      { type:"paths", id, tabs:[{key:"A", label:"Path A", items:[…]}, {key:"B", …}] }  (only the chosen path counts in progress)
     video      { type:"video", id, title, src:"media/file.mp4", poster, segments:[{label,start,end}] }  or { href:"https://…", code }
     audio      { type:"audio", id, title, src:"media/file.mp3", credit }
     image      { type:"image", src:"assets/pic.jpg", alt, title, credit }
     map        { type:"map", id, title, bbox:[lonMin,latMin,lonMax,latMax], marker:[lat,lon], zoom }   (loads only after a click)
     embed      { type:"embed", id, title, src:"https://…", host:"site name" }   (loads only after a click)
     doc        { type:"doc", src:"media/worksheet.pdf", title, desc }
     link       { type:"link", href, title, desc }
   Add `fr:"…"` to most items to give help in French (shown in a collapsible block). */
window.COURSE = {
  id: "my-course",
  kicker: "Level · Topic",
  title: "My course title",
  subtitle: "One sentence that gives the topic.",
  meta: ["Level B1", "Final project: …"],
  objectives: [{ en: "I can …", fr: "Je peux …" }],
  ranks: [{ min: 0, name: "Beginner" }, { min: 50, name: "Explorer" }, { min: 100, name: "Expert" }],
  glossary: [
    { en: "example", def: "a simple definition", fr: "traduction", ipa: "/ɪɡˈzɑːmpəl/" }
  ],
  sections: [
    { id: "start", title: "Start here", stage: "Discover", time: 10, intro: "<p>Welcome!</p>", items: [
      { type: "name", id: "name" },
      { type: "mcq", id: "q1", q: "Question?", options: ["A", "B", "C"], answer: 1, explain: "Because…" },
      { type: "open", id: "w1", q: "Write about…", rows: 5, req: { words: [40, 100] } }
    ] }
  ]
};
