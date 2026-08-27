import React from 'react'
import { useNavigate } from "react-router-dom";

function Home() {
     const navigate = useNavigate();
       const cardOptions = [12, 16, 20, 24, 28, 32];

    
  return (
    <main className="min-h-screen bg-slate-900 px-4 py-10 text-white">

      <div className="mx-auto max-w-4xl">

        <div className="text-center">

          <h1 className="text-4xl font-bold md:text-5xl">
            Memory Match
          </h1>

          <p className="mt-3 text-slate-400">
            Test your memory and find all the pairs.
          </p>

        </div>

        <div className="mt-12">

          <h2 className="mb-6 text-center text-xl font-semibold">
            Choose Number of Cards
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

            {cardOptions.map((number) => (

              <button
                key={number}
                onClick={() => navigate(`/game/${number}`)}
                className="
                  rounded-2xl
                  bg-white/10
                  p-6
                  transition
                  hover:scale-105
                  hover:bg-white/20
                "
              >
                <span className="block text-3xl font-bold">
                  {number}
                </span>

                <span className="mt-1 block text-sm text-slate-400">
                  Cards
                </span>

              </button>

            ))}

          </div>

        </div>

      </div>

    </main>
  )
}

export default Home
