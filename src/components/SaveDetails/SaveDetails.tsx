import type { GameSave } from '../../types/types'
import './SaveDetails.css'

type SaveDetailsProps = {
  save: GameSave
  onClose: () => void
}

function SaveDetails({ save, onClose }: SaveDetailsProps) {
  return (
    <div className="details-overlay">
      <div className="details" role="dialog" aria-modal="true">
        <h2>{save.gameName}</h2>
        <p>Персонаж: {save.characterName}</p>
        <p>Рівень: {save.level}</p>
        <p>Награно годин: {save.hours}</p>
        <p>Статус: {save.status}</p>
        <p>Проходження: {save.progress}%</p>
        <p className="details-description">Опис: {save.description || 'відсутній'}</p>
        <button type="button" onClick={onClose}>
          Закрити
        </button>
      </div>
    </div>
  )
}

export default SaveDetails