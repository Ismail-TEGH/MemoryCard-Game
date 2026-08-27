import { useEffect, useState } from "react";
import cardImages from "../data/cardImages";
import { generateCards } from "../utils/gameUtils";
import MemoryCard from "../components/MemoryCard";

function  Game() {
  const [cards, setCards] = useState([]);
  const [selectedCards, setSelectedCards] = useState(12);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [misses, setMisses] = useState(0);
// const [processing, setProcessing] = useState(false);
 useEffect(() => {
  // Jab poore 2 cards flip ho jayein 
  if (flippedCards.length === 2) {
    const firstCard = cards.find((item) => item.id === flippedCards[0]);
    const secondCard = cards.find((item) => item.id === flippedCards[1]);

    if (firstCard && secondCard) {
      setMoves((prev)=> prev + 1)
      if (firstCard.pairId === secondCard.pairId) {
        // 1. Agar MATCH ho gaya: Unhein permanent match list mein daalo
        setMatchedCards((prev) => [...prev, firstCard.id, secondCard.id]);
        setFlippedCards([]); // Flipped list khali kar do taake naye cards chun sakein
      } else {
        setMisses((prev)=> prev + 1);
       
        // 2. Agar MATCH NAHI hua: 1 second ka timer lagao taake user dekh sake, phir band kar do
        const timer = setTimeout(() => {
          setFlippedCards([]);
          
        }, 2000);

        return () => clearTimeout(timer); // Cleanup timer
      } 
    }
  }
}, [flippedCards, cards]);



const handleCardClick = (card) => {
  // Don't allow clicks while previous cards are being processed
  if (processing) return;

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

  // const startGame = (noOfCards) => {
  //   const newCards = generateCards(noOfCards, cardImages);

  //   console.log(newCards);

  //   setCards(newCards);
  // };  
const cardOptions = [12, 16, 20, 24, 28, 32];
const gridColsMap = { 12: 'grid-cols-4', 16: 'grid-cols-4', 20: 'grid-cols-5', 24: 'grid-cols-6', 28: 'grid-cols-7', 32: 'grid-cols-8' };

  return (
    <div className="min-h-screen bg-slate-900 md:p-10 p-4 text-white">

      <div className="flex flex-wrap justify-center gap-3">
  {cardOptions.map((number) => (
    <button
      key={number}
      onClick={() => {
        setSelectedCards(number);

        const newCards = generateCards(   number,   cardImages  );

        setCards(newCards);
      }}
      className="rounded-lg bg-blue-400 px-5 py-3 font-semibold text-white hover:bg-blue-500"
    >
      {number}-CARDS
    </button>
  ))}
      </div>
   <div className="mb-6 grid grid-cols-3 gap-4">
       
       <div className="rounded-xl bg-white/10 p-4 text-center">
    <p className="text-sm text-slate-400">
      Cards
    </p>

    <p className="text-2xl font-bold">
      {cards.length}
    </p>
      </div>

       <div className="rounded-xl bg-white/10 p-4 text-center">
       <p className="text-sm text-slate-400">
         Moves
        </p>

       <p className="text-2xl font-bold">
        {moves}
        </p>
        </div>

        <div className="rounded-xl bg-white/10 p-4 text-center">
        <p className="text-sm text-slate-400">
         Misses
          </p>

         <p className="text-2xl font-bold">
          {misses}
         </p>
       </div>

      </div>
      <div className={`mt-8 grid ${gridColsMap[selectedCards] || 'grid-cols-4'} max-w-6xl m-auto gap-1`}>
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
  );
}

export default Game;