import { statuses } from '../types'

function StatusFilter() {
  return (
    <select>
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