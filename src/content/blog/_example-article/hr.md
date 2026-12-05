---
title: "Primjer članka (razvojni primjer)"
description: "Razvojni primjer koji prikazuje sve elemente predloška članka: naslove, tablice, dijagrame, kod i napomene."
keywords: [primjer, predložak, IEC 61131-3, samodržanje]
---

Ovaj članak je **razvojni primjer**. Prikazuje sve elemente predloška članka i ne objavljuje se. Zamijenite ga stvarnim sadržajem.

## Naslovi i odlomci

Tekst članka piše se u Markdownu. Naslovi druge i treće razine (`##` i `###`) automatski ulaze u sadržaj članka.

### Popisi

- Neuređeni popis za nabrajanja
- Drugi element popisa

1. Uređeni popis za korake
2. Drugi korak

## Tablica

Programski jezici prema normi IEC 61131-3:

| Kratica | Naziv | Vrsta |
|---|---|---|
| LD | Ladder Diagram | grafički |
| FBD | Function Block Diagram | grafički |
| SFC | Sequential Function Chart | grafički |
| ST | Structured Text | tekstualni |
| IL | Instruction List | tekstualni, u 3. izdanju (2013.) označen kao zastarjeli |

## Tehnički dijagram

<figure class="diagram">
<svg viewBox="0 0 420 300" role="img" aria-label="Upravljački strujni krug sa samodržanjem: osigurač F1, tipkalo stop S1, tipkalo start S2, kontakt samodržanja K1 13-14, svitak K1 i signalna lampica H1"><g class="w live"><path d="M30 30H390M30 270H390"/><path d="M110 30V52M110 80V100M110 136V156M110 156V172M110 208V226H190V208M190 172V156H110M110 226V236M110 262V270"/><rect x="102" y="52" width="16" height="28"/><path d="M110 100h14M110 136L126 104M118 120H92M92 114v12"/><path d="M110 208L98 174M104 190H84M84 184v12"/><path d="M190 208L178 174"/><rect x="92" y="236" width="36" height="26"/><path d="M300 30V156M300 156V172M300 208V230M300 262V270"/><path d="M300 208L288 174"/><circle cx="300" cy="246" r="16"/><path d="M289 235l22 22M311 235l-22 22"/></g><g class="lbl"><text x="36" y="22">L1</text><text x="36" y="290">N</text><text x="128" y="70">-F1</text><text x="132" y="122">-S1</text><text x="124" y="194">-S2</text><text x="200" y="194">-K1 13-14</text><text x="136" y="254">-K1</text><text x="312" y="194">-K1 23-24</text><text x="322" y="250">-H1</text></g></svg>
<figcaption>Slika 1. Krug sa samodržanjem. S1 je mirni kontakt (NC), S2 radni kontakt (NO).</figcaption>
</figure>

## Primjer koda

Isti krug sa samodržanjem u strukturiranom tekstu (ST):

```text
(* Start postavlja, Stop resetira izlaz.
   Stop je mirni kontakt: TRUE dok tipkalo nije pritisnuto. *)
Motor := (Start OR Motor) AND Stop;
```

## Napomene i upozorenja

<div class="note">

**Napomena.** Tipkalo za zaustavljanje spaja se kao mirni kontakt. Ako se vodič prekine, ulaz pada na FALSE i izlaz se isključuje.

</div>

<div class="note note-warn">

**Upozorenje.** Radove na električnim instalacijama smiju izvoditi samo stručno osposobljene osobe, uz isključen i osiguran napon.

</div>

<div class="note note-tip">

**Dobra praksa.** Oznake opreme u programu trebaju odgovarati oznakama u shemi, npr. -S1, -K1.

</div>
