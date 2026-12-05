---
title: "Beispielartikel (Entwicklungsbeispiel)"
description: "Entwicklungsbeispiel mit allen Elementen der Artikelvorlage: Überschriften, Tabellen, Zeichnungen, Code und Hinweise."
keywords: [Beispiel, Vorlage, IEC 61131-3, Selbsthaltung]
---

Dieser Artikel ist ein **Entwicklungsbeispiel**. Er zeigt alle Elemente der Artikelvorlage und wird nicht veröffentlicht. Ersetzen Sie ihn durch echte Inhalte.

## Überschriften und Absätze

Artikel werden in Markdown geschrieben. Überschriften der zweiten und dritten Ebene (`##` und `###`) erscheinen automatisch im Inhaltsverzeichnis.

### Listen

- Ungeordnete Liste für Aufzählungen
- Zweiter Eintrag

1. Geordnete Liste für Arbeitsschritte
2. Zweiter Schritt

## Tabelle

Programmiersprachen nach IEC 61131-3:

| Kürzel | Bezeichnung | Art |
|---|---|---|
| LD / KOP | Kontaktplan | grafisch |
| FBD / FUP | Funktionsbausteinsprache | grafisch |
| SFC / AS | Ablaufsprache | grafisch |
| ST | Strukturierter Text | textuell |
| IL / AWL | Anweisungsliste | textuell, in der 3. Ausgabe (2013) als veraltet gekennzeichnet |

## Technische Zeichnung

<figure class="diagram">
<svg viewBox="0 0 420 300" role="img" aria-label="Steuerstromkreis mit Selbsthaltung: Sicherung F1, Austaster S1, Eintaster S2, Selbsthaltekontakt K1 13-14, Spule K1 und Meldeleuchte H1"><g class="w live"><path d="M30 30H390M30 270H390"/><path d="M110 30V52M110 80V100M110 136V156M110 156V172M110 208V226H190V208M190 172V156H110M110 226V236M110 262V270"/><rect x="102" y="52" width="16" height="28"/><path d="M110 100h14M110 136L126 104M118 120H92M92 114v12"/><path d="M110 208L98 174M104 190H84M84 184v12"/><path d="M190 208L178 174"/><rect x="92" y="236" width="36" height="26"/><path d="M300 30V156M300 156V172M300 208V230M300 262V270"/><path d="M300 208L288 174"/><circle cx="300" cy="246" r="16"/><path d="M289 235l22 22M311 235l-22 22"/></g><g class="lbl"><text x="36" y="22">L1</text><text x="36" y="290">N</text><text x="128" y="70">-F1</text><text x="132" y="122">-S1</text><text x="124" y="194">-S2</text><text x="200" y="194">-K1 13-14</text><text x="136" y="254">-K1</text><text x="312" y="194">-K1 23-24</text><text x="322" y="250">-H1</text></g></svg>
<figcaption>Bild 1. Selbsthaltung. S1 ist ein Öffner, S2 ein Schließer.</figcaption>
</figure>

## Codebeispiel

Dieselbe Selbsthaltung in Strukturiertem Text (ST):

```text
(* Start setzt, Stopp setzt den Ausgang zurück.
   Stopp ist ein Öffner: TRUE, solange der Taster nicht betätigt ist. *)
Motor := (Start OR Motor) AND Stop;
```

## Hinweise und Warnungen

<div class="note">

**Hinweis.** Der Austaster wird als Öffner angeschlossen. Bei Drahtbruch fällt der Eingang auf FALSE und der Ausgang schaltet ab.

</div>

<div class="note note-warn">

**Warnung.** Arbeiten an elektrischen Anlagen dürfen nur Elektrofachkräfte im spannungsfreien und gesicherten Zustand ausführen.

</div>

<div class="note note-tip">

**Bewährte Praxis.** Die Betriebsmittelkennzeichen im Programm sollten mit denen im Schaltplan übereinstimmen, z. B. -S1, -K1.

</div>
