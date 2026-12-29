---
title: "PLC ili smart relej – što odabrati za automatizaciju?"
description: "Smart releji poput Siemens LOGO!, Eaton easyE4 i Schneider Zelio Logic rješavaju mnogo manjih zadataka. Kada su dovoljni, a kada je bolji PLC."
keywords: [PLC, smart relej, LOGO!, easyE4, Zelio Logic, automatizacija]
coverAlt: "PLC s modulima i kompaktni smart relej na DIN šini"
---

Kad treba automatizirati pumpu, rasvjetu ili mali stroj, prvo pitanje je: treba li za to pravi PLC ili je dovoljan smart relej? Odgovor ovisi o veličini zadatka, o tome hoće li sustav rasti i o tome tko će ga održavati.

## Što je smart relej

Smart relej (logički modul) je kompaktan uređaj za DIN šinu s ugrađenim ulazima i izlazima, a često i sa zaslonom i tipkama. Zamjenjuje vremenske releje, brojače i ožičenu relejnu logiku. Program se piše na računalu ili, kod nekih modela, izravno na uređaju.

Tri porodice s kojima najčešće radim:

- **Siemens LOGO!**: programira se u LOGO!Soft Comfort, u FBD ili LAD prikazu. Novije generacije imaju Ethernet.
- **Eaton easyE4**: easySoft nudi četiri programska jezika (LD, FBD, ST i EDP), a osnovni uređaj se može proširiti s do 11 modula, ukupno do 188 ulaza i izlaza.
- **Schneider Zelio Logic**: namijenjen jednostavnim sustavima s 10 do 40 ulaza i izlaza, programira se u Zelio Softu u Ladder ili FBD prikazu.

## Što je PLC

PLC je modularni upravljački sustav: procesorska jedinica, napajanje i moduli ulaza i izlaza koji se biraju prema zadatku. Podržava veći broj signala, brže i složenije obrade, mrežnu komunikaciju s drugim sustavima, operaterske panele i nadzor. Programira se prema normi IEC 61131-3.

## Usporedba

| Svojstvo | Smart relej | PLC |
|---|---|---|
| Ulazi i izlazi | Desetak do nekoliko desetaka | Desetci do tisuće |
| Program | Logika, vremena, brojači | Složeni slijedovi i regulacija |
| Komunikacija | Osnovna, ovisno o modelu | Industrijske mreže, nadzor |
| Cijena opreme | Niža | Viša |
| Razvoj | Brži | Dulji, bolji za velike sustave |

## Kada je smart relej pravi izbor

- upravljanje pumpama, ventilatorima i rasvjetom
- jednostavni strojevi s malo signala
- zamjena stare relejne logike u postojećem ormaru
- kad je važno da program može razumjeti i održavatelj bez specijalnog alata

## Kada treba PLC

- kad broj signala raste ili se očekuje proširenje
- kad sustav mora razmjenjivati podatke s drugim sustavima ili nadzorom
- kad postoje zahtjevi za sigurnosne funkcije ili brzu obradu
- kad je program toliko velik da ga treba strukturirati u module i biblioteke

## Moja preporuka

Za manji zadatak koji se neće bitno mijenjati, smart relej je brže i jeftinije rješenje. Ako se zna da će sustav rasti ili se mora povezati s nadzorom, bolje je odmah krenuti s PLC-om, jer je kasniji prelazak skuplji od razlike u cijeni opreme.

Kod odabira pomažem projektom i programiranjem, a držim i edukacije za LOGO!, easyE4, Zelio Logic i Crouzet Millenium 3.
