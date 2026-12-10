import type { GameSave } from '../../types/types'
import './GameStatistics.css'

type GameStatisticsProps = {
  saves: GameSave[]
}

function GameStatistics({ saves }: GameStatisticsProps) {
  const completedCount = saves.filter((save) => save.status === 'Пройдено').length
  const totalHours = saves.reduce((sum, save) => sum + save.hours, 0)
  const totalProgress = saves.reduce((sum, save) => sum + save.progress, 0)
  const averageProgress = saves.length ? Math.round(totalProgress / saves.length) : 0
  const bestSave = saves.reduce<GameSave | undefined>(
    (best, save) => (!best || save.progress > best.progress ? save : best),
    undefined,
  )

  return (
    <section>
      <h2>Статистика профілю</h2>
      <div className="statistics">
        <p>Усього ігор: {saves.length}</p>
        <p>Пройдено ігор: {completedCount}</p>
        <p>Награно годин: {Number(totalHours.toFixed(2))}</p>
        <p>Середнє проходження: {averageProgress}%</p>
        <p>
          Найбільший прогрес: {bestSave ? `${bestSave.gameName} (${bestSave.progress}%)` : 'немає'}
        </p>
      </div>
    </section>
  )
}

export default GameStatistics