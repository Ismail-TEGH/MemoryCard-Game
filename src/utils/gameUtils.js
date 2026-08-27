export function shuffleCards(cards) {
 const shuffled = [...cards];

 for( let i=shuffled.length-1;i>0 ;i--){
    const j = Math.floor(Math.random()*(i+1));
      [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
 }
 

  return shuffled;
}
 


export function generateCards(numberOfCards, images) {
  const numberOfPairs = numberOfCards / 2;

  const pairs = [];

  for (let i = 0; i < numberOfPairs; i++) {
    const image = images[i % images.length];

    pairs.push({
      pairId: i,
      image,
    });

    pairs.push({
      pairId: i,
      image,
    });
  }

  const shuffled = shuffleCards(pairs);

  return shuffled.map((card, index) => ({
    id: index,
    pairId: card.pairId,
    image: card.image,
  }));
}