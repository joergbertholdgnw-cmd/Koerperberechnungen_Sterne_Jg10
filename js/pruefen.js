// Erkennt Zahleneingaben in deutscher und englischer Schreibweise und vergleicht sie mit dem Sollwert.
(function () {
  const TOLERANZ = 0.01; // ±1 % wegen gerundeter Zwischenergebnisse

  // Gibt alle plausiblen Lesarten einer Eingabe zurück, z. B. „2.574“ als 2574 und als 2,574.
  function zahlenAusEingabe(eingabe) {
    let s = String(eingabe).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/['’]/g, "");
    s = s.replace(/[a-zA-Z²³°%]+$/g, "").replace(/(e)(?=-?\d)/i, "e");
    if (!s) return [];
    const lesarten = new Set();
    const versuche = (t) => { const z = Number(t); if (t !== "" && Number.isFinite(z)) lesarten.add(z); };
    if (s.includes(",") && s.includes(".")) {
      // Das letzte Zeichen von beiden ist das Dezimaltrennzeichen
      if (s.lastIndexOf(",") > s.lastIndexOf(".")) versuche(s.replace(/\./g, "").replace(",", "."));
      else versuche(s.replace(/,/g, ""));
    } else if (s.includes(",")) {
      if ((s.match(/,/g) || []).length > 1) versuche(s.replace(/,/g, ""));
      else versuche(s.replace(",", "."));
    } else if ((s.match(/\./g) || []).length > 1) {
      versuche(s.replace(/\./g, ""));
    } else {
      versuche(s);
      if (/^-?\d{1,3}\.\d{3}$/.test(s)) versuche(s.replace(".", "")); // Tausenderpunkt
    }
    return [...lesarten];
  }

  function istRichtig(eingabe, sollwert) {
    const grenze = Math.max(Math.abs(sollwert) * TOLERANZ, 0.005);
    return zahlenAusEingabe(eingabe).some((z) => Math.abs(z - sollwert) <= grenze);
  }

  // Gezielte Rückmeldung zu einer falschen Eingabe. Gibt einen Hinweis zurück oder "" (dann neutraler Text).
  // Reihenfolge: hinterlegte Fehlerwerte der Teilaufgabe, dann allgemeine Muster, dann „knapp daneben“.
  function diagnose(eingabe, teil) {
    const werte = zahlenAusEingabe(eingabe);
    if (!werte.length) return "";
    const trifft = (soll, tol = TOLERANZ) => werte.some((z) => Math.abs(z - soll) <= Math.max(Math.abs(soll) * tol, 0.005));
    for (const f of teil.fehler || []) if (trifft(f.wert)) return f.text;
    const w = teil.wert;
    if (teil.einheit === "°") {
      if (trifft((w * Math.PI) / 180)) return "Dein Ergebnis ist im Bogenmaß. Stelle den Taschenrechner auf DEG (Grad).";
      if (w !== 90 && trifft(180 - w)) return "Prüfe, ob der Winkel spitz oder stumpf sein muss.";
    } else {
      const volumen = /³$/.test(teil.einheit);
      if (volumen && ["kegel", "pyramide"].includes(teil.satz) && trifft(3 * w))
        return "Dein Ergebnis ist genau dreimal so groß. Hast du den Faktor ⅓ vergessen?";
      for (const k of [2, 4, 8]) {
        if (trifft(k * w) || trifft(w / k)) {
          const wie = { 2: "doppelt", 4: "viermal", 8: "achtmal" }[k];
          return trifft(k * w)
            ? `Dein Ergebnis ist genau ${wie} so groß wie die Lösung. Hast du Radius und Durchmesser verwechselt oder einen Faktor (z. B. ½) vergessen?`
            : `Dein Ergebnis ist genau ${k === 2 ? "halb" : k === 4 ? "ein Viertel" : "ein Achtel"} so groß wie die Lösung. Hast du Radius und Durchmesser verwechselt?`;
        }
      }
    }
    if (trifft(w, 0.05)) return "Du bist nah dran. Hast du mit stark gerundeten Zwischenergebnissen weitergerechnet?";
    return "";
  }

  const ziel = typeof window !== "undefined" ? window : globalThis;
  ziel.zahlenAusEingabe = zahlenAusEingabe;
  ziel.istRichtig = istRichtig;
  ziel.diagnose = diagnose;
  if (typeof module !== "undefined") module.exports = { zahlenAusEingabe, istRichtig, diagnose, TOLERANZ };
})();
