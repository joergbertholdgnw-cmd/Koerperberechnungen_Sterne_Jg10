/*
 * Aufgabensammlung „Kreis und Körper im Alltag“ (Klasse 10, Doppelstunde 4)
 *
 * Jede Aufgabe gehört zu einer oder mehreren Stationen (stationen); pflicht: true markiert die Pflichtaufgaben.
 * Jede Teilaufgabe hat einen Anforderungsbereich (afb 1–3), angezeigt als ★ / ★★ / ★★★.
 * thema: Welches Wissen die Teilaufgabe hauptsächlich prüft. Daraus entstehen die
 * Wiederholungskarten (siehe WIEDERHOLUNG unten). In merke trennt „ | “ die Zeilen; „ · “ ist der Malpunkt.
 *
 * varianten: Zahlensätze der Aufgabe. Der erste gilt im 1. Durchgang (wie auf dem Papierblatt),
 *   der zweite im 2. Durchgang usw. bau(p) erzeugt daraus Einleitung und Teilaufgaben.
 * typ "zahl" (Standard): wert = exakter Sollwert (aus den Angaben berechnet, nicht gerundet).
 *   stellen = verlangte Rundung (wird aus „Runde auf …“ im Text gelesen; -2 = ganze Hundert).
 *   abs = feste Toleranz statt der Rundungstoleranz (z. B. „runde auf ganze Hundert“).
 *   auch = weitere Werte, die ebenfalls als richtig gelten (z. B. mit einem gerundeten Zwischenergebnis gerechnet).
 *   wertAus(b): Sollwert aus den eigenen Ergebnissen früherer Teilaufgaben (b.a, b.b, …), z. B. bei Schätzaufgaben.
 * typ "schaetzung": Annahme der Lernenden; richtig, wenn sie im realistischen bereich liegt. wert = typischer Wert.
 * typ "auswahl": schritte = Fragen mit Antwortmöglichkeiten, richtig = Index der richtigen.
 *   freitext = Aufforderung zur eigenen Begründung. Sie muss vor der Auswahl geschrieben werden und geht an die Lehrkraft.
 * weg: Rechenweg. Er erscheint nach Abschluss der Aufgabe unter „Lösungswege ansehen“.
 * fehler: typische falsche Werte mit gezieltem Hinweis (siehe diagnose in pruefen.js).
 */
