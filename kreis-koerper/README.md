# Kreis und Körper im Alltag (Klasse 10)

Lernapp zum Aufgabenblatt „Kreis und Körper im Alltag“ (Abschluss der Reihe, Doppelstunde 4) mit 16 Aufgaben zu Kreis, Zylinder, Kegel, Pyramide und Kugel. Sie funktioniert wie die Sterne-App im Hauptordner, ist aber vollständig getrennt: eigene Google-Tabelle, eigenes Skript, eigenes Admin-Passwort, eigener Speicher im Browser.

- **Pflichtaufgaben** 1, 3, 7, 10, 12, 13 und 15 tragen das Etikett „Pflicht“ und stehen in der Übersicht oben. Die Louvre-Pyramide (12) ist gegenüber dem Papierblatt dazugekommen, damit die Pflicht auch Pyramide und Pyramidenvolumen abdeckt. Die übrigen Aufgaben sind nach Stationen sortiert. Aufgaben, die zu zwei Stationen gehören, nennen beide (z. B. Springbrunnen: Stationen 2 und 3).
- **Sterne = Anforderungsbereich** jeder Teilaufgabe: ★ AFB I, ★★ AFB II, ★★★ AFB III.
- **Zahlen-Teilaufgaben** werden sofort geprüft, zwei Versuche, zwei Hilfen ohne Lösung. Die App prüft auch die verlangte Rundung: erlaubt ist eine halbe Einheit der verlangten Stelle (mindestens ±0,4 % für gerundete Zwischenergebnisse). Stimmt der Wert, aber nicht die Rundung (z. B. 223,1 statt 223), gibt es einen Hinweis, der keinen Versuch kostet. Typische Fehlwerte (z. B. Durchmesser statt Radius, Drittel vergessen, g statt kg) stehen bei der Teilaufgabe unter `fehler` und bekommen einen gezielten Hinweis.
- **Überschlag:** Bei jeder Zahlen-Teilaufgabe kann man freiwillig zuerst einen Überschlag eintragen. Nach dem Prüfen sagt die App, ob er gepasst hat.
- **Begründungs-Teilaufgaben:** Zuerst schreiben die Lernenden eine eigene Begründung (Pflicht, mindestens ein Satz), erst danach erscheint die Auswahl („stimmt / stimmt nicht“ und die passende Begründung). Die Texte liest die Lehrkraft im Adminbereich.
- **Lösungswege:** Nach Abschluss einer Aufgabe kann man die Rechenwege aller Teilaufgaben aufklappen (abschaltbar in `js/config.js`, `LOESUNGSWEG_ZEIGEN`).
- **Üben mit neuen Zahlen:** Jede Aufgabe hat zwei Zahlensätze (`varianten` in `js/aufgaben.js`). Der 1. Durchgang entspricht dem Papierblatt. „Verpasste Teilaufgaben üben“ startet einen neuen Durchgang mit dem anderen Zahlensatz, in dem nur die verpassten Teilaufgaben neu gerechnet werden; richtig gelöste werden übernommen und zeigen den Kontrollwert für die neuen Zahlen.
- **Offene Aufgabe 16 (Litfaßsäule):** Die Lernenden schätzen die Maße mithilfe einer Person in der Skizze, rechnen mit ihren eigenen Annahmen weiter und bewerten ihr Modell.
- Status in der Übersicht: „✓ gelöst“ erst ab 50 % der Punkte, sonst „bearbeitet“.
- Nach zwei verfehlten Teilaufgaben zum selben Thema erscheint eine **Wiederholungskarte**.
- Name ohne Klasse, Bindung an das Gerät, Abmelden, Fortschritt laden, Adminbereich mit CSV-Export und Neustart wie in der Sterne-App. Bei gleichen Namen geben Lernende zwei Buchstaben des Nachnamens ein.
- Unten auf der Seite führt der Link „Bereich für Lehrkräfte“ zu `admin.html`. Der Bereich ist durch das Admin-Passwort im Google-Skript geschützt.
- Die Übersicht im Adminbereich zeigt das Ergebnis des ersten Durchgangs, bei Wiederholung zusätzlich das beste („40 → 100“).
- Das Google-Skript berechnet die Punkte selbst aus den Teilaufgaben und übernimmt sie nicht vom Gerät.

## Änderungen gegenüber dem Papierblatt

- 1c: Bezugswert ergänzt („bezogen auf die tatsächlich gefahrene Strecke“), AFB II.
- 5c: Hinweis „also 10 % länger“; die Erklärung fragt ausdrücklich nach dem Vergleich mit der Armlänge.
- 6c, 8c, 9c, 14c: vor der Beurteilung eine Rechen-Teilaufgabe als Stütze.
- 9c: „bei gleicher Grundfläche“ ergänzt.
- 11b: Anteil in Prozent (eine Dezimalstelle).
- 13c: AFB II.
- 15a: in Zylinderteil (AFB I) und Gesamtvolumen (AFB II) geteilt; 15c in Einzelschritte.
- AFB nach Prüfung angepasst: 3c1, 5c1 und 15c2 AFB II (Rechnung nach bekanntem Weg), 15c3 AFB I (O = 4πr² mit bekanntem r).
- Aufgabe 12 ist Pflicht, Aufgabe 16 (Litfaßsäule, offene Modellierungsaufgabe) ist neu.
- 15g: Der Begründungstext fragt jetzt nach dem Vergleich und einem Grund für den Zylindertank.

## Einrichtung (einmalig, etwa 10 Minuten)

1. Neue Google-Tabelle anlegen, z. B. „Ergebnisse Kreis und Körper“. **Nicht** die Tabelle der Sterne-App verwenden.
2. **Erweiterungen → Apps Script**, den Inhalt von [`apps-script/Code.gs`](apps-script/Code.gs) vollständig in `Code.gs` kopieren und speichern.
3. **Projekteinstellungen** (Zahnrad) → **Skripteigenschaft hinzufügen**: Eigenschaft `ADMIN_PASSWORT`, Wert = das Passwort für diese App.
4. **Bereitstellen → Neue Bereitstellung**, Typ **Web-App**, Ausführen als **Ich**, Zugriff **Jeder**. Zugriff bestätigen und die Web-App-URL (endet auf `/exec`) kopieren.
5. Die URL in [`js/config.js`](js/config.js) bei `SKRIPT_URL` eintragen.

**Nach einer Änderung an `Code.gs`:** neuen Code einfügen, speichern, dann **Bereitstellen → Bereitstellungen verwalten → Bearbeiten (Stift) → Version: Neue Version → Bereitstellen**. So bleibt die URL gleich.

Ohne URL läuft die App im Demo-Modus, die Ergebnisse bleiben dann nur auf dem Gerät.

Adressen nach dem Veröffentlichen mit GitHub Pages:
- App: `https://joergbertholdgnw-cmd.github.io/Koerperberechnungen_Sterne_Jg10/kreis-koerper/`
- Lehrkräfte: `…/kreis-koerper/admin.html`

## Aufgaben ändern und prüfen

Alle Aufgaben stehen in [`js/aufgaben.js`](js/aufgaben.js). Nach jeder Änderung:

```
node kreis-koerper/tools/pruefe-aufgaben.js
```

Das Skript prüft den Aufbau, die Rundungsangaben und ob die gerundeten Werte vom Lösungsblatt als richtig erkannt werden, für jeden Zahlensatz. Das Lösungsblatt selbst gehört nicht in dieses öffentliche Repository.
