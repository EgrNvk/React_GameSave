import type { GameSave } from '../types'

type SaveListProps = {
  saves: GameSave[]
}

function SaveList({ saves }: SaveListProps) {
  if (saves.length === 0) {
    return <p>Збережень поки немає</p>
  }

  return (
    <ul>
      {saves.map((save) => (
        <li key={save.id}>{save.gameName}</li>
      ))}
    </ul>
  )
}

export default SaveList