(function () {
  const PI = Math.PI;
  const wurzel = Math.sqrt;
  const kubikwurzel = Math.cbrt;

  // Zahl auf d Stellen runden und deutsch schreiben (d < 0: auf Zehner, Hunderter …)
  function z(x, d) {
    const f = 10 ** d;
    const r = Math.round(x * f) / f;
    let [g, k] = Math.abs(r).toFixed(Math.max(d, 0)).split(".");
    if (g.length > 4) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (r < 0 ? "−" : "") + g + (k ? "," + k : "");
  }
  // Angabe aus dem Aufgabentext deutsch schreiben, ohne unnötige Nullen
  const n = (x) => {
    let [g, k] = String(+x.toFixed(4)).split(".");
    if (g.length > 4) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return g + (k ? "," + k : "");
  };
  const euro = (x) => z(x, 2);

  const AUFGABEN = [
    {
      id: 1, titel: "Fahrradreifen", stationen: [1], pflicht: true, koerper: ["Kreisumfang"], skizze: "fahrrad",
      varianten: [{ rad: "Ein Trekkingrad", d: 71, km: 3.5, dF: 66, wessen: "Lenas" }, { rad: "Ein Jugendrad", d: 62, km: 4.2, dF: 59, wessen: "Jonas’" }],
      bau: (p) => {
        const u = PI * p.d, n1 = (p.km * 100000) / u;
        return {
          einleitung: `${p.rad} hat Reifen mit einem Außendurchmesser von ${n(p.d)} cm.`,
          teile: [
            { id: "a", afb: 1, thema: "kreis", einheit: "cm",
              text: "Berechne, wie weit das Fahrrad bei einer Radumdrehung fährt. Runde auf ganze Zentimeter.",
              wert: u,
              hilfen: ["Bei einer Umdrehung rollt der Reifen einmal mit seinem ganzen Rand auf der Straße ab.", "Gesucht ist der Umfang des Kreises. Du kennst den Durchmesser."],
              weg: `u = π · ${n(p.d)} cm ≈ ${z(u, 0)} cm` },
            { id: "b", afb: 2, thema: "kreis", einheit: "Umdrehungen",
              text: `${p.wessen} Schulweg ist ${n(p.km)} km lang. Berechne, wie oft sich ein Rad auf dem Schulweg dreht. Runde auf ganze Umdrehungen.`,
              wert: n1,
              hilfen: ["Rechne den Schulweg zuerst in Zentimeter um.", "Wie oft passt die Strecke einer Umdrehung in den ganzen Schulweg?"],
              weg: `${z(p.km * 100000, 0)} cm : ${z(u, 2)} cm ≈ ${z(n1, 0)} Umdrehungen` },
            { id: "c1", afb: 2, thema: "kreis", typ: "auswahl",
              text: `${p.wessen} Fahrradcomputer ist versehentlich auf einen Raddurchmesser von ${n(p.dF)} cm eingestellt. Er zählt die Umdrehungen und rechnet mit diesem Durchmesser. Zeigt er zu viel oder zu wenig an?`,
              schritte: [
                { frage: "Der Fahrradcomputer zeigt …", optionen: ["… zu viel an.", "… zu wenig an.", "… genau richtig an, weil er die Umdrehungen zählt."], richtig: 1 },
                { frage: "Begründung:", optionen: ["Er zählt bei einem kleineren Rad mehr Umdrehungen.", "Er rechnet pro Umdrehung mit einem kleineren Umfang, als das Rad wirklich zurücklegt.", "Der Durchmesser spielt für die Strecke keine Rolle."], richtig: 1 }
              ],
              hilfen: ["Die Zahl der Umdrehungen ist richtig. Falsch ist nur, welche Strecke der Computer pro Umdrehung annimmt.", `Vergleiche den Umfang bei ${n(p.dF)} cm mit dem Umfang bei ${n(p.d)} cm.`],
              weg: `π · ${n(p.dF)} cm ≈ ${z(PI * p.dF, 1)} cm < ${z(u, 1)} cm, also zu wenig` },
            { id: "c2", afb: 2, thema: "prozent", einheit: "%",
              text: "Gib die Abweichung in Prozent an, bezogen auf die tatsächlich gefahrene Strecke. Runde auf eine Dezimalstelle.",
              wert: ((p.d - p.dF) / p.d) * 100,
              hilfen: [`Der Grundwert ist die tatsächliche Strecke, also die mit ${n(p.d)} cm Durchmesser.`, "Der Umfang ist proportional zum Durchmesser. Du kannst deshalb auch direkt die Durchmesser vergleichen."],
              weg: `(${n(p.d)} − ${n(p.dF)}) : ${n(p.d)} ≈ ${z(((p.d - p.dF) / p.d) * 100, 1)} %`,
              fehler: [{ wert: ((p.d - p.dF) / p.dF) * 100, text: `Du hast durch ${n(p.dF)} geteilt. Was ist hier der Grundwert, also 100 %? Es geht um die tatsächlich gefahrene Strecke.` }] }
          ]
        };
      }
    },
    {
      id: 2, titel: "Ein Seil um die Erde", stationen: [1], pflicht: false, koerper: ["Kreisumfang"], skizze: "seil",
      varianten: [
        { titel: "Ein Seil um die Erde", name: "Erde", satz: "Die Erde ist", bei: "bei der Erde", radius: "der Erdradius", r: 6371, plus: 1 },
        { titel: "Ein Seil um den Mond", name: "Mond", satz: "Der Mond ist", bei: "beim Mond", radius: "der Mondradius", r: 1737, plus: 2 }
      ],
      bau: (p) => {
        const x = (p.plus * 100) / (2 * PI);
        return {
          titel: p.titel,
          einleitung: `${p.satz} näherungsweise eine Kugel mit dem Radius ${n(p.r)} km.`,
          teile: [
            { id: "a", afb: 1, thema: "kreis", einheit: "km",
              text: "Berechne die Länge des Äquators. Runde auf ganze Kilometer.",
              wert: 2 * PI * p.r,
              hilfen: [`Der Äquator ist ein Kreis um den ${p.name === "Erde" ? "Erdball" : "Mond"} mit dem Radius ${n(p.r)} km.`, "Achte darauf, ob du den Radius oder den Durchmesser einsetzt."],
              weg: `u = 2π · ${n(p.r)} km ≈ ${z(2 * PI * p.r, 0)} km` },
            { id: "b", afb: 2, thema: "kreis", einheit: "cm",
              text: `Ein Seil liegt straff um den Äquator. Es wird um genau ${n(p.plus)} m verlängert und überall gleich weit vom Boden angehoben. Berechne, wie hoch das Seil nun über dem Boden liegt. Runde auf eine Dezimalstelle in cm.`,
              wert: x,
              hilfen: ["Das Seil bildet einen größeren Kreis mit dem Radius r + x. Stelle eine Gleichung für den neuen Umfang auf.", `2π(r + x) = 2πr + ${n(p.plus)} m. Was bleibt übrig, wenn du auf beiden Seiten 2πr abziehst?`],
              weg: `2π(r + x) = 2πr + ${n(p.plus)} m ⇒ x = ${n(p.plus)} m : (2π) ≈ ${z(x, 1)} cm` },
            { id: "c", afb: 3, thema: "wachstum", typ: "auswahl",
              text: `Begründe oder widerlege: „Bei einem Tennisball wäre der Abstand nach dem Verlängern um ${n(p.plus)} m viel größer als ${p.bei}.“`,
              schritte: [
                { frage: "Die Aussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 1 },
                { frage: "Begründung:", optionen: [`Beim kleinen Ball ist ${n(p.plus)} m im Verhältnis viel mehr Seil, deshalb steht es weiter ab.`, `Der Abstand x = ${n(p.plus)} m : (2π) hängt gar nicht vom Radius ab. Er ist bei jedem Kreis gleich groß.`, "Beim Tennisball ist der Abstand kleiner, weil sein Umfang kleiner ist."], richtig: 1 }
              ],
              freitext: "Erkläre in eigenen Worten, warum das Ergebnis überrascht.",
              hilfen: [`Schau dir deine Rechnung aus b) an: Kommt ${p.radius} im Ergebnis überhaupt noch vor?`, "Rechne dieselbe Gleichung für einen Ball mit dem Radius 3,3 cm."],
              weg: `Widerlegt: x = ${n(p.plus)} m : (2π) ≈ ${z(x, 1)} cm, unabhängig vom Radius` }
          ]
        };
      }
    },
    {
      id: 3, titel: "Pizza-Vergleich", stationen: [2], pflicht: true, koerper: ["Kreisfläche"], skizze: "pizza",
      varianten: [{ laden: "Bella", d1: 26, d2: 32, e1: 7.5, e2: 10.5 }, { laden: "Roma", d1: 24, d2: 30, e1: 6.9, e2: 9.9 }],
      bau: (p) => {
        const A1 = PI * (p.d1 / 2) ** 2, A2 = PI * (p.d2 / 2) ** 2;
        const q1 = (p.e1 / A1) * 100, q2 = (p.e2 / A2) * 100;
        const dPlus = (p.d2 / p.d1 - 1) * 100, APlus = (A2 / A1 - 1) * 100;
        return {
          einleitung: `Die Pizzeria „${p.laden}“ bietet eine Pizza Margherita mit ${p.d1} cm Durchmesser für ${euro(p.e1)} € und mit ${p.d2} cm Durchmesser für ${euro(p.e2)} € an.`,
          teile: [
            { id: "a1", afb: 1, thema: "kreisflaeche", einheit: "cm²",
              text: `Berechne den Flächeninhalt der ${p.d1}-cm-Pizza. Runde auf ganze cm².`,
              wert: A1,
              hilfen: ["Die Formel für die Kreisfläche braucht den Radius.", "A = π · r²"],
              weg: `A = π · ${n(p.d1 / 2)}² ≈ ${z(A1, 0)} cm²` },
            { id: "a2", afb: 1, thema: "kreisflaeche", einheit: "cm²",
              text: `Berechne den Flächeninhalt der ${p.d2}-cm-Pizza. Runde auf ganze cm².`,
              wert: A2,
              hilfen: ["Halbiere zuerst den Durchmesser.", "A = π · r²"],
              weg: `A = π · ${n(p.d2 / 2)}² ≈ ${z(A2, 0)} cm²` },
            { id: "b1", afb: 2, thema: "prozent", einheit: "€",
              text: `Berechne für die ${p.d1}-cm-Pizza den Preis pro 100 cm². Runde auf ganze Cent.`,
              wert: q1,
              hilfen: ["Wie viele 100-cm²-Stücke hat die Pizza?", "Teile den Preis durch die Anzahl der 100-cm²-Stücke."],
              weg: `${euro(p.e1)} € : ${z(A1 / 100, 3)} ≈ ${euro(q1)} €` },
            { id: "b2", afb: 2, thema: "prozent", einheit: "€",
              text: `Berechne für die ${p.d2}-cm-Pizza den Preis pro 100 cm². Runde auf ganze Cent.`,
              wert: q2,
              hilfen: ["Gehe genauso vor wie bei der kleinen Pizza.", "Fläche in cm² geteilt durch 100 ergibt die Anzahl der 100-cm²-Stücke."],
              weg: `${euro(p.e2)} € : ${z(A2 / 100, 3)} ≈ ${euro(q2)} €` },
            { id: "b3", afb: 2, thema: "prozent", typ: "auswahl",
              text: "Entscheide, welches Angebot günstiger ist.",
              schritte: [{ frage: "Günstiger ist …", optionen: [`… die ${p.d1}-cm-Pizza.`, `… die ${p.d2}-cm-Pizza.`, "Beide sind gleich günstig."], richtig: q1 < q2 ? 0 : q2 < q1 ? 1 : 2 }],
              hilfen: ["Vergleiche die Preise pro 100 cm², nicht die Gesamtpreise.", "Weniger Geld für dieselbe Fläche ist günstiger."],
              weg: q2 < q1 ? `${euro(q2)} € < ${euro(q1)} €: die große Pizza` : `${euro(q1)} € < ${euro(q2)} €: die kleine Pizza` },
            { id: "c1", afb: 2, thema: "wachstum", einheit: "%",
              text: `Tim meint: „Der Durchmesser ist nur etwa ${z(dPlus, 0)} % größer, also bekomme ich auch nur etwa ${z(dPlus, 0)} % mehr Pizza.“ Gib an, um wie viel Prozent die Fläche wirklich größer ist. Runde auf eine Dezimalstelle.`,
              wert: APlus,
              hilfen: ["Teile die große Fläche durch die kleine.", "Ein Faktor von 1,4 bedeutet 40 % mehr."],
              weg: `${n(p.d2 / 2)}² : ${n(p.d1 / 2)}² ≈ ${z(A2 / A1, 3)} ⇒ etwa ${z(APlus, 1)} % mehr`,
              fehler: [{ wert: dPlus, text: "Das ist der Zuwachs beim Durchmesser. Gefragt ist der Zuwachs der Fläche." }] },
            { id: "c2", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Beurteile Tims Aussage.",
              schritte: [
                { frage: "Tims Aussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 1 },
                { frage: "Begründung:", optionen: [`Die Fläche wächst mit dem Quadrat des Durchmessers: (${p.d2} : ${p.d1})² ≈ ${z((p.d2 / p.d1) ** 2, 1)}.`, "Die Fläche wächst genauso wie der Durchmesser.", `Der Durchmesser ist ${p.d2 - p.d1} cm größer, also gibt es ${p.d2 - p.d1} % mehr Pizza.`], richtig: 0 }
              ],
              freitext: "Erkläre Tim in eigenen Worten, was er übersehen hat.",
              hilfen: ["Wie verändert sich die Fläche eines Quadrats, wenn die Seite doppelt so lang wird?", "In A = π · r² steht der Radius im Quadrat."],
              weg: "Tim irrt, die Fläche wächst quadratisch" }
          ]
        };
      }
    },
    {
      id: 4, titel: "Rasensprenger", stationen: [3], pflicht: false, koerper: ["Kreisausschnitt"], skizze: "sprenger",
      varianten: [{ r: 8, w: 120, w2: 180, form: "einen Halbkreis (180°)" }, { r: 7, w: 135, w2: 90, form: "einen Viertelkreis (90°)" }],
      bau: (p) => {
        const A = (p.w / 360) * PI * p.r ** 2, b = (p.w / 360) * 2 * PI * p.r;
        const r2 = A / ((p.w2 / 360) * PI);
        return {
          einleitung: `Ein Rasensprenger dreht sich hin und her und bewässert einen Kreisausschnitt mit dem Radius ${n(p.r)} m und dem Mittelpunktswinkel ${p.w}°.`,
          teile: [
            { id: "a", afb: 1, thema: "kreisteil", einheit: "m²",
              text: "Berechne die bewässerte Fläche. Runde auf eine Dezimalstelle.",
              wert: A,
              hilfen: [`Welcher Anteil des ganzen Kreises sind ${p.w}°?`, "A = α : 360° · π · r²"],
              weg: `A = ${p.w}°/360° · π · ${n(p.r)}² ≈ ${z(A, 1)} m²` },
            { id: "b", afb: 1, thema: "kreisteil", einheit: "m",
              text: "Berechne die Länge des Bogens, den der äußerste Wasserstrahl überstreicht. Runde auf zwei Dezimalstellen.",
              wert: b,
              hilfen: ["Der Bogen ist ein Teil des Kreisumfangs.", "b = α : 360° · 2π · r"],
              weg: `b = ${p.w}°/360° · 2π · ${n(p.r)} ≈ ${z(b, 2)} m` },
            { id: "c", afb: 2, thema: "kreisteil", einheit: "m",
              text: `Der Sprenger wird auf ${p.form} umgestellt. Die bewässerte Fläche soll gleich bleiben. Berechne, auf welche Reichweite er eingestellt werden muss. Runde auf zwei Dezimalstellen.`,
              wert: wurzel(r2),
              hilfen: [`Setze die Fläche aus a) mit der Formel für einen Kreisausschnitt mit ${p.w2}° gleich.`, `${p.w2}° : 360° · π · r² = Fläche aus a). Stelle nach r² um und ziehe am Ende die Wurzel.`],
              weg: `${p.w2}°/360° · π · r² = ${z(A, 2)} ⇒ r² ≈ ${z(r2, 2)} ⇒ r ≈ ${z(wurzel(r2), 2)} m` }
          ]
        };
      }
    },
    {
      id: 5, titel: "Scheibenwischer", stationen: [3], pflicht: false, koerper: ["Kreisausschnitt", "Kreisring"], skizze: "wischer",
      varianten: [{ R: 50, ri: 10, w: 110 }, { R: 45, ri: 12, w: 120 }],
      bau: (p) => {
        const plus = p.R / 10, R2 = p.R + plus;
        const A = (p.w / 360) * PI * (p.R ** 2 - p.ri ** 2), Aneu = (p.w / 360) * PI * (R2 ** 2 - p.ri ** 2);
        const gummiPlus = z((plus / (p.R - p.ri)) * 100, 1);
        return {
          einleitung: `Der Wischerarm eines Autos ist ${n(p.R)} cm lang. Das Wischgummi beginnt ${n(p.ri)} cm vom Drehpunkt entfernt und reicht bis zum Ende des Arms. Der Arm schwenkt um ${p.w}°.`,
          teile: [
            { id: "a", afb: 1, thema: "kreisteil", typ: "auswahl",
              text: "Beschreibe, welche Form die gewischte Fläche hat.",
              schritte: [{ frage: "Die gewischte Fläche ist …", optionen: [`… ein Kreisausschnitt mit dem Radius ${n(p.R)} cm.`, "… ein Halbkreis.", `… ein Ausschnitt aus einem Kreisring: großer Kreisausschnitt (${n(p.R)} cm) minus kleiner Kreisausschnitt (${n(p.ri)} cm).`, "… ein Rechteck, das gedreht wird."], richtig: 2 }],
              freitext: "Beschreibe die Form in eigenen Worten.",
              hilfen: ["Zeichne den Arm in Anfangs- und Endstellung. Welche Fläche überstreicht nur das Gummi?", "Ganz nah am Drehpunkt wird nicht gewischt."],
              weg: `Ausschnitt eines Kreisrings (${p.w}°, Radien ${n(p.ri)} cm und ${n(p.R)} cm)` },
            { id: "b", afb: 2, thema: "kreisteil", einheit: "cm²",
              text: "Berechne den Inhalt der gewischten Fläche. Runde auf ganze cm².",
              wert: A,
              hilfen: [`Berechne den großen und den kleinen Kreisausschnitt mit je ${p.w}° und ziehe sie voneinander ab.`, `A = ${p.w}° : 360° · π · (R² − r²)`],
              weg: `A = ${p.w}°/360° · π · (${n(p.R)}² − ${n(p.ri)}²) ≈ ${z(A, 0)} cm²` },
            { id: "c1", afb: 2, thema: "wachstum", einheit: "%",
              text: `Ein neuer Wischer hat einen ${n(plus)} cm längeren Arm (also 10 % länger), das Gummi beginnt weiterhin ${n(p.ri)} cm vom Drehpunkt. Berechne, um wie viel Prozent die gewischte Fläche größer wird. Runde auf eine Dezimalstelle.`,
              wert: (Aneu / A - 1) * 100,
              hilfen: [`Berechne die neue Fläche mit R = ${n(R2)} cm und vergleiche sie mit b).`, "Neue Fläche geteilt durch alte Fläche ergibt den Wachstumsfaktor."],
              weg: `(${n(R2)}² − ${n(p.ri)}²) : (${n(p.R)}² − ${n(p.ri)}²) ≈ ${z(Aneu / A, 3)} ⇒ etwa ${z((Aneu / A - 1) * 100, 1)} % mehr`,
              fehler: [{ wert: (plus / (p.R - p.ri)) * 100, text: "Das ist, um wie viel das Gummi länger wird. Die Fläche hängt aber von den Quadraten der Radien ab." }] },
            { id: "c2", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Erkläre, warum der Zuwachs mehr als 10 % beträgt, obwohl der Arm nur 10 % länger wird.",
              schritte: [{ frage: "Der wichtigste Grund ist:", optionen: [`Das Gummi wird ${gummiPlus} % länger, deshalb wächst die Fläche um genau ${gummiPlus} %.`, "Der Schwenkwinkel wird beim längeren Arm größer.", "Der neue Streifen liegt ganz außen, wo die Bögen am längsten sind. Die Fläche hängt vom Quadrat der Radien ab."], richtig: 2 }],
              freitext: "Erkläre den Zuwachs in eigenen Worten.",
              hilfen: [`Vergleiche, wie viel Fläche ein ${n(plus)} cm breiter Streifen innen und ganz außen hat.`, "In der Formel steht R², nicht R."],
              weg: "Fläche wächst mit R², der Zuwachs liegt außen" }
          ]
        };
      }
    },
    {
      id: 6, titel: "Konservendose", stationen: [4], pflicht: false, koerper: ["Zylinder"], skizze: "dose",
      varianten: [{ d: 7.3, h: 10.5, eh: 9, ueb: 1 }, { d: 8.4, h: 11.8, eh: 10, ueb: 1.5 }],
      bau: (p) => {
        const r = p.d / 2, O = 2 * PI * r ** 2 + 2 * PI * r * p.h, l = PI * p.d + p.ueb;
        const O2 = 2 * PI * p.d ** 2 + 2 * PI * p.d * (p.h / 2);
        return {
          einleitung: `Eine Konservendose hat den Durchmesser ${n(p.d)} cm und die Höhe ${n(p.h)} cm.`,
          teile: [
            { id: "a", afb: 1, thema: "zylinder", einheit: "cm²",
              text: "Berechne, wie viel Blech für die Dose mindestens benötigt wird. Runde auf eine Dezimalstelle.",
              wert: O,
              hilfen: ["Das Blech bildet Boden, Deckel und Mantel, also die ganze Oberfläche.", "O = 2πr² + 2πrh"],
              weg: `O = 2π · ${n(r)}² + 2π · ${n(r)} · ${n(p.h)} ≈ ${z(O, 1)} cm²` },
            { id: "b1", afb: 2, thema: "kreis", einheit: "cm",
              text: `Das Papieretikett ist ${n(p.eh)} cm hoch und umschließt die Dose vollständig mit ${n(p.ueb)} cm Klebeüberlappung. Bestimme die Länge des Etiketts. Runde auf eine Dezimalstelle.`,
              wert: l,
              hilfen: ["Das Etikett muss einmal ganz um die Dose herumreichen.", "Länge = Umfang der Dose + Überlappung"],
              weg: `π · ${n(p.d)} + ${n(p.ueb)} ≈ ${z(l, 1)} cm` },
            { id: "b2", afb: 2, thema: "zylinder", einheit: "cm²",
              text: "Bestimme den Flächeninhalt des Etiketts. Runde auf eine Dezimalstelle.",
              wert: l * p.eh,
              hilfen: ["Abgewickelt ist das Etikett ein Rechteck.", "Fläche = Länge · Höhe des Etiketts"],
              weg: `${z(l, 2)} · ${n(p.eh)} ≈ ${z(l * p.eh, 1)} cm²` },
            { id: "c1", afb: 2, thema: "zylinder", einheit: "cm²",
              text: "Eine zweite Dose hat den doppelten Radius und die halbe Höhe. Berechne ihre Oberfläche. Runde auf eine Dezimalstelle.",
              wert: O2,
              hilfen: [`Neuer Radius ${n(p.d)} cm, neue Höhe ${n(p.h / 2)} cm.`, "Benutze dieselbe Formel wie in a)."],
              weg: `2π · ${n(p.d)}² + 2π · ${n(p.d)} · ${n(p.h / 2)} ≈ ${z(O2, 1)} cm²` },
            { id: "c2", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Begründe oder widerlege: „Verdoppelt man den Radius einer Dose und halbiert die Höhe, bleibt die Oberfläche gleich.“",
              schritte: [
                { frage: "Die Aussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 1 },
                { frage: "Begründung:", optionen: ["Doppelt und halb gleichen sich aus, weil 2 · ½ = 1 ist.", "Der Mantel bleibt gleich, aber Boden und Deckel werden viermal so groß.", "Die Oberfläche verdoppelt sich genau."], richtig: 1 }
              ],
              freitext: "Begründe mit der Formel, welcher Teil der Oberfläche sich ändert.",
              hilfen: ["Untersuche Mantel und Kreisflächen getrennt.", "Setze 2r und h/2 in 2πrh und in 2πr² ein."],
              weg: "Mantel 2π · 2r · h/2 = 2πrh bleibt, Kreisflächen 8πr² statt 2πr²" }
          ]
        };
      }
    },
    {
      id: 7, titel: "Regentonne", stationen: [5], pflicht: true, koerper: ["Zylinder"], skizze: "tonne",
      varianten: [{ d: 60, h: 90, k: 10, je: 10, h2: 70 }, { d: 56, h: 100, k: 8, je: 12, h2: 80 }],
      bau: (p) => {
        const r = p.d / 2, V = PI * r ** 2 * p.h, weg = (p.k * p.je * 1000) / (PI * r ** 2);
        const r2 = wurzel(V / (p.h2 * PI));
        return {
          einleitung: `Eine zylinderförmige Regentonne hat innen den Durchmesser ${n(p.d)} cm und die Höhe ${n(p.h)} cm.`,
          teile: [
            { id: "a", afb: 1, thema: "zylinder", einheit: "l",
              text: "Berechne, wie viele Liter Wasser die volle Tonne fasst. Runde auf eine Dezimalstelle.",
              wert: V / 1000,
              hilfen: ["V = πr² · h. Rechne in cm, dann erhältst du cm³.", "1 Liter = 1 dm³ = 1000 cm³"],
              weg: `V = π · ${n(r)}² · ${n(p.h)} ≈ ${z(V, 0)} cm³ ≈ ${z(V / 1000, 1)} l`,
              fehler: [{ wert: (PI * p.d ** 2 * p.h) / 1000, text: `In V = πr² · h steht der Radius. Der Durchmesser ist ${n(p.d)} cm.` }, { wert: V, text: "Das ist das Volumen in cm³. Gefragt sind Liter: 1 l = 1000 cm³." }] },
            { id: "b", afb: 2, thema: "zylinder", einheit: "cm",
              text: `Aus der vollen Tonne werden ${p.k} Gießkannen mit je ${p.je} Litern entnommen. Berechne, wie hoch das Wasser danach noch steht. Runde auf eine Dezimalstelle in cm.`,
              wert: p.h - weg,
              hilfen: [`Die entnommenen ${p.k * p.je} Liter bilden selbst einen Zylinder mit derselben Grundfläche.`, `Höhe dieses Zylinders = Volumen : Grundfläche. Ziehe sie von ${n(p.h)} cm ab.`],
              weg: `${z(p.k * p.je * 1000, 0)} : (π · ${n(r)}²) ≈ ${z(weg, 1)} cm ⇒ ${n(p.h)} − ${z(weg, 1)} ≈ ${z(p.h - weg, 1)} cm` },
            { id: "c", afb: 2, thema: "zylinder", einheit: "cm",
              text: `Unter das Fallrohr passt nur eine Tonne mit ${n(p.h2)} cm Höhe. Sie soll genauso viel fassen. Berechne den nötigen Innendurchmesser. Runde auf eine Dezimalstelle in cm.`,
              wert: 2 * r2,
              hilfen: [`Setze das Volumen aus a) in V = πr² · h mit h = ${n(p.h2)} cm ein und stelle nach r um.`, "Am Ende ist nach dem Durchmesser gefragt, nicht nach dem Radius."],
              weg: `π · r² · ${n(p.h2)} = ${z(V, 0)} ⇒ r ≈ ${z(r2, 1)} cm ⇒ d ≈ ${z(2 * r2, 1)} cm` }
          ]
        };
      }
    },
    {
      id: 8, titel: "Springbrunnen", stationen: [2, 3], pflicht: false, koerper: ["Kreisfläche", "Kreisring"], skizze: "brunnen",
      varianten: [{ d: 4, b: 1.5, preis: 45 }, { d: 5, b: 1.2, preis: 52 }],
      bau: (p) => {
        const r = p.d / 2, R = r + p.b, R2 = r + 2 * p.b;
        const W = PI * (R ** 2 - r ** 2), W2 = PI * (R2 ** 2 - r ** 2);
        return {
          einleitung: `Ein runder Springbrunnen hat den Durchmesser ${n(p.d)} m. Um ihn herum führt ein ${n(p.b)} m breiter gepflasterter Weg.`,
          teile: [
            { id: "a", afb: 1, thema: "kreisflaeche", einheit: "m²",
              text: "Berechne die Wasserfläche. Runde auf zwei Dezimalstellen.",
              wert: PI * r ** 2,
              hilfen: ["Der Brunnen ist ein Kreis. Welchen Radius hat er?", "A = π · r²"],
              weg: `A = π · ${n(r)}² ≈ ${z(PI * r ** 2, 2)} m²` },
            { id: "b1", afb: 2, thema: "kreisteil", einheit: "m²",
              text: "Berechne die Fläche des Weges. Runde auf zwei Dezimalstellen.",
              wert: W,
              hilfen: ["Der Weg ist ein Kreisring. Der äußere Radius ist Brunnenradius plus Wegbreite.", "Ringfläche = großer Kreis minus kleiner Kreis"],
              weg: `π · (${n(R)}² − ${n(r)}²) ≈ ${z(W, 2)} m²` },
            { id: "b2", afb: 2, thema: "kreisteil", einheit: "€",
              text: `Berechne die Kosten für das Pflaster, wenn ein m² ${p.preis} € kostet. Runde auf ganze Euro.`,
              wert: W * p.preis,
              hilfen: ["Du brauchst die Wegfläche aus dem vorigen Teil.", "Kosten = Fläche · Preis pro m²"],
              weg: `${z(W, 2)} · ${p.preis} € ≈ ${z(W * p.preis, 0)} €` },
            { id: "c1", afb: 2, thema: "kreisteil", einheit: "m²",
              text: `Der Weg wird doppelt so breit (${n(2 * p.b)} m). Berechne die neue Wegfläche. Runde auf zwei Dezimalstellen.`,
              wert: W2,
              hilfen: [`Der äußere Radius ändert sich, der innere bleibt ${n(r)} m.`, "Ringfläche = π · (R² − r²)"],
              weg: `π · (${n(R2)}² − ${n(r)}²) ≈ ${z(W2, 2)} m²` },
            { id: "c2", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Begründe oder widerlege: „Wenn man den Weg doppelt so breit macht, braucht man doppelt so viel Pflaster.“",
              schritte: [
                { frage: "Die Aussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 1 },
                { frage: "Begründung:", optionen: [`Man braucht etwa das ${z(W2 / W, 1)}-Fache, weil der äußere Rand länger wird und die Fläche stärker wächst als die Breite.`, "Man braucht genau das Doppelte, weil die Breite doppelt so groß ist.", "Man braucht genau das Vierfache, weil Flächen immer quadratisch wachsen."], richtig: 0 }
              ],
              freitext: "Begründe in eigenen Worten.",
              hilfen: ["Vergleiche deine Ergebnisse aus b) und d).", "Teile die neue Wegfläche durch die alte."],
              weg: `${z(W2, 2)} : ${z(W, 2)} ≈ ${z(W2 / W, 1)} ⇒ widerlegt` }
          ]
        };
      }
    },
    {
      id: 9, titel: "Pyramidenzelt", stationen: [6], pflicht: false, koerper: ["Pyramide"], skizze: "zelt",
      varianten: [{ a: 2.4, h: 1.8, zu: 10 }, { a: 2.0, h: 1.6, zu: 12 }],
      bau: (p) => {
        const hs = wurzel(p.h ** 2 + (p.a / 2) ** 2), hsXL = wurzel((2 * p.h) ** 2 + (p.a / 2) ** 2);
        const M = 2 * p.a * hs, stoff = M + p.a ** 2, f = 1 + p.zu / 100;
        return {
          einleitung: `Ein Zelt hat die Form einer quadratischen Pyramide mit der Grundkante ${n(p.a)} m und der Höhe ${n(p.h)} m.`,
          teile: [
            { id: "a", afb: 1, thema: "pythagoras", einheit: "m",
              text: "Berechne die Höhe einer dreieckigen Seitenfläche. Runde auf zwei Dezimalstellen.",
              wert: hs,
              hilfen: ["Zeichne das Dreieck aus Pyramidenhöhe, halber Grundkante und Seitenhöhe.", "Die Seitenhöhe ist in diesem Dreieck die Hypotenuse."],
              weg: `hₛ = √(${n(p.h)}² + ${n(p.a / 2)}²) ≈ ${z(hs, 2)} m` },
            { id: "b1", afb: 2, thema: "pyramide", einheit: "m²",
              text: "Berechne die Fläche der vier Seitenwände und des Zeltbodens zusammen (noch ohne Zuschlag). Runde auf zwei Dezimalstellen.",
              wert: stoff,
              hilfen: [`Jede Seitenwand ist ein Dreieck mit der Grundseite ${n(p.a)} m und der Höhe aus a).`, "Der Boden ist ein Quadrat."],
              weg: `4 · ½ · ${n(p.a)} · ${z(hs, 3)} + ${n(p.a)}² ≈ ${z(M, 2)} + ${z(p.a ** 2, 2)} = ${z(stoff, 2)} m²` },
            { id: "b2", afb: 2, thema: "prozent", einheit: "m²",
              text: `Für Nähte und Verschnitt kommen ${p.zu} % dazu. Berechne, wie viel Stoff nötig ist. Runde auf eine Dezimalstelle.`,
              wert: stoff * f,
              hilfen: [`${p.zu} % mehr bedeutet: ${100 + p.zu} % des Grundwerts.`, `Multipliziere mit ${n(f)}.`],
              weg: `${z(stoff, 2)} · ${n(f)} ≈ ${z(stoff * f, 1)} m²` },
            { id: "c1", afb: 2, thema: "pythagoras", einheit: "m",
              text: "Ein Hersteller wirbt: „Unser Modell XL ist bei gleicher Grundfläche doppelt so hoch, braucht für die Seitenwände aber nicht doppelt so viel Stoff.“ Berechne die Seitenhöhe des Modells XL. Runde auf zwei Dezimalstellen.",
              wert: hsXL,
              hilfen: [`Die Grundkante bleibt ${n(p.a)} m, die Höhe ist jetzt ${n(2 * p.h)} m.`, "Gleiches Dreieck wie in a), nur mit der neuen Höhe."],
              weg: `hₛ,XL = √(${n(2 * p.h)}² + ${n(p.a / 2)}²) ≈ ${z(hsXL, 2)} m` },
            { id: "c2", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Überprüfe die Werbeaussage.",
              schritte: [
                { frage: "Die Werbeaussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 0 },
                { frage: "Begründung:", optionen: [`Die Seitenhöhe wächst nur auf etwa das ${z(hsXL / hs, 2)}-Fache, weil die halbe Grundkante gleich bleibt. Die Seitenwände wachsen im selben Verhältnis.`, "Die Seitenwände hängen nur von der Grundkante ab, nicht von der Höhe.", "Bei doppelter Höhe verdoppelt sich auch die Seitenhöhe genau."], richtig: 0 }
              ],
              freitext: "Begründe mit deinen Rechenergebnissen.",
              hilfen: ["Teile die Seitenhöhe aus d) durch die aus a).", "Die Fläche einer Seitenwand ist proportional zu ihrer Höhe."],
              weg: `${z(hsXL, 2)} : ${z(hs, 2)} ≈ ${z(hsXL / hs, 2)} < 2 ⇒ Aussage stimmt` }
          ]
        };
      }
    },
    {
      id: 10, titel: "Schultüte", stationen: [3, 6], pflicht: true, koerper: ["Kegel"], skizze: "schultuete",
      varianten: [{ d: 20, s: 70 }, { d: 22, s: 75 }],
      bau: (p) => {
        const r = p.d / 2, M = PI * r * p.s, alpha = (360 * r) / p.s, h = wurzel(p.s ** 2 - r ** 2);
        return {
          einleitung: `Eine Schultüte ist ein Kegel mit dem Öffnungsdurchmesser ${n(p.d)} cm und der Mantellinie s = ${n(p.s)} cm.`,
          teile: [
            { id: "a", afb: 1, thema: "kegel", einheit: "cm²",
              text: "Berechne, wie viel Pappe für den Mantel benötigt wird. Runde auf ganze cm².",
              wert: M,
              hilfen: ["Die Mantelfläche eines Kegels hängt vom Radius und der Mantellinie ab.", "M = π · r · s"],
              weg: `M = π · ${n(r)} · ${n(p.s)} ≈ ${z(M, 0)} cm²` },
            { id: "b", afb: 2, thema: "kreisteil", einheit: "°",
              text: `Der Mantel wird aus einem Kreisausschnitt mit dem Radius ${n(p.s)} cm geschnitten. Berechne den Mittelpunktswinkel. Runde auf eine Dezimalstelle.`,
              wert: alpha,
              hilfen: ["Der Bogen des Kreisausschnitts wird zum Rand der Öffnung.", `Setze die Bogenlänge α : 360° · 2π · ${n(p.s)} gleich dem Umfang der Öffnung.`],
              weg: `α/360° · 2π · ${n(p.s)} = 2π · ${n(r)} ⇒ α ≈ ${z(alpha, 1)}°` },
            { id: "c1", afb: 2, thema: "pythagoras", einheit: "cm",
              text: "Berechne die Höhe der Schultüte. Runde auf eine Dezimalstelle.",
              wert: h,
              hilfen: ["Höhe, Radius und Mantellinie bilden ein rechtwinkliges Dreieck.", "Die Mantellinie ist die Hypotenuse."],
              weg: `h = √(${n(p.s)}² − ${n(r)}²) ≈ ${z(h, 1)} cm` },
            { id: "c2", afb: 2, thema: "pythagoras", typ: "auswahl",
              text: "Erkläre, warum die Höhe nur wenig kleiner ist als s.",
              schritte: [{ frage: "Der Grund ist:", optionen: ["Die Höhe eines Kegels ist immer fast so lang wie die Mantellinie.", "Der Radius ist im Vergleich zu s sehr klein. Die Mantellinie steht fast senkrecht, und s² − r² ist kaum kleiner als s².", "Die Schultüte hat keinen Boden."], richtig: 1 }],
              freitext: "Erkläre in eigenen Worten.",
              hilfen: ["Stell dir eine sehr breite, flache Tüte vor. Wie wäre es dann?", `Vergleiche ${n(p.s)}² mit ${n(r)}².`],
              weg: "r ≪ s ⇒ h ≈ s" }
          ]
        };
      }
    },
    {
      id: 11, titel: "Eiswaffel", stationen: [7], pflicht: false, koerper: ["Kegel"], skizze: "waffel",
      varianten: [{ d: 5, h: 12 }, { d: 4.6, h: 11 }],
      bau: (p) => {
        const r = p.d / 2, V = (PI * r ** 2 * p.h) / 3, eis = (PI * (r / 2) ** 2 * (p.h / 2)) / 3, x = p.h * kubikwurzel(0.5);
        return {
          einleitung: `Eine Eiswaffel ist innen ein Kegel mit dem Durchmesser ${n(p.d)} cm und der Höhe ${n(p.h)} cm.`,
          teile: [
            { id: "a", afb: 1, thema: "kegel", einheit: "cm³",
              text: "Berechne das Volumen der Waffel. Runde auf eine Dezimalstelle.",
              wert: V,
              hilfen: ["Ein Kegel hat ein Drittel des Volumens eines Zylinders mit gleicher Grundfläche und Höhe.", "V = ⅓ · π · r² · h"],
              weg: `V = ⅓ · π · ${n(r)}² · ${n(p.h)} ≈ ${z(V, 1)} cm³`,
              fehler: [{ wert: PI * r ** 2 * p.h, text: "Das ist das Volumen eines Zylinders. Ein Kegel fasst nur ein Drittel davon." }] },
            { id: "b1", afb: 2, thema: "kegel", einheit: "cm³",
              text: "Die Waffel ist nur bis zur halben Höhe mit Eis gefüllt. Berechne die Eismenge. Runde auf zwei Dezimalstellen.",
              wert: eis,
              hilfen: ["Das Eis bildet selbst einen kleinen Kegel mit der Spitze unten.", "Bei halber Höhe ist auch der Radius nur halb so groß."],
              weg: `V = ⅓ · π · ${n(r / 2)}² · ${n(p.h / 2)} ≈ ${z(eis, 2)} cm³` },
            { id: "b2", afb: 2, thema: "wachstum", einheit: "%",
              text: "Gib an, welcher Anteil der Waffel gefüllt ist. Gib den Anteil in Prozent an und runde auf eine Dezimalstelle.",
              wert: (eis / V) * 100,
              hilfen: ["Anteil = Eismenge : Volumen der ganzen Waffel.", "Multipliziere mit 100, um Prozent zu erhalten."],
              weg: `${z(eis, 2)} : ${z(V, 2)} = (½)³ = ⅛ = 12,5 %` },
            { id: "c1", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Mia sagt: „Halbe Höhe heißt halb voll.“ Beurteile die Aussage.",
              schritte: [
                { frage: "Mias Aussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 1 },
                { frage: "Begründung:", optionen: ["Das Volumen ist proportional zur Höhe, also ist halbe Höhe halb voll.", "Mit der Höhe schrumpft auch der Radius. Das Volumen wächst deshalb mit der dritten Potenz der Füllhöhe.", "Der obere Teil der Waffel ist schmaler als der untere."], richtig: 1 }
              ],
              freitext: "Erkläre Mia in eigenen Worten, warum das nicht stimmt.",
              hilfen: ["Vergleiche mit deinem Ergebnis aus c).", "Wo ist die Waffel breiter: unten an der Spitze oder oben am Rand?"],
              weg: "Mia irrt, V ~ x³" },
            { id: "c2", afb: 3, thema: "wachstum", einheit: "cm",
              text: "Bestimme, bis zu welcher Höhe die Waffel gefüllt sein muss, damit sie wirklich halb voll ist. Runde auf eine Dezimalstelle.",
              wert: x,
              hilfen: [`Bei der Füllhöhe x ist das Volumen (x : ${n(p.h)})³ · V.`, `Setze (x : ${n(p.h)})³ = ½ und ziehe die dritte Wurzel.`],
              weg: `x = ${n(p.h)} · ∛0,5 ≈ ${z(x, 1)} cm`,
              fehler: [{ wert: p.h / 2, text: "Prüfe mit c): Bei halber Höhe ist die Waffel nur zu 12,5 % gefüllt, nicht halb voll." }] }
          ]
        };
      }
    },
    {
      id: 12, titel: "Louvre-Pyramide", stationen: [6, 7], pflicht: true, koerper: ["Pyramide"], skizze: "louvre",
      varianten: [
        { titel: "Louvre-Pyramide", einl: "Die Glaspyramide vor dem Louvre in Paris hat eine quadratische Grundfläche mit etwa 35 m Seitenlänge und ist 21,6 m hoch.", a: 35, h: 21.6, wand: "Glasfläche" },
        { titel: "Cheops-Pyramide", einl: "Die Cheops-Pyramide in Ägypten hatte ursprünglich eine quadratische Grundfläche mit etwa 230 m Seitenlänge und war 146,6 m hoch.", a: 230, h: 146.6, wand: "Fläche" }
      ],
      bau: (p) => {
        const V = (p.a ** 2 * p.h) / 3, hs = wurzel(p.h ** 2 + (p.a / 2) ** 2), M = 2 * p.a * hs;
        return {
          titel: p.titel,
          einleitung: p.einl,
          teile: [
            { id: "a", afb: 1, thema: "pyramide", einheit: "m³",
              text: "Berechne das Volumen der Pyramide. Runde auf ganze m³.",
              wert: V,
              hilfen: ["V = ⅓ · G · h", "Die Grundfläche ist ein Quadrat."],
              weg: `V = ⅓ · ${n(p.a)}² · ${n(p.h)} ≈ ${z(V, 0)} m³` },
            { id: "b1", afb: 2, thema: "pythagoras", einheit: "m",
              text: "Berechne zuerst die Höhe einer Seitenfläche. Runde auf zwei Dezimalstellen.",
              wert: hs,
              hilfen: ["Pyramidenhöhe, halbe Grundkante und Seitenhöhe bilden ein rechtwinkliges Dreieck.", "Die Seitenhöhe ist die Hypotenuse."],
              weg: `hₛ = √(${n(p.h)}² + ${n(p.a / 2)}²) ≈ ${z(hs, 2)} m` },
            { id: "b2", afb: 2, thema: "pyramide", einheit: "m²",
              text: `Berechne die ${p.wand} der vier Seitenwände. Runde auf ganze m².`,
              wert: M,
              hilfen: ["Jede Seitenwand ist ein Dreieck.", "M = 4 · ½ · a · hₛ"],
              weg: `M = 4 · ½ · ${n(p.a)} · ${z(hs, 2)} ≈ ${z(M, 0)} m²`,
              fehler: [{ wert: 2 * p.a * p.h, text: "Für die Seitenflächen brauchst du die Seitenhöhe hₛ aus b), nicht die Pyramidenhöhe." }] },
            { id: "c", afb: 2, thema: "pyramide", einheit: "m",
              text: "Bestimme die Kantenlänge eines Würfels mit demselben Volumen. Runde auf eine Dezimalstelle.",
              wert: kubikwurzel(V),
              hilfen: ["Ein Würfel hat das Volumen a³.", "Ziehe aus dem Volumen die dritte Wurzel."],
              weg: `a = ∛${z(V, 0)} ≈ ${z(kubikwurzel(V), 1)} m` }
          ]
        };
      }
    },
    {
      id: 13, titel: "Kugelstoßen", stationen: [8], pflicht: true, koerper: ["Kugel"], skizze: "kugel",
      varianten: [{ wer: "der Frauen", masse: 4, d: 11, dichte: 7.2 }, { wer: "der Männer", masse: 7.26, d: 13, dichte: 7.2 }],
      bau: (p) => {
        const r = p.d / 2, V = (4 / 3) * PI * r ** 3, V2 = (p.masse * 1000) / p.dichte, r2 = kubikwurzel((3 * V2) / (4 * PI));
        return {
          einleitung: `Beim Kugelstoßen ${p.wer} wird eine Kugel mit ${n(p.masse)} kg Masse benutzt. Eine Trainingskugel aus Gusseisen (1 cm³ wiegt ${n(p.dichte)} g) hat den Durchmesser ${n(p.d)} cm.`,
          teile: [
            { id: "a", afb: 1, thema: "kugel", einheit: "cm³",
              text: "Berechne das Volumen der Trainingskugel. Runde auf eine Dezimalstelle.",
              wert: V,
              hilfen: ["V = 4⁄3 · π · r³", "Nimm den Radius, nicht den Durchmesser."],
              weg: `V = 4/3 · π · ${n(r)}³ ≈ ${z(V, 1)} cm³`,
              fehler: [{ wert: (4 / 3) * PI * p.d ** 3, text: `In der Formel steht der Radius. Nimm r = ${n(r)} cm.` }] },
            { id: "b", afb: 2, thema: "einheiten", einheit: "kg",
              text: "Berechne die Masse der Trainingskugel. Runde auf zwei Dezimalstellen in kg.",
              wert: (V * p.dichte) / 1000,
              hilfen: [`Jeder cm³ wiegt ${n(p.dichte)} g.`, "1 kg = 1000 g"],
              weg: `${z(V, 1)} · ${n(p.dichte)} g ≈ ${z(V * p.dichte, 0)} g ≈ ${z((V * p.dichte) / 1000, 2)} kg`,
              fehler: [{ wert: V * p.dichte, text: "Das ist die Masse in Gramm. Gefragt ist kg: 1 kg = 1000 g." }] },
            { id: "c", afb: 2, thema: "kugel", einheit: "cm",
              text: `Bestimme den Durchmesser, den eine Gusseisenkugel mit genau ${n(p.masse)} kg haben muss. Runde auf eine Dezimalstelle in cm.`,
              wert: 2 * r2,
              hilfen: [`Rechne zuerst aus, welches Volumen ${n(p.masse * 1000)} g Gusseisen haben.`, "Stelle V = 4⁄3 · π · r³ nach r um. Am Ende brauchst du den Durchmesser."],
              weg: `V = ${n(p.masse * 1000)} : ${n(p.dichte)} ≈ ${z(V2, 1)} cm³; r = ∛(3V : 4π) ≈ ${z(r2, 2)} cm; d ≈ ${z(2 * r2, 1)} cm` }
          ]
        };
      }
    },
    {
      id: 14, titel: "Discokugel", stationen: [9], pflicht: false, koerper: ["Kugel"], skizze: "disco",
      varianten: [{ d: 30, fuge: 10 }, { d: 40, fuge: 15 }],
      bau: (p) => {
        const r = p.d / 2, O = 4 * PI * r ** 2, f = 1 - p.fuge / 100, anz = O * f, anz2 = 4 * PI * p.d ** 2 * f;
        const hundert = (x) => Math.round(x / 100) * 100;
        return {
          einleitung: `Eine Discokugel hat den Durchmesser ${n(p.d)} cm. Sie wird mit quadratischen Spiegelplättchen mit 1 cm Seitenlänge beklebt. Etwa ${p.fuge} % der Oberfläche bleiben als Fugen frei.`,
          teile: [
            { id: "a", afb: 1, thema: "kugel", einheit: "cm²",
              text: "Berechne den Oberflächeninhalt der Kugel. Runde auf eine Dezimalstelle.",
              wert: O,
              hilfen: ["O = 4πr²", "Der Radius ist halb so groß wie der Durchmesser."],
              weg: `O = 4π · ${n(r)}² ≈ ${z(O, 1)} cm²` },
            { id: "b", afb: 2, thema: "prozent", einheit: "Plättchen", abs: 50,
              text: "Berechne, wie viele Plättchen man ungefähr braucht. Runde auf ganze Hundert.",
              wert: anz,
              hilfen: [`Nur ${100 - p.fuge} % der Oberfläche werden beklebt.`, "Ein Plättchen bedeckt genau 1 cm²."],
              weg: `${n(f)} · ${z(O, 1)} ≈ ${z(anz, 0)} ⇒ etwa ${z(anz, -2)} Plättchen`,
              fehler: [{ wert: hundert(O), text: `Das ist die ganze Oberfläche. ${p.fuge} % bleiben als Fugen frei.` }] },
            { id: "c1", afb: 2, thema: "kugel", einheit: "Plättchen", abs: 250,
              text: `Berechne, wie viele Plättchen man ungefähr für eine Discokugel mit doppeltem Durchmesser (${n(2 * p.d)} cm) braucht. Runde auf ganze Hundert.`,
              wert: anz2,
              hilfen: [`Rechne wie in a) und b), jetzt mit r = ${n(p.d)} cm.`, `Ziehe wieder ${p.fuge} % für die Fugen ab.`],
              weg: `${n(f)} · 4π · ${n(p.d)}² ≈ ${z(anz2, 0)} ⇒ etwa ${z(anz2, -2)} (≈ 4 · ${z(anz, -2)})`,
              fehler: [{ wert: 2 * hundert(anz), text: `Bei doppeltem Durchmesser wächst die Oberfläche nicht auf das Doppelte. Rechne mit r = ${n(p.d)} cm nach.` }] },
            { id: "c2", afb: 3, thema: "wachstum", typ: "auswahl",
              text: "Begründe oder widerlege: „Für eine Discokugel mit doppeltem Durchmesser braucht man doppelt so viele Plättchen.“",
              schritte: [
                { frage: "Die Aussage …", optionen: ["… stimmt.", "… stimmt nicht."], richtig: 1 },
                { frage: "Begründung:", optionen: ["Man braucht achtmal so viele, weil das Volumen achtmal so groß wird.", "Man braucht doppelt so viele, weil der Durchmesser doppelt so groß ist.", "Man braucht viermal so viele, weil die Oberfläche mit dem Quadrat des Radius wächst."], richtig: 2 }
              ],
              freitext: "Begründe mit der Formel für die Oberfläche.",
              hilfen: ["Vergleiche deine Ergebnisse aus b) und c).", "Setze 2r in O = 4πr² ein."],
              weg: "O ~ r² ⇒ viermal so viele" }
          ]
        };
      }
    },
    {
      id: 15, titel: "Flüssiggastank", stationen: [10], pflicht: true, koerper: ["Zylinder", "Kugel"], skizze: "tank",
      varianten: [{ L: 4.0, d: 1.2, fuell: 85 }, { L: 5.0, d: 1.4, fuell: 80 }],
      bau: (p) => {
        const r = p.d / 2, Lz = p.L - p.d, Vz = PI * r ** 2 * Lz, Vk = (4 / 3) * PI * r ** 3, V = Vz + Vk;
        const O = 2 * PI * r * Lz + 4 * PI * r ** 2, rK = kubikwurzel((3 * V) / (4 * PI)), OK = 4 * PI * rK ** 2;
        const q = p.fuell / 100;
        return {
          einleitung: `Ein Flüssiggastank besteht aus einem Zylinder mit zwei angesetzten Halbkugeln. Er ist insgesamt ${z(p.L, 1)} m lang und hat den Durchmesser ${n(p.d)} m.`,
          teile: [
            { id: "a1", afb: 1, thema: "zylinder", einheit: "m³",
              text: "Berechne das Volumen des zylinderförmigen Mittelteils. Runde auf zwei Dezimalstellen.",
              wert: Vz,
              hilfen: ["Die beiden Halbkugeln stecken in der Gesamtlänge. Wie lang ist der Zylinder allein?", "Jede Halbkugel ist so lang wie der Radius."],
              weg: `Länge ${z(p.L, 1)} − ${n(p.d)} = ${n(Lz)} m; π · ${n(r)}² · ${n(Lz)} ≈ ${z(Vz, 2)} m³` },
            { id: "a2", afb: 2, thema: "kugel", einheit: "m³",
              text: "Berechne das Volumen des ganzen Tanks. Runde auf zwei Dezimalstellen.",
              wert: V,
              hilfen: ["Zwei Halbkugeln ergeben zusammen eine ganze Kugel.", "V = 4⁄3 · π · r³, dazu das Zylindervolumen."],
              weg: `${z(Vz, 3)} + ${z(Vk, 3)} ≈ ${z(V, 2)} m³`,
              fehler: [{ wert: Vz + Vk / 2, text: "Der Tank hat an jedem Ende eine Halbkugel. Zwei Halbkugeln ergeben eine ganze Kugel." }, { wert: PI * r ** 2 * p.L + Vk, text: `Die Halbkugeln stecken in den ${z(p.L, 1)} m Gesamtlänge. Der Zylinder allein ist kürzer.` }] },
            { id: "b", afb: 1, thema: "einheiten", einheit: "l",
              text: `Aus Sicherheitsgründen darf der Tank nur zu ${p.fuell} % gefüllt werden. Berechne, wie viele Liter höchstens eingefüllt werden dürfen. Runde auf ganze Liter.`,
              wert: V * q * 1000,
              hilfen: ["1 m³ = 1000 Liter", `${p.fuell} % von einem Wert: mit ${n(q)} multiplizieren.`],
              weg: `${n(q)} · ${z(V * 1000, 1)} l ≈ ${z(V * q * 1000, 0)} l` },
            { id: "c1", afb: 2, thema: "zylinder", einheit: "m²",
              text: "Berechne die Oberfläche des Zylindertanks. Runde auf zwei Dezimalstellen.",
              wert: O,
              hilfen: ["Die Hülle besteht aus dem Zylindermantel und den zwei Halbkugeln. Boden und Deckel gibt es nicht.", "Mantel 2πrh, die beiden Halbkugeln zusammen 4πr²."],
              weg: `2π · ${n(r)} · ${n(Lz)} + 4π · ${n(r)}² ≈ ${z(O, 2)} m²` },
            { id: "c2", afb: 2, thema: "kugel", einheit: "m",
              text: "Ein Hersteller bietet einen kugelförmigen Tank mit gleichem Volumen an. Berechne seinen Radius. Runde auf zwei Dezimalstellen.",
              wert: rK,
              hilfen: ["Setze das Volumen aus b) in V = 4⁄3 · π · r³ ein.", "Stelle nach r³ um und ziehe die dritte Wurzel."],
              weg: `r = ∛(3 · ${z(V, 2)} : 4π) ≈ ${z(rK, 2)} m` },
            { id: "c3", afb: 1, thema: "kugel", einheit: "m²",
              text: "Berechne die Oberfläche des Kugeltanks. Runde auf zwei Dezimalstellen.",
              wert: OK,
              auch: [4 * PI * (Math.round(rK * 100) / 100) ** 2], // mit dem gerundeten Radius aus e) gerechnet
              hilfen: ["O = 4πr²", "Rechne am besten mit dem ungerundeten Radius weiter."],
              weg: `O = 4π · ${z(rK, 2)}² ≈ ${z(OK, 2)} m²` },
            { id: "c4", afb: 3, thema: "kugel", typ: "auswahl",
              text: "Untersuche, welcher Tank weniger Material für die Außenhülle braucht, und nenne einen Grund, warum trotzdem oft liegende Zylindertanks verwendet werden.",
              schritte: [
                { frage: "Weniger Material braucht …", optionen: ["… der Zylindertank.", "… der Kugeltank.", "Beide brauchen gleich viel."], richtig: 1 },
                { frage: "Ein Grund für den Zylindertank:", optionen: ["Er fasst bei gleicher Außenhülle mehr Gas.", "Er ist flacher, passt besser auf ein Grundstück und lässt sich leichter transportieren und lagern.", "Er braucht weniger Material als die Kugel."], richtig: 1 }
              ],
              freitext: "Schreibe, welcher Tank weniger Material braucht, und nenne einen Grund für den Zylindertank.",
              hilfen: ["Vergleiche deine Ergebnisse aus d) und f).", "Denke an den Lkw, der den Tank anliefert, und an den Platz im Garten."],
              weg: `Kugel ≈ ${z(OK, 2)} m² < ${z(O, 2)} m²; Zylinder flacher, leichter zu transportieren` }
          ]
        };
      }
    },
    {
      id: 16, titel: "Litfaßsäule (offene Aufgabe)", stationen: [4], pflicht: false, koerper: ["Zylinder"], skizze: "litfass", offen: true,
      varianten: [{ preis: 18, wochen: 2 }],
      bau: (p) => ({
        einleitung: "Eine Litfaßsäule ist ein Zylinder, auf dessen Mantel Plakate geklebt werden. Die Maße sind nicht angegeben: Du triffst eigene Annahmen. Neben der Säule steht eine 1,75 m große Person.",
        teile: [
          { id: "a", afb: 2, thema: "modellieren", typ: "schaetzung", einheit: "m", bereich: [2, 3.5], wert: 2.7,
            text: "Schätze mithilfe der Person in der Skizze, wie hoch der beklebbare (helle) Teil der Säule ist. Gib deine Annahme in Metern an.",
            hilfen: ["Die Person ist 1,75 m groß. Wie oft passt sie ungefähr in den hellen Bereich?", "Stell dir die Person mehrmals übereinander vor und schätze den Rest."],
            weg: "Realistisch sind etwa 2,5 m bis 3 m, z. B. 2,7 m." },
          { id: "b", afb: 2, thema: "modellieren", typ: "schaetzung", einheit: "m", bereich: [1, 1.8], wert: 1.3,
            text: "Schätze ebenso den Durchmesser der Säule. Gib deine Annahme in Metern an.",
            hilfen: ["Vergleiche die Breite der Säule mit der Größe der Person.", "Wie viele Personen müssten sich ungefähr an den Händen fassen, um die Säule zu umarmen?"],
            weg: "Realistisch sind etwa 1,2 m bis 1,4 m, z. B. 1,3 m." },
          { id: "c", afb: 2, thema: "zylinder", einheit: "m²",
            text: "Berechne mit deinen Annahmen die Fläche, auf die Plakate geklebt werden können. Runde auf eine Dezimalstelle.",
            wertAus: (b) => PI * b.b * b.a,
            hilfen: ["Die Plakate kleben auf dem Mantel eines Zylinders.", "M = π · d · h"],
            weg: (b) => `M = π · ${n(b.b)} · ${n(b.a)} ≈ ${z(PI * b.b * b.a, 1)} m²` },
          { id: "d", afb: 2, thema: "prozent", einheit: "€",
            text: `Eine Werbefirma verlangt ${p.preis} € pro m² Plakatfläche und Woche. Berechne mit deinem Ergebnis aus c), was ${p.wochen} Wochen Werbung auf der ganzen Säule kosten. Runde auf ganze Euro.`,
            wertAus: (b) => b.c * p.preis * p.wochen,
            hilfen: [`Zuerst die Kosten für eine Woche: Fläche · ${p.preis} €.`, `Dann mal ${p.wochen} für ${p.wochen} Wochen.`],
            weg: (b) => `${z(b.c, 1)} · ${p.preis} € · ${p.wochen} ≈ ${z(b.c * p.preis * p.wochen, 0)} €` },
          { id: "e", afb: 3, thema: "modellieren", typ: "auswahl",
            text: "Bewerte dein Modell.",
            schritte: [{ frage: "Die wirklich beklebte Fläche ist vermutlich …", optionen: ["… etwas kleiner als berechnet, weil Sockel, Kappe und Lücken zwischen den Plakaten nicht beklebt werden.", "… genau so groß, weil die Formel exakt ist.", "… deutlich größer, weil die Säule auch innen beklebt wird."], richtig: 0 }],
            freitext: "Nenne eine Annahme, die du getroffen hast, und wie sie dein Ergebnis beeinflusst.",
            hilfen: ["Was ist an einer echten Litfaßsäule anders als an einem glatten Zylinder?", "Welche Maße hast du nur geschätzt? Was passiert, wenn du dich um 20 cm verschätzt hast?"],
            weg: "Modell: glatter Zylindermantel. In Wirklichkeit ist die Fläche etwas kleiner. Schätzfehler bei d und h wirken sich direkt auf das Ergebnis aus." }
        ]
      })
    }
  ];

  // Wiederholungskarten: Nach zwei verfehlten Teilaufgaben zum selben Thema erscheint die Karte.
  const WIEDERHOLUNG = {
    kreis: {
      name: "Kreisumfang", formel: true,
      merke: "u = 2πr = πd",
      tipps: ["Achte darauf, ob der Radius oder der Durchmesser gegeben ist.", "Strecke pro Umdrehung eines Rades = Umfang.", "Einheiten zuerst angleichen, z. B. km in cm."],
      buch: "Wiederhole den Kreisumfang und rechne zwei Aufgaben zur Station 1."
    },
    kreisflaeche: {
      name: "Kreisfläche", formel: true,
      merke: "A = πr²",
      tipps: ["In der Formel steht der Radius, nicht der Durchmesser.", "Erst quadrieren, dann mit π multiplizieren.", "Kreisring: großer Kreis minus kleiner Kreis."],
      buch: "Wiederhole die Kreisfläche und rechne zwei Aufgaben zur Station 2."
    },
    kreisteil: {
      name: "Kreisausschnitt, Bogen und Kreisring", formel: true,
      merke: "Bogen b = α : 360° · 2πr | Ausschnitt A = α : 360° · πr² | Ring A = π(R² − r²)",
      tipps: ["α : 360° ist der Anteil am ganzen Kreis.", "Beim Kreisring zuerst quadrieren, dann subtrahieren: R² − r² ist nicht (R − r)².", "Mantel eines Kegels: Der Bogen wird zum Umfang der Öffnung."],
      buch: "Wiederhole Kreisausschnitt und Kreisbogen und rechne zwei Aufgaben zur Station 3."
    },
    zylinder: {
      name: "Zylinder", formel: true,
      merke: "V = πr² · h | M = 2πr · h | O = 2πr² + 2πrh",
      tipps: ["1 l = 1 dm³ = 1000 cm³", "Ist nach der Höhe oder dem Radius gefragt, stelle V = πr²h um.", "Oberfläche = zwei Kreise und ein Rechteck als Mantel."],
      buch: "Wiederhole Oberfläche und Volumen des Zylinders (Stationen 4 und 5)."
    },
    kegel: {
      name: "Kegel", formel: true,
      merke: "V = ⅓πr² · h | M = πr · s | O = πr² + πrs | s² = r² + h²",
      tipps: ["Das Drittel beim Volumen nicht vergessen.", "Mantelfläche braucht s, Volumen braucht h.", "Halbe Höhe eines Kegels: auch der Radius halbiert sich."],
      buch: "Wiederhole Mantel und Volumen des Kegels (Stationen 6 und 7)."
    },
    pyramide: {
      name: "Pyramide", formel: true,
      merke: "V = ⅓ · G · h | M = Summe der vier Seitendreiecke | quadratische Grundfläche: M = 2 · a · hₛ",
      tipps: ["Für die Seitenflächen brauchst du die Seitenhöhe hₛ, nicht die Pyramidenhöhe h.", "hₛ² = h² + (a/2)²", "Das Drittel beim Volumen nicht vergessen."],
      buch: "Wiederhole Oberfläche und Volumen der Pyramide (Stationen 6 und 7)."
    },
    kugel: {
      name: "Kugel", formel: true,
      merke: "V = 4⁄3 · πr³ | O = 4πr²",
      tipps: ["Zuerst den Radius bestimmen.", "Radius aus dem Volumen: r = ∛(3V : 4π)", "Zwei Halbkugeln ergeben eine ganze Kugel."],
      buch: "Wiederhole Volumen und Oberfläche der Kugel (Stationen 8 und 9)."
    },
    pythagoras: {
      name: "Satz des Pythagoras", formel: false,
      merke: "Im rechtwinkligen Dreieck gilt a² + b² = c². c ist die Hypotenuse gegenüber dem rechten Winkel.",
      tipps: ["In Pyramide und Kegel steckt der rechte Winkel zwischen Höhe und Grundfläche.", "Kathete gesucht? Dann c² − a² rechnen.", "Zeichne das Dreieck einzeln heraus."],
      buch: "Wiederhole den Satz des Pythagoras (Kl. 9) und rechne zwei Übungsaufgaben."
    },
    wachstum: {
      name: "Vergrößern: Längen, Flächen, Volumen", formel: false,
      merke: "Werden alle Längen mit k multipliziert, wachsen Flächen mit k² und Volumen mit k³.",
      tipps: ["Doppelter Radius: viermal so viel Fläche, achtmal so viel Volumen.", "Ändert sich nur eine Länge, rechne lieber beide Fälle konkret aus.", "Prozentvergleich: neu : alt − 1"],
      buch: "Rechne ein Beispiel: Quadrat mit Seite 1 und 2, Würfel mit Kante 1 und 2. Vergleiche Fläche und Volumen."
    },
    prozent: {
      name: "Prozent und Vergleiche", formel: false,
      merke: "Prozentsatz = Prozentwert : Grundwert · 100 | 10 % mehr = mal 1,1",
      tipps: ["Überlege zuerst, was der Grundwert (100 %) ist.", "Preise vergleicht man pro gleicher Menge, z. B. pro 100 cm².", "Ungerundet weiterrechnen, erst am Ende runden."],
      buch: "Wiederhole die Prozentrechnung (Grundwert, Prozentwert, Prozentsatz)."
    },
    einheiten: {
      name: "Einheiten und Masse", formel: false,
      merke: "1 m³ = 1000 dm³ = 1000 l | 1 dm³ = 1000 cm³ | Masse = Volumen · Dichte",
      tipps: ["Rechne alle Längen in dieselbe Einheit um, bevor du einsetzt.", "1 kg = 1000 g", "Bei Volumen ist der Umrechnungsfaktor 1000, nicht 10."],
      buch: "Wiederhole die Umrechnung von Volumeneinheiten."
    },
    modellieren: {
      name: "Schätzen und Modellieren", formel: false,
      merke: "1. Situation verstehen | 2. Annahmen treffen und aufschreiben | 3. Mit dem Modell rechnen | 4. Ergebnis prüfen: Ist es realistisch?",
      tipps: ["Bekannte Größen als Maßstab nutzen: eine Person ist etwa 1,75 m groß, eine Tür etwa 2 m hoch.", "Schreibe deine Annahmen auf, damit andere dein Ergebnis nachvollziehen können.", "Prüfe am Ende, ob die Größenordnung stimmt."],
      buch: "Schätze die Maße einer Getränkedose, berechne ihr Volumen und vergleiche mit der Angabe auf der Dose."
    }
  };

  const AFB = { 1: "AFB I", 2: "AFB II", 3: "AFB III" };
  const AFB_TEXT = { 1: "Grundwissen anwenden", 2: "Zusammenhänge herstellen", 3: "Verallgemeinern und reflektieren" };

  // Verlangte Rundung aus dem Aufgabentext lesen: Anzahl Dezimalstellen, -2 = ganze Hundert
  function stellenAus(text) {
    if (/ganze Hundert/.test(text)) return -2;
    if (/ganze Cent/.test(text)) return 2;
    if (/zwei Dezimalstellen/.test(text)) return 2;
    if (/eine Dezimalstelle/.test(text)) return 1;
    if (/[Rr]unde auf ganze/.test(text)) return 0;
    return undefined;
  }

  // Aufgabe mit dem Zahlensatz für den angegebenen Durchgang (1. Durchgang = erster Zahlensatz)
  const zwischenspeicher = new Map();
  function aufgabeImDurchgang(a, durchgang) {
    const nr = ((Math.max(1, durchgang || 1) - 1) % a.varianten.length);
    const schluessel = a.id + "/" + nr;
    if (zwischenspeicher.has(schluessel)) return zwischenspeicher.get(schluessel);
    const b = a.bau(a.varianten[nr]);
    b.teile.forEach((t, i) => {
      t.typ = t.typ || "zahl";
      t.marke = "abcdefghij"[i] + ")";
      if (t.typ === "zahl" && t.stellen === undefined) t.stellen = stellenAus(t.text);
    });
    const inst = { ...a, titel: b.titel || a.titel, einleitung: b.einleitung, teile: b.teile, p: a.varianten[nr], variante: nr, neueZahlen: a.varianten.length > 1 };
    zwischenspeicher.set(schluessel, inst);
    return inst;
  }

  // Grundform (1. Zahlensatz) direkt an der Aufgabe, damit Übersicht und Adminbereich sie wie bisher lesen können
  for (const a of AUFGABEN) {
    const inst = aufgabeImDurchgang(a, 1);
    a.einleitung = inst.einleitung;
    a.teile = inst.teile;
    a.stationText = (a.stationen.length > 1 ? "Stationen " : "Station ") + a.stationen.join(" und ");
  }

  const ziel = typeof window !== "undefined" ? window : globalThis;
  ziel.AUFGABEN = AUFGABEN;
  ziel.WIEDERHOLUNG = WIEDERHOLUNG;
  ziel.AFB = AFB;
  ziel.AFB_TEXT = AFB_TEXT;
  ziel.aufgabeImDurchgang = aufgabeImDurchgang;
  ziel.zahlText = z;
  if (typeof module !== "undefined") module.exports = { AUFGABEN, WIEDERHOLUNG, AFB, AFB_TEXT, aufgabeImDurchgang, zahlText: z };
})();
