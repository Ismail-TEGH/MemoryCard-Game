
function ResultModal({  cards,  moves,  misses,  time,  completed ,onPlayAgain ,   onChangeLevel,}) {
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
       <div className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/90
      p-4
      backdrop-blur-sm
    ">

      <div className="
        w-full max-w-md md:max-w-5xl 
        rounded-3xl
        bg-slate-900
        p-6 md:p-26
        ring-2
        ring-blue-500
        shadow-2xl
        text-white
      ">

        <div className="text-center">

          <div className="mb-2 text-4xl md:text-6xl">
            {completed ? "🎉" : "🏁"}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold">
            {completed
              ? "Game Completed!"
              : "Game Ended"}
          </h2>

          <p className="mt-1 text-sm md:text-lg text-slate-400">
            {completed
              ? "Great job! You found all the pairs."
              : "Here is your current result."}
          </p>

        </div>


        <div className="mt-6 grid grid-cols-2 gap-3 text-black">

          <div className="rounded-xl bg-amber-100 p-3 md:p-4 text-center">
            <p className="text-xs md:text-lg uppercase tracking-wider font-semibold text-amber-800">
              Cards
            </p>
            <p className="mt-0.5 text-xl md:text-2xl text-blue-600 font-bold">
              {cards}
            </p>
          </div>


          <div className="rounded-xl bg-amber-100 p-3 md:p-4 text-center">
            <p className="text-xs md:text-lg uppercase tracking-wider font-semibold text-amber-800">
              Moves
            </p>
            <p className="mt-0.5 text-xl md:text-2xl text-blue-600 font-bold">
              {moves}
            </p>
          </div>


          <div className="rounded-xl bg-amber-100 p-3 md:p-4 text-center">
            <p className="text-xs md:text-lg uppercase tracking-wider font-semibold text-amber-800">
              Misses
            </p>
            <p className="mt-0.5 text-xl md:text-2xl font-bold text-blue-600">
              {misses}
            </p>
          </div>


          <div className="rounded-xl bg-amber-100 p-3 md:p-4 text-center">
            <p className="text-xs md:text-lg uppercase tracking-wider font-semibold text-amber-800">
              Time
            </p>
            <p className="mt-0.5 text-xl md:text-2xl font-bold text-blue-600">
              {formatTime(time)}
            </p>
          </div>

        </div>


        <div className="mt-6 md:mt-16 flex flex-col sm:flex-row gap-3">
   <button
            onClick={onChangeLevel}
            className="
              rounded-xl
              w-full
              bg-white/10
              px-5 md:px-6 py-3 md:py-4
              font-semibold md:font-bold 
              text-white
              transition
              hover:bg-white/20
              active:scale-95
            "
          >
            Change Level
          </button>
          <button
            onClick={onPlayAgain}
            className="
              rounded-xl
              bg-blue-600
              px-5 md:px-6 py-3 md:py-4
              w-full
              font-semibold md:font-bold
              text-white
              transition
              hover:bg-blue-500
              active:scale-95
            "
          >
            Play Again
          </button>

       

        </div>

      </div>

    </div>
  );
}

export default ResultModal;