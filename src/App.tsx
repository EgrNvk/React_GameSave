import { useState } from 'react'
import GameStatistics from './components/GameStatistics/GameStatistics'
import SaveDetails from './components/SaveDetails/SaveDetails'
import SaveForm from './components/SaveForm/SaveForm'
import SaveList from './components/SaveList/SaveList'
import SearchBar from './components/SearchBar/SearchBar'
import SortSelect from './components/SortSelect/SortSelect'
import StatusFilter from './components/StatusFilter/StatusFilter'
import { loadSaves, storeSaves } from './utils/storage'
import type { FilterValue, GameSave, SortValue } from './types/types'

function App() {
  const [saves, setSaves] = useState<GameSave[]>(loadSaves)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterValue>('Усі ігри')
  const [sort, setSort] = useState<SortValue>('none')

  const editingSave = saves.find((save) => save.id === editingId)
  const selectedSave = saves.find((save) => save.id === selectedId)
  const visibleSaves = saves.filter(
    (save) =>
      save.gameName.toLowerCase().includes(search.trim().toLowerCase()) &&
      (filter === 'Усі ігри' || save.status === filter),
  )
  const sortedSaves = visibleSaves.toSorted((a, b) => {
    if (sort === 'none') {
      return 0
    }
    if (sort === 'gameName') {
      return a.gameName.localeCompare(b.gameName, 'uk')
    }
    return b[sort] - a[sort]
  })

  function updateSaves(nextSaves: GameSave[]) {
    setSaves(nextSaves)
    storeSaves(nextSaves)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingId(null)
  }

  function toggleNewForm() {
    setIsFormOpen(editingId !== null || !isFormOpen)
    setEditingId(null)
  }

  function submitSave(data: Omit<GameSave, 'id'>) {
    if (editingId) {
      updateSaves(saves.map((save) => (save.id === editingId ? { ...data, id: editingId } : save)))
    } else {
      updateSaves([...saves, { ...data, id: crypto.randomUUID() }])
    }
    closeForm()
  }

  function editSave(id: string) {
    setEditingId(id)
    setIsFormOpen(true)
  }

  function deleteSave(id: string) {
    updateSaves(saves.filter((save) => save.id !== id))
    if (id === editingId) {
      closeForm()
    }
  }

  return (
    <main>
      <h1>GameSave</h1>
      <button type="button" onClick={toggleNewForm}>
        Додати збереження
      </button>
      {isFormOpen && (
        <SaveForm key={editingId ?? 'new'} initialData={editingSave} onSave={submitSave} />
      )}
      <GameStatistics saves={saves} />
      <SearchBar value={search} onChange={setSearch} />
      <StatusFilter value={filter} onChange={setFilter} />
      <SortSelect value={sort} onChange={setSort} />
      <SaveList
        saves={sortedSaves}
        emptyMessage={saves.length === 0 ? 'Збережень поки немає' : 'Нічого не знайдено'}
        onEdit={editSave}
        onDelete={deleteSave}
        onContinue={setSelectedId}
      />
      {selectedSave && <SaveDetails save={selectedSave} onClose={() => setSelectedId(null)} />}
    </main>
  )
}

export default App