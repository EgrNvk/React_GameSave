import type { SortValue } from '../../types/types'
import './SortSelect.css'

type SortSelectProps = {
  value: SortValue
  onChange: (value: SortValue) => void
}

function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <select
      className="sort-select"
      value={value}
      onChange={(event) => onChange(event.target.value as SortValue)}
    >
      <option value="none">Без сортування</option>
      <option value="gameName">За назвою гри</option>
      <option value="hours">За кількістю награних годин</option>
      <option value="level">За рівнем персонажа</option>
      <option value="progress">За відсотком проходження</option>
    </select>
  )
}

export default SortSelect