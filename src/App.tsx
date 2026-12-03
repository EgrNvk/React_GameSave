import { useState } from 'react'
import GameStatistics from './components/GameStatistics'
import SaveList from './components/SaveList'
import SearchBar from './components/SearchBar'
import StatusFilter from './components/StatusFilter'
import type { GameSave } from './types'

function App() {
  const [saves] = useState<GameSave[]>([])

  return (
    <main>
      <h1>GameSave</h1>
      <button type="button">Додати збереження</button>
      <GameStatistics />
      <SearchBar />
      <StatusFilter />
      <SaveList saves={saves} />
    </main>
  )
}

export default App