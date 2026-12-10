import { statuses } from "../../constants/statuses"
import type { FilterValue } from '../../types/types'

type StatusFilterProps = {
  value: FilterValue
  onChange: (value: FilterValue) => void
}

function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value as FilterValue)}>
      <option value="Усі ігри">Усі ігри</option>
      {statuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  )
}

export default StatusFilter