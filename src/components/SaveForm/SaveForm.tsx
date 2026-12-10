import { useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { statuses } from "../../constants/statuses"
import type { GameSave, SaveStatus } from '../../types/types'

type SaveFormProps = {
  initialData?: GameSave
  onSave: (data: Omit<GameSave, 'id'>) => void
}

const initialValues = {
  gameName: '',
  characterName: '',
  level: '1',
  hours: '0',
  progress: '0',
  status: statuses[0],
  description: '',
}

function SaveForm({ initialData, onSave }: SaveFormProps) {
  const [values, setValues] = useState(
    initialData
      ? {
          gameName: initialData.gameName,
          characterName: initialData.characterName,
          level: String(initialData.level),
          hours: String(initialData.hours),
          progress: String(initialData.progress),
          status: initialData.status,
          description: initialData.description,
        }
      : initialValues,
  )

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave({
      ...values,
      level: Number(values.level),
      hours: Number(values.hours),
      progress: Number(values.progress),
      status: values.status as SaveStatus,
    })
    setValues(initialValues)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Назва гри
        <input name="gameName" value={values.gameName} onChange={handleChange} required autoFocus />
      </label>
      <label>
        Назва персонажа
        <input name="characterName" value={values.characterName} onChange={handleChange} required />
      </label>
      <label>
        Рівень персонажа
        <input type="number" name="level" min="1" value={values.level} onChange={handleChange} required />
      </label>
      <label>
        Награні години
        <input type="number" name="hours" min="0" step="any" value={values.hours} onChange={handleChange} required />
      </label>
      <label>
        Відсоток проходження
        <input type="number" name="progress" min="0" max="100" value={values.progress} onChange={handleChange} required />
      </label>
      <label>
        Статус гри
        <select name="status" value={values.status} onChange={handleChange}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label>
        Опис поточного прогресу
        <textarea name="description" rows={3} value={values.description} onChange={handleChange} />
      </label>
      <button type="submit">Зберегти</button>
    </form>
  )
}

export default SaveForm