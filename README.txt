Richter Tipp & Partner – Kanzleiportal LF 11 (GitHub Pages)
============================================================

DATEIEN FÜR GITHUB (alle in das Stammverzeichnis des Repositorys):
  index.html        – das Portal
  kanzleidaten.js   – Kanzleiaufträge, Lösungen, Steuerbescheide, RTP Academy
  lisa-fuchs.jpg    – Foto auf der Startseite
  *.pdf             – alle PDFs (Anhänge, Infoblätter) liegen direkt daneben, KEIN Unterordner

EINRICHTUNG (einmalig)
1. GitHub → New repository, z. B. "kanzlei-rtp-lf11", Public → Create.
2. "uploading an existing file" → index.html, kanzleidaten.js, lisa-fuchs.jpg UND alle PDFs
   hineinziehen → Commit changes.
3. Settings → Pages → Branch: main, Ordner /(root) → Save.
4. Nach 1–2 Minuten ist das Portal online unter
   https://<Ihr-Benutzername>.github.io/kanzlei-rtp-lf11/

AUFTRÄGE, LÖSUNGEN UND DATEIEN PLANEN
1. Im Portal "Auftragsplanung" öffnen, Lehrercode eingeben (Standard: RTP11).
2. Kanzleiauftrag anlegen:
   - "Auftrag freischalten ab": ab wann die Schüler den Auftrag sehen
   - "Musterlösung freischalten ab": ab wann die Lösung unter dem Auftrag erscheint
   - Anhänge (PDF, Word …) und Musterlösung als Text und/oder Datei hinzufügen
3. In der RTP Academy genauso: PDFs, Links und optional "Sichtbar ab".
4. "Upload-Paket herunterladen":
   - ohne neue Dateien: nur kanzleidaten.js
   - mit neuen Dateien: ZIP-Datei → doppelklicken zum Entpacken
5. Bei GitHub: Add file → Upload files → kanzleidaten.js und (falls vorhanden) die
   entpackten PDFs hineinziehen → Commit changes.
6. Im Portal "Dateien sind hochgeladen" klicken.
Mit "Schüleransicht am …" prüfen Sie vorher, was die Schüler an einem Tag sehen.
Neue Dateien werden bis zum Upload nur im Browser zwischengespeichert, in dem Sie sie
ausgewählt haben – Upload-Paket also im selben Browser erstellen.

LEHRERCODE ÄNDERN
In kanzleidaten.js die Zeile "lehrercode": "RTP11" anpassen.

WICHTIGE HINWEISE
- Kein Server, kein Supabase: Fristenkontrollbuch und Einspruchsentwürfe bleiben nur
  im Browser des jeweiligen Schülers.
- Lehrercode und Lösungs-Verschlüsselung sind nur ein Sichtschutz. Wer sich auskennt,
  findet geplante Inhalte im Quelltext; Lösungsdateien haben deshalb zufällige Namen.
- Die Freischaltung richtet sich nach der Uhrzeit des Schülergeräts.
- Nur fiktive Mandantendaten verwenden.
- Die Fristberechnung ist eine didaktische Hilfe (Viertagesvermutung § 122 Abs. 2 Nr. 1 AO,
  § 122a Abs. 4 AO, Verschiebung nach § 108 Abs. 3 AO, keine örtlichen Feiertage).
