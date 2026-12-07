// Prüft die Aufgabensammlung: Aufbau, Hilfen, Auswahl-Teile, Rundungsangaben und ob die gerundeten Werte
// vom Lösungsblatt der Lehrkraft als richtig erkannt werden. Jeder Zahlensatz (Durchgang) wird geprüft.
// Aufruf: node tools/pruefe-aufgaben.js
const { AUFGABEN, WIEDERHOLUNG, aufgabeImDurchgang } = require("../js/aufgaben.js");
const { zahlenAusEingabe, lesarten, pruefe, rundungPasst, diagnose } = require("../js/pruefen.js");

let fehler = 0;
const melde = (text) => { fehler++; console.log("FEHLER: " + text); };

// Gerundete Ergebnisse so, wie Schülerinnen und Schüler sie nach Rundungsvorgabe eintippen (Lösungsblatt, 1. Zahlensatz).
// Ergänzte Zwischenschritte der App-Fassung sind von Hand nachgerechnet.
const LOESUNGSBLATT = {
  1: { a: "223", b: "1569", c2: "7,0" },
  2: { a: "40030", b: "15,9" },
  3: { a1: "531", a2: "804", b1: "1,41", b2: "1,31", c1: "51,5" },
  4: { a: "67,0", b: "16,76", c: "6,53" },
  5: { b: "2304", c1: "21,9" },
  6: { a: "324,5", b1: "23,9", b2: "215,4", c1: "575,6" },
  7: { a: "254,5", b: "54,6", c: "68,0" },
  8: { a: "12,57", b1: "25,92", b2: "1166", c1: "65,97" },
  9: { a: "2,16", b1: "16,14", b2: "17,8", c1: "3,79" },
  10: { a: "2199", b: "51,4", c1: "69,3" },
  11: { a: "78,5", b1: "9,82", b2: "12,5", c2: "9,5" },
  12: { a: "8820", b1: "27,80", b2: "1946", c: "20,7" },
  13: { a: "696,9", b: "5,02", c: "10,2" },
  14: { a: "2827,4", b: "2500", c1: "10200" },
  15: { a1: "3,17", a2: "4,07", b: "3461", c1: "15,08", c2: "0,99", c3: "12,33" },
  16: { a: "2,7", b: "1,3", c: "11,0", d: "396" }
};
// Typische falsche Antworten, die NICHT als richtig gelten dürfen (1. Zahlensatz)
const FALSCH = {
  1: { c2: "7,6" }, 3: { b1: "1,42", b2: "1,30", c1: "23,1" }, 5: { c1: "12,5" }, 11: { c2: "6" }, 14: { b: "2800", c1: "5100" },
  2: { a: "40000,0" }, 16: { a: "5", b: "0,3" }
};
// Eingaben mit richtigem Wert, aber falscher Rundung: kosten keinen Versuch, gelten aber auch nicht als richtig
const RUNDUNG_FALSCH = { 1: { a: "223,1" }, 4: { a: "67" }, 9: { a: "2,2" }, 14: { b: "2545" } };

const ziffern = (x, stellen) => {
  const f = 10 ** stellen;
  return (Math.round(x * f) / f).toFixed(Math.max(stellen, 0)).replace(".", ",");
};

// Werte für Teilaufgaben, die aus eigenen Ergebnissen weiterrechnen (wertAus)
function basisAus(inst, eingaben) {
  const b = {};
  for (const t of inst.teile) {
    const e = eingaben[t.id];
    const w = t.wertAus ? t.wertAus(b) : t.wert;
    b[t.id] = e !== undefined ? zahlenAusEingabe(e)[0] : w;
  }
  return b;
}

