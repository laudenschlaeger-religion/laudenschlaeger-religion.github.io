/* ======================================================================
   MISSIONEN der Lerngalaxie Academy – nur Seiten für Lernende!
   Wird von der Academy UND von „Meine Academies“ (Lehrkraft-Übersicht) gelesen.
   Neue Seite: { icon, title, info, href, lv:["10","11","13"], tags:[...], isNew }
   lv: "10" = Klasse 9/10 · "11" = Klasse 11 · "13" = Klasse 12/13 & Abi · "all" = alle
   Welche Klasse welche Missionen sieht, steht in klassen.js.
   ====================================================================== */
window.ACA_SECTIONS = [
  { id: "religion", title: "✝️ Religion", intro: "Üben, rätseln, knobeln – allein oder im Team.", items: [
    { icon: "🕊️", title: "Weltreligionen-Training", info: "Judentum, Christentum und Islam im Überblick: Quiz, Zuordnen und Lückentext – in deinem Tempo.", href: "/weltreligionen-training/", lv: ["all"], tags: ["üben", "Quiz"], isNew: true },
    { icon: "⛪", title: "Das Geheimnis der Sakristei", info: "Bei der Kirchenrenovierung findet ihr eine verschlossene Tür. Löst die Rätsel im Team und knackt den Code!", href: "/sakristei/", lv: ["all"], tags: ["Escape Room", "45 Minuten", "im Team"], isNew: true },
    { icon: "🎄", title: "The Christmas Carol Quest", info: "Rettet Weihnachten mit den drei Geistern – Weihnachten rund um die Welt. Ein Escape Room auf Englisch.", href: "/christmas-carol/", lv: ["all"], tags: ["Escape Room", "Weihnachten", "ca. 60 Minuten"], isNew: true },
  ]},
  { id: "mediendesign", title: "🎨 Mediendesign", intro: "Bald hier: Übungen und Rätsel rund um Mediendesign.", items: [] },
  { id: "designtechnik", title: "📐 Designtechnik", intro: "Bald hier: Übungen und Rätsel rund um Designtechnik.", items: [] },
];
