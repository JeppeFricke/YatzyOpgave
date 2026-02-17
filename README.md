# Yatzy Webapplikation

## Beskrivelse
Dette projekt er udviklet som et obligatorisk mini-projekt med formålet at implementere spillet Yatzy ved brug af webteknologier.  
Applikationen er udviklet til at køre i en Chrome-browser og er designet til én spiller.

Projektet har fokus på opdeling mellem brugergrænseflade (GUI) og spillets logik, samt struktur der gør det muligt senere at udvide til en client-server løsning.

---

## Funktionalitet

- Kast med 5 terninger
- Op til 3 kast pr. runde
- Mulighed for at fastholde terninger mellem kast
- Automatisk beregning af pointkombinationer
- Bonus på 50 point ved mindst 63 point i øverste sektion
- Yatzy (5 ens) giver 50 point
- Dynamisk opdatering af:
  - Sum
  - Bonus
  - Total score
- Popup når spillet er gennemført med mulighed for nyt spil

---

## Spilregler (Kort)
Spillet følger klassiske Yatzy regler:

- Spilleren kaster 5 terninger
- Spilleren har op til 3 kast pr. runde
- Spilleren kan fastholde terninger mellem kast
- En kombination vælges efter kast
- Spillet slutter når alle kombinationer er udfyldt

---

## Teknologier

- HTML
- CSS (Grid layout anvendt)
- JavaScript
- Node.js / Express (hvis backend bruges i jeres version)

---

## Arkitektur

Projektet er opdelt i:

- GUI / frontend visning
- Spil-logik i JavaScript
- Backend server (hvis anvendt i multiplayer / server version)

Spillets tilstand håndteres i JavaScript og ikke i DOM felter
