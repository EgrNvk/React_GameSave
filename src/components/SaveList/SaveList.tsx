import type { GameSave } from '../../types/types'
import SaveCard from '../SaveCard/SaveCard'

type SaveListProps = {
  saves: GameSave[]
  emptyMessage: string
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onContinue: (id: string) => void
}

function SaveList({ saves, emptyMessage, onEdit, onDelete, onContinue }: SaveListProps) {
  if (saves.length === 0) {
    return <p>{emptyMessage}</p>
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