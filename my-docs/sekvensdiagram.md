

Användaren klickar på ett svarsalternativ i webbläsaren.

main.js fångar klicket i en event listener.

main.js anropar Quiz.validateAnswer() (i quiz.js) för att kolla om svaret är rätt.

quiz.js returnerar true eller false.

main.js skickar resultatet till UI.showFeedback() (i ui.js).

ui.js färgar knapparna:

Grön om rätt.

Röd på användarens val + visar rätt svar i grönt om fel.

ui.js uppdaterar texten (feedbackEl) i gränssnittet.



Användare        main.js          quiz.js          ui.js
   |                |                |                |
   |--- klickar --->|                |                |
   |                | validateAnswer()                |
   |                |--------------->|                |
   |                |<---- true/false ----------------|
   |                |                |                |
   |                |---> showFeedback(isCorrect) --->|
   |                |                |   färga knapp  |
   |                |                |   visa feedback|
   |                |                |<---------------|
   |<--- ser feedback på skärmen ----|                |
