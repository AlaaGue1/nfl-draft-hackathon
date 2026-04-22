import { useState } from 'react'
import Header from './components/Header'
import PlayerCard from './components/PlayerCard'
import './App.css'

const players = {
  QB: [
    { name: "Cam Williams", position: "QB", college: "Georgia", avgYards: 3840, avgPoints: 31.2, draftRank: 1, draftedTeam: "Tennessee Titans" },
    { name: "Marcus Elbe", position: "QB", college: "Ohio State", avgYards: 3510, avgPoints: 28.7, draftRank: 3, draftedTeam: "Cleveland Browns" },
    { name: "Darius Knox", position: "QB", college: "Alabama", avgYards: 3220, avgPoints: 25.1, draftRank: 7, draftedTeam: "New York Giants" },
  ],
  RB: [
    { name: "Jordan Speede", position: "RB", college: "LSU", avgYards: 1820, avgPoints: 18.4, draftRank: 2, draftedTeam: "Tennessee Titans" },
    { name: "DeShawn Morrow", position: "RB", college: "Penn State", avgYards: 1640, avgPoints: 16.1, draftRank: 5, draftedTeam: "New England Patriots" },
    { name: "Tre Hollins", position: "RB", college: "Michigan", avgYards: 1510, avgPoints: 14.8, draftRank: 9, draftedTeam: "Carolina Panthers" },
  ],
  WR: [
    { name: "Isaiah Rowe", position: "WR", college: "USC", avgYards: 1530, avgPoints: 14.6, draftRank: 4, draftedTeam: "Cleveland Browns" },
    { name: "Caleb Staton", position: "WR", college: "Florida", avgYards: 1390, avgPoints: 13.1, draftRank: 6, draftedTeam: "New England Patriots" },
    { name: "Marcus Webb", position: "WR", college: "Notre Dame", avgYards: 1250, avgPoints: 11.9, draftRank: 10, draftedTeam: "Carolina Panthers" },
  ],
}

const POSITIONS = ['QB', 'RB', 'WR']

function App() {
  const [activePos, setActivePos] = useState('QB')
  const [index, setIndex] = useState(0)

  const currentList = players[activePos]
  const currentPlayer = currentList[index]

  function handlePosSwitch(pos) {
    setActivePos(pos)
    setIndex(0)          // reset to first player on tab switch
  }

  function handlePrev() {
    setIndex(i => i - 1)
  }

  function handleNext() {
    setIndex(i => i + 1)
  }

  return (
    <div className="app-wrapper">
      <Header />
      <main className="stage">

        {/* position tabs */}
        <div className="tab-bar">
          {POSITIONS.map(pos => (
            <button
              key={pos}
              className={`tab-btn ${activePos === pos ? 'active' : ''}`}
              onClick={() => handlePosSwitch(pos)}
            >
              {pos}
            </button>
          ))}
        </div>

        {/* card — key swap triggers CSS entry animation */}
        <PlayerCard
          key={`${activePos}-${index}`}
          {...currentPlayer}
        />

        {/* prev / next + dots */}
        <div className="nav-row">
          <button
            className="nav-btn"
            onClick={handlePrev}
            disabled={index === 0}
          >
            ← Prev
          </button>

          <div className="nav-dots">
            {currentList.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <button
            className="nav-btn"
            onClick={handleNext}
            disabled={index === currentList.length - 1}
          >
            Next →
          </button>
        </div>

      </main>
    </div>
  )
}

export default App