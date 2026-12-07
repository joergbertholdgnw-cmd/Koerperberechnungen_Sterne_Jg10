// Erkennt Zahleneingaben in deutscher und englischer Schreibweise und vergleicht sie mit dem Sollwert.
(function () {
  const TOLERANZ = 0.01; // ±1 %: nur noch für Teilaufgaben ohne Rundungsangabe und für die Fehlerdiagnose
  const RUNDUNG_SPIEL = 0.004; // ±0,4 % Spielraum für gerundete Zwischenergebnisse aus vorigen Teilaufgaben

  // Gibt alle plausiblen Lesarten einer Eingabe zurück, z. B. „2.574“ als 2574 und als 2,574,
  // jeweils mit der Zahl der eingegebenen Dezimalstellen.
  function lesarten(eingabe) {
    let s = String(eingabe).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/['’]/g, "");
    s = s.replace(/[a-zA-Z²³°%€]+$/g, "").replace(/(e)(?=-?\d)/i, "e");
    if (!s) return [];
    const liste = [];
    const versuche = (t) => {
      const z = Number(t);
      if (t === "" || !Number.isFinite(z) || liste.some((l) => l.z === z && l.t === t)) return;
      const stellen = /e/i.test(t) ? (String(z).split(".")[1] || "").length : (t.split(".")[1] || "").length;
      liste.push({ z, stellen, t });
    };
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
    return liste;
  }
  const zahlenAusEingabe = (eingabe) => [...new Set(lesarten(eingabe).map((l) => l.z))];

  // Erlaubte Abweichung: eine halbe Einheit der verlangten Stelle (mindestens 0,4 % für gerundete Zwischenergebnisse).
  // abs: feste Toleranz, z. B. bei „runde auf ganze Hundert“. Ohne Rundungsangabe ±1 %.
  function grenze(sollwert, abs, stellen) {
    if (abs) return abs;
    if (stellen === undefined || stellen === null) return Math.max(Math.abs(sollwert) * TOLERANZ, 0.005);
    return Math.max(0.5 * 10 ** -stellen, Math.abs(sollwert) * RUNDUNG_SPIEL);
  }

  // Ist die Eingabe so gerundet, wie es die Teilaufgabe verlangt?
  function rundungPasst(l, stellen) {
    if (stellen === undefined || stellen === null) return true;
    if (stellen >= 0) return l.stellen === stellen;
    const einheit = 10 ** -stellen;
    return l.stellen === 0 && Math.abs(l.z / einheit - Math.round(l.z / einheit)) < 1e-9;
  }

  // Ergebnis: { richtig, rundung } – rundung = false heißt: Wert stimmt, aber nicht wie verlangt gerundet.
  // zahl: die erkannte Zahl, mit der Folgeaufgaben weiterrechnen können.
  function pruefe(eingabe, sollwert, abs, stellen) {
    const g = grenze(sollwert, abs, stellen);
    const alle = lesarten(eingabe);
    const treffer = alle.filter((l) => Math.abs(l.z - sollwert) <= g);
    if (!treffer.length) {
      // Zu grob gerundet, aber sonst richtig (z. B. 2,2 statt 2,16): Hinweis auf die Rundung statt Fehlversuch
      const grob = stellen >= 0 && alle.find((l) => l.stellen < stellen && Math.abs(l.z - Math.round(sollwert * 10 ** l.stellen) / 10 ** l.stellen) < 1e-9);
      return grob ? { richtig: false, rundung: false, zahl: grob.z } : { richtig: false, rundung: true };
    }
    const gut = treffer.find((l) => rundungPasst(l, stellen));
    return gut ? { richtig: true, rundung: true, zahl: gut.z } : { richtig: false, rundung: false, zahl: treffer[0].z };
  }

  function istRichtig(eingabe, sollwert, abs, stellen) {
    return pruefe(eingabe, sollwert, abs, stellen).richtig;
  }

  function rundungText(stellen) {
    if (stellen === 0) return "Runde auf eine ganze Zahl, also ohne Komma.";
    if (stellen === 1) return "Gib genau eine Dezimalstelle an, z. B. 12,3.";
    if (stellen === 2) return "Gib genau zwei Dezimalstellen an, z. B. 12,34.";
    if (stellen === -1) return "Runde auf ganze Zehner, z. B. 2430.";
    if (stellen === -2) return "Runde auf ganze Hundert, z. B. 2400.";
    return "Runde so, wie es in der Aufgabe steht.";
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
  ziel.pruefe = pruefe;
  ziel.rundungText = rundungText;
  ziel.diagnose = diagnose;
  if (typeof module !== "undefined") module.exports = { zahlenAusEingabe, lesarten, istRichtig, pruefe, rundungPasst, rundungText, diagnose, TOLERANZ };
})();
