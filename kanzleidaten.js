/* ==========================================================================
   Richter Tipp & Partner – Kanzleiportal LF 11
   KANZLEIDATEN: Kanzleiaufträge, Steuerbescheide und RTP Academy

   So terminieren Sie einen Auftrag:
   - "freischalten": ab diesem Zeitpunkt sehen die Schüler den Eintrag
     (Format JJJJ-MM-TTTHH:MM, z. B. "2027-01-11T07:30").
   - Leichter geht es im Portal unter "Auftragsplanung" (Code siehe unten):
     Aufträge anlegen, terminieren, dann "kanzleidaten.js herunterladen"
     und die Datei bei GitHub ersetzen.

   Hinweis: Die Datei ist öffentlich lesbar. Geplante Aufträge sind für
   Schüler erst nach dem Freischaltzeitpunkt im Portal sichtbar, technisch
   aber im Quelltext auffindbar. Keine echten Mandantendaten verwenden.
   ========================================================================== */
window.RTP_DATEN = {
  "lehrercode": "RTP11",
  "auftraege": [
    {
      "id": "a1",
      "titel": "Willkommen in der Fristenabteilung",
      "absender": "Kaspar Tipp",
      "lf": "LF 11 · Einstieg",
      "mandant": "Kanzleiintern",
      "text": "Liebe Auszubildende,\n\nab heute unterstützt ihr unsere Fristenabteilung. Im Bereich „Steuerbescheide“ liegen die ersten Bescheide, die diese Woche bei uns eingegangen sind.\n\nIhr Auftrag:\n1. Öffnet jeden Bescheid und prüft, wann er als bekannt gegeben gilt (§ 122 Abs. 2 Nr. 1 AO, § 122a AO).\n2. Übernehmt jeden Bescheid ins Fristenkontrollbuch und kontrolliert das berechnete Fristende (§ 355 Abs. 1 AO, § 108 AO).\n3. Notiert bei jedem Bescheid, ob euch etwas auffällt, das ein Einspruch sein könnte.\n\nAntwortet mir kurz, welcher Bescheid die früheste Frist hat.",
      "links": [],
      "frist": "2026-12-18T12:00",
      "freischalten": "2026-12-01T07:30"
    },
    {
      "id": "a2",
      "titel": "Einspruch für Familie Neumann vorbereiten",
      "absender": "Maryam Gül",
      "lf": "LF 11 · Einspruchsverfahren",
      "mandant": "Familie Neumann",
      "text": "Hallo zusammen,\n\nHerr Neumann hat angerufen: Im Einkommensteuerbescheid 2025 fehlen seine Fortbildungskosten. Die Belege hat er uns inzwischen nachgereicht.\n\nBitte bereitet im Einspruchsassistenten einen Einspruch vor. Prüft vorher, ob die Einspruchsfrist noch läuft, und begründet den Einspruch mit Rechtsgrundlage.",
      "links": [],
      "frist": "2027-01-15T12:00",
      "freischalten": "2027-01-11T07:30"
    }
  ],
  "bescheide": [
    {
      "id": "b1",
      "mandant": "Familie Neumann",
      "finanzamt": "Finanzamt Aschaffenburg",
      "art": "Einkommensteuerbescheid",
      "vz": "2025",
      "datum": "2026-11-26",
      "bekanntgabe": "post",
      "aufgabe": "2026-11-26",
      "bundesland": "BY",
      "stnr": "204/112/58431",
      "empfaenger": ["Herrn und Frau", "Markus und Julia Neumann", "Würzburger Straße 14", "63739 Aschaffenburg"],
      "betreff": "Bescheid für 2025 über Einkommensteuer – Zusammenveranlagung",
      "text": "Die Einkommensteuer für 2025 wird festgesetzt.\n\nErläuterungen: Die geltend gemachten Fortbildungskosten des Ehemanns in Höhe von 1.240 € wurden nicht berücksichtigt, da keine Nachweise vorgelegt wurden.",
      "zeilen": [["Einkünfte aus nichtselbständiger Arbeit (Ehemann)", "48.310 €"], ["Einkünfte aus nichtselbständiger Arbeit (Ehefrau)", "21.950 €"], ["Zu versteuerndes Einkommen", "56.870 €"], ["Festgesetzte Einkommensteuer", "7.726,00 €"], ["Anzurechnende Lohnsteuer", "7.612,00 €"], ["Nachzahlung", "114,00 €"]],
      "vermerk": "",
      "rbb": true,
      "freischalten": "2026-12-01T07:30"
    },
    {
      "id": "b2",
      "mandant": "Bäckerei Fischer GmbH",
      "finanzamt": "Finanzamt Aschaffenburg",
      "art": "Umsatzsteuerbescheid",
      "vz": "2025",
      "datum": "2026-12-04",
      "bekanntgabe": "post",
      "aufgabe": "2026-12-04",
      "bundesland": "BY",
      "stnr": "204/131/90215",
      "empfaenger": ["Bäckerei Fischer GmbH", "z. Hd. der Geschäftsführung", "Hanauer Straße 52", "63739 Aschaffenburg"],
      "betreff": "Bescheid für 2025 über Umsatzsteuer",
      "text": "Die Umsatzsteuer für 2025 wird festgesetzt.",
      "zeilen": [["Steuerpflichtige Umsätze 7 %", "612.400 €"], ["Steuerpflichtige Umsätze 19 %", "88.300 €"], ["Umsatzsteuer", "59.645,00 €"], ["Abziehbare Vorsteuer", "31.902,00 €"], ["Festgesetzte Umsatzsteuer", "27.743,00 €"], ["Bereits gezahlt", "27.500,00 €"], ["Abschlusszahlung", "243,00 €"]],
      "vermerk": "Die Festsetzung steht unter dem Vorbehalt der Nachprüfung (§ 164 AO).",
      "rbb": true,
      "freischalten": "2026-12-07T07:30"
    },
    {
      "id": "b3",
      "mandant": "Thomas Weber",
      "finanzamt": "Finanzamt Würzburg",
      "art": "Einkommensteuerbescheid",
      "vz": "2024",
      "datum": "2026-12-02",
      "bekanntgabe": "abruf",
      "aufgabe": "2026-12-02",
      "bundesland": "BY",
      "stnr": "257/204/33918",
      "empfaenger": ["Herrn", "Thomas Weber", "Sanderglacisstraße 6", "97072 Würzburg"],
      "betreff": "Bescheid für 2024 über Einkommensteuer",
      "text": "Dieser Bescheid wurde am 02.12.2026 zum Datenabruf über ELSTER bereitgestellt.\n\nDie Einkommensteuer für 2024 wird festgesetzt.",
      "zeilen": [["Einkünfte aus nichtselbständiger Arbeit", "39.480 €"], ["Einkünfte aus Vermietung und Verpachtung", "4.210 €"], ["Zu versteuerndes Einkommen", "37.950 €"], ["Festgesetzte Einkommensteuer", "6.806,00 €"], ["Anzurechnende Lohnsteuer", "6.204,00 €"], ["Nachzahlung", "602,00 €"]],
      "vermerk": "Die Festsetzung ist nach § 165 Abs. 1 AO teilweise vorläufig.",
      "rbb": true,
      "freischalten": "2026-12-07T07:30"
    }
  ],
  "academy": [
    {
      "id": "k1",
      "titel": "Bekanntgabe und Einspruchsfrist",
      "lf": "LF 11",
      "text": "Wann gilt ein Bescheid als bekannt gegeben und wann endet die Einspruchsfrist?",
      "inhalt": "1. Postversand: Der Bescheid gilt am vierten Tag nach Aufgabe zur Post als bekannt gegeben (§ 122 Abs. 2 Nr. 1 AO).\n2. Elektronischer Abruf: am vierten Tag nach der Bereitstellung zum Datenabruf (§ 122a Abs. 4 AO).\n3. Fällt dieser Tag auf einen Samstag, Sonntag oder Feiertag, verschiebt er sich auf den nächsten Werktag (§ 108 Abs. 3 AO).\n4. Die Einspruchsfrist beträgt einen Monat ab Bekanntgabe (§ 355 Abs. 1 AO).\n5. Endet die Frist an einem Samstag, Sonntag oder Feiertag, endet sie mit Ablauf des nächsten Werktags (§ 108 Abs. 3 AO).",
      "links": []
    },
    {
      "id": "k2",
      "titel": "Der Einspruch – Aufbau und Form",
      "lf": "LF 11",
      "text": "Was muss in einen Einspruch und welche Form ist vorgeschrieben?",
      "inhalt": "1. Form: schriftlich oder elektronisch (§ 357 Abs. 1 AO).\n2. Der angefochtene Bescheid soll bezeichnet werden (§ 357 Abs. 3 AO).\n3. Es soll angegeben werden, inwieweit der Bescheid angefochten und seine Aufhebung beantragt wird.\n4. Begründung und Beweismittel sollen angegeben werden.\n5. Der Einspruch hemmt die Vollziehung nicht; bei Bedarf Aussetzung der Vollziehung beantragen (§ 361 AO).",
      "links": []
    }
  ]
};
