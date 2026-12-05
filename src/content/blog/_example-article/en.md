---
title: "Example article (development example)"
description: "Development example showing every element of the article template: headings, tables, diagrams, code and notes."
keywords: [example, template, IEC 61131-3, self-holding]
---

This article is a **development example**. It shows every element of the article template and is never published. Replace it with real content.

## Headings and paragraphs

Articles are written in Markdown. Second and third level headings (`##` and `###`) appear in the table of contents automatically.

### Lists

- Unordered list for enumerations
- Second item

1. Ordered list for steps
2. Second step

## Table

Programming languages defined in IEC 61131-3:

| Abbreviation | Name | Type |
|---|---|---|
| LD | Ladder Diagram | graphical |
| FBD | Function Block Diagram | graphical |
| SFC | Sequential Function Chart | graphical |
| ST | Structured Text | textual |
| IL | Instruction List | textual, marked as deprecated in the 3rd edition (2013) |

## Technical diagram

<figure class="diagram">
<svg viewBox="0 0 420 300" role="img" aria-label="Control circuit with self-holding contact: fuse F1, stop button S1, start button S2, holding contact K1 13-14, coil K1 and indicator lamp H1"><g class="w live"><path d="M30 30H390M30 270H390"/><path d="M110 30V52M110 80V100M110 136V156M110 156V172M110 208V226H190V208M190 172V156H110M110 226V236M110 262V270"/><rect x="102" y="52" width="16" height="28"/><path d="M110 100h14M110 136L126 104M118 120H92M92 114v12"/><path d="M110 208L98 174M104 190H84M84 184v12"/><path d="M190 208L178 174"/><rect x="92" y="236" width="36" height="26"/><path d="M300 30V156M300 156V172M300 208V230M300 262V270"/><path d="M300 208L288 174"/><circle cx="300" cy="246" r="16"/><path d="M289 235l22 22M311 235l-22 22"/></g><g class="lbl"><text x="36" y="22">L1</text><text x="36" y="290">N</text><text x="128" y="70">-F1</text><text x="132" y="122">-S1</text><text x="124" y="194">-S2</text><text x="200" y="194">-K1 13-14</text><text x="136" y="254">-K1</text><text x="312" y="194">-K1 23-24</text><text x="322" y="250">-H1</text></g></svg>
<figcaption>Figure 1. Self-holding circuit. S1 is a normally closed contact (NC), S2 normally open (NO).</figcaption>
</figure>

## Code example

The same self-holding circuit in Structured Text (ST):

```text
(* Start sets, Stop resets the output.
   Stop is a normally closed contact: TRUE while the button is not pressed. *)
Motor := (Start OR Motor) AND Stop;
```

## Notes and warnings

<div class="note">

**Note.** The stop button is wired as a normally closed contact. If the wire breaks, the input drops to FALSE and the output switches off.

</div>

<div class="note note-warn">

**Warning.** Work on electrical installations may only be carried out by qualified persons, with the supply isolated and secured.

</div>

<div class="note note-tip">

**Best practice.** Device tags in the program should match the tags in the schematic, e.g. -S1, -K1.

</div>
