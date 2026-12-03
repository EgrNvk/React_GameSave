import type { GameSave } from '../types'
import SaveCard from './SaveCard'

type SaveListProps = {
  saves: GameSave[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onContinue: (id: string) => void
}

function SaveList({ saves, onEdit, onDelete, onContinue }: SaveListProps) {
  if (saves.length === 0) {
    return <p>Збережень поки немає</p>
  }

  return (
    <ul>
      {saves.map((save) => (
        <SaveCard
          key={save.id}
          save={save}
          onEdit={onEdit}
          onDelete={onDelete}
          onContinue={onContinue}
        />
      ))}
    </ul>
  )
}

export default SaveList