for (const a of AUFGABEN) {
  if (!a.stationen?.length) melde(`Aufgabe ${a.id}: keine Station`);
  if (!a.varianten?.length) melde(`Aufgabe ${a.id}: kein Zahlensatz`);
  const anzahl = a.varianten.length;
  for (let durchgang = 1; durchgang <= anzahl; durchgang++) {
    const inst = aufgabeImDurchgang(a, durchgang);
    const wo = anzahl > 1 ? ` (Zahlensatz ${durchgang})` : "";
    if (inst.teile.length < 3) melde(`Aufgabe ${a.id}${wo}: weniger als 3 Teilaufgaben`);
    if (inst.teile.length > 12) melde(`Aufgabe ${a.id}${wo}: mehr als 12 Teilaufgaben (Grenze im Google-Skript)`);
    if (inst.teile.map((t) => t.id).join() !== a.teile.map((t) => t.id).join()) melde(`Aufgabe ${a.id}${wo}: andere Teilaufgaben als im 1. Zahlensatz`);
    // Erwartete Eingaben: 1. Zahlensatz vom Lösungsblatt, weitere aus dem Sollwert gerundet
    const eingaben = {};
    const ids = new Set();
    for (const t of inst.teile) {
      const name = `Aufgabe ${a.id}${t.id}${wo}`;
      if (ids.has(t.id)) melde(`${name}: doppelte Kennung`);
      ids.add(t.id);
      if (!WIEDERHOLUNG[t.thema]) melde(`${name}: unbekanntes Thema „${t.thema}“`);
      if (!t.hilfen || t.hilfen.length < 2) melde(`${name}: weniger als zwei Hilfen`);
      if (![1, 2, 3].includes(t.afb)) melde(`${name}: AFB fehlt`);
      if (!t.weg) melde(`${name}: Lösungsweg fehlt`);
      if (/undefined|NaN/.test(t.text + t.hilfen.join() + (typeof t.weg === "string" ? t.weg : "") + JSON.stringify(t.schritte || ""))) melde(`${name}: Text enthält undefined oder NaN`);
      if (t.typ === "zahl") {
        const b = basisAus(inst, eingaben);
        const wert = t.wertAus ? t.wertAus(b) : t.wert;
        if (!Number.isFinite(wert)) { melde(`${name}: Wert ist keine Zahl`); continue; }
        if (t.stellen === undefined) melde(`${name}: Rundung im Text nicht erkannt („Runde auf …“)`);
        const soll = durchgang === 1 ? LOESUNGSBLATT[a.id]?.[t.id] : ziffern(wert, t.stellen);
        if (soll === undefined) { melde(`${name}: Wert vom Lösungsblatt fehlt in der Prüfung`); continue; }
        const r = pruefe(soll, wert, t.abs, t.stellen);
        if (!r.richtig) melde(`${name}: „${soll}“ wird nicht als richtig erkannt (Sollwert ${wert}${r.rundung ? "" : ", Rundung"})`);
        eingaben[t.id] = soll;
        const teil = { ...t, wert };
        for (const f of t.fehler || []) {
          if (!Number.isFinite(f.wert) || !f.text) melde(`${name}: Fehlerwert unvollständig`);
          else if (pruefe(ziffern(f.wert, Math.max(t.stellen ?? 2, 0)), wert, t.abs, t.stellen).richtig) melde(`${name}: Fehlerwert ${f.wert} gilt als richtig`);
          else if (diagnose(String(f.wert), teil) !== f.text) melde(`${name}: Fehlerwert ${f.wert} bekommt nicht seinen Hinweis`);
        }
        if (durchgang === 1) {
          const falsch = FALSCH[a.id]?.[t.id];
          if (falsch && pruefe(falsch, wert, t.abs, t.stellen).richtig) melde(`${name}: falsche Antwort „${falsch}“ gilt als richtig`);
          const rf = RUNDUNG_FALSCH[a.id]?.[t.id];
          if (rf) { const x = pruefe(rf, wert, t.abs, t.stellen); if (x.richtig || x.rundung) melde(`${name}: „${rf}“ wird nicht als falsch gerundet erkannt`); }
        }
        // Hilfen dürfen das Ergebnis nicht verraten
        for (const h of t.hilfen) for (const g of [wert.toFixed(2), wert.toFixed(1), String(Math.round(wert))].map((x) => x.replace(".", ",")))
          if (Math.abs(wert) >= 10 && h.includes(g)) melde(`${name}: Hilfe enthält das Ergebnis ${g}`);
      } else if (t.typ === "schaetzung") {
        if (!(t.bereich?.length === 2 && t.bereich[0] < t.wert && t.wert < t.bereich[1])) melde(`${name}: Schätzbereich passt nicht zum typischen Wert`);
        const soll = LOESUNGSBLATT[a.id]?.[t.id];
        if (soll === undefined) melde(`${name}: Schätzwert fehlt in der Prüfung`);
        else eingaben[t.id] = soll;
        const falsch = FALSCH[a.id]?.[t.id];
        if (falsch) { const z = zahlenAusEingabe(falsch)[0]; if (z >= t.bereich[0] && z <= t.bereich[1]) melde(`${name}: unrealistische Schätzung „${falsch}“ gilt als richtig`); }
      } else if (t.typ === "auswahl") {
        if (!t.schritte?.length) melde(`${name}: Auswahl ohne Schritte`);
        for (const s of t.schritte || []) {
          if (!(s.optionen?.length >= 2)) melde(`${name}: weniger als zwei Möglichkeiten`);
          if (!(s.richtig >= 0 && s.richtig < s.optionen.length)) melde(`${name}: richtige Möglichkeit fehlt`);
        }
        if (t.afb === 3 && !t.freitext) melde(`${name}: AFB-III-Begründung ohne eigenen Text`);
        if (/^(Beschreibe|Erkläre|Begründe|Nenne)/.test(t.text) && !t.freitext) melde(`${name}: Operator verlangt eigenen Text`);
      } else melde(`${name}: unbekannter Typ ${t.typ}`);
    }
  }
}
// Merkkarten: „ | “ trennt Zeilen. Auf Formelkarten muss jede Zeile eine vollständige Formel (mit „=“) sein,
// sonst wurde ein Malpunkt als Zeilentrenner benutzt.
for (const [s, w] of Object.entries(WIEDERHOLUNG)) {
  if (w.formel) for (const zeile of w.merke.split(" | ")) if (!zeile.includes("=")) melde(`Merkkarte ${s}: Zeile „${zeile}“ ist keine vollständige Formel`);
}

