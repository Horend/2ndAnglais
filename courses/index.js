/* Site settings + list of courses shown on the home page.
   To add a course: copy courses/_template.js to courses/<id>.js, then add one line below. */
window.SITE = {
  name: "The English Crypt",
  teacherEmail: ""        // e.g. "prenom.nom@ac-nantes.fr": shown at the end of each course (leave "" to hide)
};
window.COURSES = [
  {
    id: "vampires",
    color: "#c4162a",
    kicker: "Unit 13 · Créer et recréer · Seconde",
    title: "Everlasting Vampires",
    teaser: "From Dracula to Twilight: why do vampires still seduce and fascinate? Read, listen, compare, and share your own Vampire Shelfie.",
    skills: "Vocabulary, reading, TV and film, used to / would, writing an online post.",
    level: "A2+ → B1+",
    duration: "≈ 4 h 15"
  }
];
