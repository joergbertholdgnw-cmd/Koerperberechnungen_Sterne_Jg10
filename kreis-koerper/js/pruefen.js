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

  // abs: feste Toleranz statt ±1 %, z. B. bei „runde auf ganze Hundert“
  function istRichtig(eingabe, sollwert, abs) {
    const grenze = abs || Math.max(Math.abs(sollwert) * TOLERANZ, 0.005);
    return zahlenAusEingabe(eingabe).some((z) => Math.abs(z - sollwert) <= grenze);
  }

  // Gezielte Rückmeldung zu einer falschen Eingabe. Gibt einen Hinweis zurück oder "" (dann neutraler Text).
  // Reihenfolge: hinterlegte Fehlerwerte der Teilaufgabe (fehler), dann allgemeine Muster, dann „knapp daneben“.
  const OHNE_MUSTER = ["%", "€", "°", "Umdrehungen", "Plättchen"]; // hier führen Faktoren 2, 3, 4, 8 auf falsche Fährten
  function diagnose(eingabe, teil) {
    const werte = zahlenAusEingabe(eingabe);
    if (!werte.length) return "";
    const trifft = (soll, tol = TOLERANZ) => werte.some((z) => Math.abs(z - soll) <= Math.max(Math.abs(soll) * tol, 0.005));
    for (const f of teil.fehler || []) if (trifft(f.wert)) return f.text;
    const w = teil.wert;
    if (!OHNE_MUSTER.includes(teil.einheit)) {
      if (/³$/.test(teil.einheit) && ["kegel", "pyramide"].includes(teil.thema) && trifft(3 * w))
        return "Dein Ergebnis ist genau dreimal so groß. Hast du den Faktor ⅓ vergessen?";
      for (const k of [2, 4, 8]) {
        const wie = { 2: ["doppelt", "halb"], 4: ["viermal", "ein Viertel"], 8: ["achtmal", "ein Achtel"] }[k];
        if (trifft(k * w)) return `Dein Ergebnis ist genau ${wie[0]} so groß wie die Lösung. Hast du Radius und Durchmesser verwechselt oder einen Faktor (z. B. ½) vergessen?`;
        if (trifft(w / k)) return `Dein Ergebnis ist genau ${wie[1]} so groß wie die Lösung. Hast du Radius und Durchmesser verwechselt?`;
      }
      for (const k of [10, 100, 1000]) if (trifft(k * w) || trifft(w / k)) return "Die Ziffern stimmen, aber die Größenordnung nicht. Prüfe die Umrechnung der Einheiten.";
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
