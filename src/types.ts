export type SaveStatus = 'Не розпочато' | 'У процесі' | 'Пройдено' | 'Призупинено'

export const statuses: SaveStatus[] = ['Не розпочато', 'У процесі', 'Пройдено', 'Призупинено']

export type GameSave = {
  id: string
  gameName: string
  characterName: string
  level: number
  hours: number
  progress: number
  status: SaveStatus
  description: string
}