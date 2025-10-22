// =================================
// FRÅGOR - STARTER DATA
// =================================


export const questions = [
  {
    id: 1,
    category: "Historia",
    question: "Vilken förare vann det allra första Formel 1-världsmästerskapet år 1950?",
    options: ["Juan Manuel Fangio", "Giuseppe Farina", "Alberto Ascari", "Stirling Moss"],
    correctAnswer: 1,
  },
  {
    id: 2,
    category: "F1 2025",
    question: "Vem blev världsmästare i Formel 1 år 2024?",
    options: ["Max Verstappen", "Lando Norris", "Lewis Hamilton", "Charles Leclerc"],
    correctAnswer: 0,
  },
  {
    id: 3,
    category: "Banor",
    question: "Vilken bana är den längsta på F1-kalendern?",
    options: ["Spa-Francorchamps", "Suzuka", "Silverstone", "Baku City Circuit"],
    correctAnswer: 0,
  },
  {
    id: 4,
    category: "Teknik",
    question: "Vad gör KERS-systemet som användes på 2010-talet?",
    options: [
      "Förbättrar bromsar",
      "Lagrar energi vid inbromsning för extra kraft",
      "Kyler motorn",
      "Kontrollerar aerodynamiken",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    category: "Stall",
    question: "Vilket år gjorde Red Bull Racing sin F1-debut?",
    options: ["2000", "2002", "2005", "2008"],
    correctAnswer: 2,
  },
  {
    id: 6,
    category: "Regler",
    question: "Vad betyder en svart flagga med orange cirkel?",
    options: [
      "Du blir diskvalificerad",
      "Tekniskt fel – gå till depån",
      "Loppet stoppas",
      "Bilen har fått en punktering",
    ],
    correctAnswer: 1,
  },
  {
    id: 7,
    category: "Historia",
    question: "Hur många världsmästartitlar vann Michael Schumacher?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2,
  },
  {
    id: 8,
    category: "Däck",
    question: "Vilken färg har regndäcken (full wet)?",
    options: ["Grön", "Blå", "Orange", "Röd"],
    correctAnswer: 1,
  },
  {
    id: 9,
    category: "Förare",
    question: "Vilken förare vann sitt första lopp i Kanada 2007?",
    options: ["Lewis Hamilton", "Fernando Alonso", "Felipe Massa", "Robert Kubica"],
    correctAnswer: 0,
  },
  {
    id: 10,
    category: "Bilar",
    question: "Vilket år förbjöds turbomotorer första gången i F1?",
    options: ["1989", "1993", "1999", "2004"],
    correctAnswer: 0,
  },
  {
    id: 11,
    category: "Strategi",
    question: "Vad är den maximala poängen en förare kan få i ett lopp i dagens system (2025)?",
    options: ["25", "26", "28", "30"],
    correctAnswer: 0,
  },
  {
    id: 12,
    category: "Banor",
    question: "Vilken bana körs under natten i Singapore Grand Prix?",
    options: ["Marina Bay Street Circuit", "Jeddah Corniche Circuit", "Baku", "Qatar Circuit"],
    correctAnswer: 0,
  },
  {
    id: 13,
    category: "Förare",
    question: "Vilken förare körde för både McLaren och Ferrari under sin karriär?",
    options: ["Fernando Alonso", "Jenson Button", "Lando Norris", "Sebastian Vettel"],
    correctAnswer: 0,
  },
  {
    id: 14,
    category: "Regler",
    question: "Hur länge får en förare stå still i depån vid en 10-sekunders stop-and-go-straff?",
    options: ["5 sekunder", "10 sekunder", "15 sekunder", "Så länge de vill"],
    correctAnswer: 1,
  },
  {
    id: 15,
    category: "Historia",
    question: "Vilken bana har arrangerat flest F1-lopp i historien?",
    options: ["Monaco", "Silverstone", "Monza", "Spa-Francorchamps"],
    correctAnswer: 2,
  },
];

  // TODO: Lägg till minst 12 frågor till (totalt 15)
  // TIPS: Följ samma struktur som ovan
  // TIPS: Använd olika kategorier (JavaScript, HTML, CSS, Webb)
  // TIPS: correctAnswer är index i options-arrayen (börjar på 0)





// Funktion för att hämta alla frågor
export function getAllQuestions() {
  return questions;
}


