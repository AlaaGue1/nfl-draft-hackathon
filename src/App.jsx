import { useState } from 'react'
import './App.css'
import PlayerCard from './components/PlayerCard';

export default function App() {
  return (
    <div style={{ padding: '2rem', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <PlayerCard
        name="Cam Williams"
        position="QB"
        college="Georgia"
        avgYards={3840}
        avgPoints={31.2}
        draftRank={1}
        draftedTeam="Tennessee Titans"
      />
    </div>
  );
}
