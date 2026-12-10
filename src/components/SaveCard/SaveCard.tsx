import type { GameSave } from '../../types/types'
import './SaveCard.css'

type SaveCardProps = {
  save: GameSave
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onContinue: (id: string) => void
}

function SaveCard({ save, onEdit, onDelete, onContinue }: SaveCardProps) {
  return (
    <li className="save-card">
      <h3>{save.gameName}</h3>
      <p>Персонаж: {save.characterName}</p>
      <p>Рівень: {save.level}</p>
      <p>Награно годин: {save.hours}</p>
      <p>Статус: {save.status}</p>
      <p>Проходження: {save.progress}%</p>
      <div className="progress">
        <div className="progress-fill" style={{ width: `${save.progress}%` }} />
      </div>
      <div className="save-card-actions">
        <button type="button" onClick={() => onContinue(save.id)}>
          Продовжити гру
        </button>
        <button type="button" className="secondary" onClick={() => onEdit(save.id)}>
          Редагувати
        </button>
        <button type="button" className="danger" onClick={() => onDelete(save.id)}>
          Видалити
        </button>
      </div>
    </li>
  )
}

export default SaveCard