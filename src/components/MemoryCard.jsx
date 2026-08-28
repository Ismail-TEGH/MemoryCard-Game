function MemoryCard({ card, isFlipped, isMatched, onClick }) {
  return (
    <button
      onClick={() => onClick(card)}
      disabled={isMatched}
      className="aspect-square w-full [perspective:1000px]"
    >
      <div
        className={`
          relative h-full w-full
          transition-transform duration-400
          [transform-style:preserve-3d]
          ${isFlipped ? "[transform:rotateY(180deg)]" : ""}
        `}
      >

        {/* Front */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            rounded-md  md:rounded-2xl
            bg-blue-600
            text-4xl
            shadow-lg
            [backface-visibility:hidden]
          "
        >
          ?
        </div>

        {/* Back */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            overflow-hidden
            rounded-md  md:rounded-2xl
            bg-white
            shadow-lg
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
          "
        >
          <img
            src={card.image}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

      </div>
    </button>
  );
}

export default MemoryCard;