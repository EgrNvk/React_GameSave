import { useState } from 'react'
import GameStatistics from './components/GameStatistics'
import SaveList from './components/SaveList'
import SearchBar from './components/SearchBar'
import StatusFilter from './components/StatusFilter'
import SaveForm from './components/SaveForm'
import type { GameSave } from './types'

function App() {
  const [saves, setSaves] = useState<GameSave[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)

  function addSave(data: Omit<GameSave, 'id'>) {
    setSaves([...saves, { ...data, id: crypto.randomUUID() }])
    setIsFormOpen(false)
  }

  return (
    <main>
      <h1>GameSave</h1>
      <button type="button" onClick={() => setIsFormOpen(!isFormOpen)}>
        Додати збереження
      </button>
      {isFormOpen && <SaveForm onSave={addSave} />}
      <GameStatistics />
      <SearchBar />
      <StatusFilter />
      <SaveList saves={saves} />
    </main>
  )
}

export default App