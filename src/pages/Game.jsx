import { useEffect, useState } from "react";
import cardImages from "../data/cardImages";
import { generateCards } from "../utils/gameUtils";
import MemoryCard from "../components/MemoryCard";
import ResultModal from "../components/ResultModal";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Game() {
  const navigate = useNavigate(); 
   const { numberOfCards } = useParams();

  const totalCards = Number(numberOfCards);
  const [time, setTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [misses, setMisses] = useState(0);
  // const [processing, setProcessing] = useState(false);   
  console.log("Current Game State:", { 
    totalCards, 
    loadedCards: cards.length, 
    flippedCards, 
    matchedCards 
  });

  useEffect(() => {
    if (!gameStarted) return;

    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted]);

  useEffect(() => {
    const newCards = generateCards(
      totalCards,
      cardImages
    );

    setCards(newCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setMisses(0);
    setTime(0);
    setGameStarted(true);
  }, [totalCards]);

  useEffect(() => {
    // Jab poore 2 cards flip ho jayein 
    if (flippedCards.length === 2) {
      const firstCard = cards.find((item) => item.id === flippedCards[0]);
      const secondCard = cards.find((item) => item.id === flippedCards[1]);

      if (firstCard && secondCard) {

        const timer = setTimeout(() => {

          if (firstCard.pairId === secondCard.pairId) {
            // 1. Agar MATCH ho gaya: 2 seconds baad permanent match list mein daalo
            setMatchedCards((prev) => [...prev, firstCard.id, secondCard.id]);
          } else {
            // 2. Agar MATCH NAHI hua: 2 seconds baad Miss score barhao
            setMisses((prev) => prev + 1);
          }

          // Yeh dono cheezein har haal mein 2 seconds baad hi hongi
          setFlippedCards([]);
          setMoves((prev) => prev + 1);

        }, 2000); // 2 seconds absolute delay for everything

        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  useEffect(() => {
  if ( cards.length > 0 &&  matchedCards.length === cards.length ) {
    setGameStarted(false);

    saveGameResult(true);

    setGameCompleted(true);
    setShowResult(true);
  }
}, [matchedCards]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const saveGameResult = (completed) => {
    const result = {
      cards: totalCards,
      moves,
      misses,
      time,
      completed,
      date: new Date().toISOString(),
    };

    const previousResults =
      JSON.parse(localStorage.getItem("memoryGameResults")) || [];

    localStorage.setItem(
      "memoryGameResults",
      JSON.stringify([
        ...previousResults,
        result,
      ])
    );

    return result;
  };
  const processPreviousCards = (thirdCard) => {
    const firstCard = cards.find(
      (card) => card.id === flippedCards[0]
    );

    const secondCard = cards.find(
      (card) => card.id === flippedCards[1]
    );

    // One move is completed
    setMoves((prev) => prev + 1);

    // Check if they match
    const isMatch =
      firstCard.pairId === secondCard.pairId;

    if (isMatch) {
      // They stay permanently open
      setMatchedCards((prev) => [
        ...prev,
        firstCard.id,
        secondCard.id,
      ]);

      // The old two cards are no longer temporary flips
      setFlippedCards([thirdCard.id]);

      return;
    }

    // They don't match
    setMisses((prev) => prev + 1);


    // Keep them visible for a short time
    setTimeout(() => {
      setFlippedCards([thirdCard.id]);
    }, 100);
  };


  const handleCardClick = (card) => {
    // Don't allow clicks while previous cards are being processed
    //   if (processing) return;

    // Already matched
    if (matchedCards.includes(card.id)) return;

    // Already open
    if (flippedCards.includes(card.id)) return;

    // Two cards are already open
    if (flippedCards.length === 2) {
      processPreviousCards(card);
      return;
    }

    // Open first or second card
    setFlippedCards((prev) => [
      ...prev,
      card.id,
    ]);
  };

  const handleCancel = () => {
  setGameStarted(false);

  saveGameResult(false);

  setGameCompleted(false);
  setShowResult(true);
};
const handlePlayAgain = () => {
  const newCards = generateCards(
    totalCards,
    cardImages
  );

  setCards(newCards);

  setFlippedCards([]);
  setMatchedCards([]);
  setMoves(0);
  setMisses(0);
  setTime(0);

  setGameStarted(true);
  setGameCompleted(false);
  setShowResult(false);
};



  // const startGame = (noOfCards) => {
  //   const newCards = generateCards(noOfCards, cardImages);

  //   console.log(newCards);

  //   setCards(newCards);
  // };  
  const gridColsMap = { 12: 'grid-cols-4', 16: 'grid-cols-4', 20: 'grid-cols-5', 24: 'grid-cols-6', 28: 'grid-cols-7', 32: 'grid-cols-8' };

  return (
    <div className="min-h-screen bg-slate-900 md:p-10 p-2 text-white">
      <button
        onClick={handleCancel}
        className="
      rounded-lg
      bg-white/10
      px-4
      py-2
      text-sm
      font-medium
      text-slate-300
      transition
      hover:bg-white/20
      hover:text-white
    "
      >
        ← Leave Game
      </button>
<div className="flex flex-col justify-between min-h-[90dvh]  overflow-hidden md:p-4 md:max-w-4xl mx-auto   "> 
  
   <div className="w-full space-y-2">
    <div className="text-lg text-center font-bold">
      Memory Match
    </div>
    <div className="rounded-xl bg-white/10  md:p-4 py-4 text-center">
      <p className="text-sm text-slate-400">Cards</p>
      <p className="text-2xl font-bold">{cards.length}</p>
    </div>
  </div>      

   <div className="flex-1 flex items-center justify-center my-4">
    <div className={`grid ${gridColsMap[totalCards] || 'grid-cols-4'} gap-1 w-full`}>
      {cards.map((card) => (
        <MemoryCard
          key={card.id}
          card={card}
          isFlipped={
            flippedCards.includes(card.id) ||
            matchedCards.includes(card.id)
          }
          isMatched={matchedCards.includes(card.id)}
          onClick={handleCardClick}
        />
      ))}
    </div>
  </div>

   <div className="grid grid-cols-3 gap-4 w-full">
    <div className="rounded-xl bg-white/10 p-4 text-center">
      <p className="text-sm text-slate-400">Moves</p>
      <p className="text-2xl font-bold">{moves}</p>
    </div>

    <div className="rounded-xl bg-white/10 p-4 text-center">
      <p className="text-sm text-slate-400">Misses</p>
      <p className="text-2xl font-bold">{misses}</p>
    </div>

    <div className="rounded-xl bg-white/10 p-4 text-center">
      <p className="text-sm text-slate-400">Time</p>
      <p className="text-2xl font-bold">{formatTime(time)}</p>
    </div>
  </div>

</div>

      {showResult && (
  <ResultModal
    cards={totalCards}
    moves={moves}
    misses={misses}
    time={time}
    completed={gameCompleted}
    onPlayAgain={handlePlayAgain}
    onChangeLevel={() => navigate("/")}
  />
)}


    </div>
  );
}

export default Game;