// Pflicht: Papierblatt (1, 3, 7, 10, 13, 15) plus Pyramide (12)
if (AUFGABEN.filter((a) => a.pflicht).map((a) => a.id).join() !== "1,3,7,10,12,13,15") melde("Pflichtaufgaben haben sich unerwartet geändert");
for (const thema of ["kreis", "kreisflaeche", "kreisteil", "zylinder", "kegel", "pyramide", "kugel"])
  if (!AUFGABEN.some((a) => a.pflicht && a.teile.some((t) => t.thema === thema))) melde(`Pflichtaufgaben decken das Thema ${thema} nicht ab`);

// Eingabe-Erkennung
const faelle = [["12,97", 12.97], ["12.97", 12.97], ["40.030", 40030], ["40 030", 40030], ["1,5e3", 1500], ["−3,5", -3.5]];
for (const [ein, soll] of faelle) {
  const z = zahlenAusEingabe(ein);
  if (!z.some((x) => Math.abs(x - soll) < 1e-9)) melde(`Eingabe „${ein}“ wird nicht als ${soll} erkannt (${z})`);
}
if (!rundungPasst(lesarten("67,0")[0], 1) || rundungPasst(lesarten("67")[0], 1)) melde("Rundungsprüfung erkennt Dezimalstellen nicht");

const teile = AUFGABEN.flatMap((a) => a.teile);
const saetze = AUFGABEN.reduce((n, a) => n + a.varianten.length, 0);
console.log(fehler ? `\n${fehler} Fehler gefunden.` : `Alles in Ordnung: ${AUFGABEN.length} Aufgaben mit ${saetze} Zahlensätzen, ${teile.length} Teilaufgaben (${teile.filter((t) => t.typ === "auswahl").length} mit Auswahl).`);
process.exit(fehler ? 1 : 0);
