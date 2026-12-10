import { statuses } from '../constants/statuses'
import type { GameSave } from '../types/types'

const STORAGE_KEY = 'gamesave_data'

function isGameSave(value: unknown): value is GameSave {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const save = value as GameSave

  return (
    typeof save.id === 'string' &&
    typeof save.gameName === 'string' &&
    typeof save.characterName === 'string' &&
    typeof save.level === 'number' &&
    typeof save.hours === 'number' &&
    typeof save.progress === 'number' &&
    statuses.includes(save.status) &&
    typeof save.description === 'string'
  )
}

export function loadSaves(): GameSave[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(data) ? data.filter(isGameSave) : []
  } catch (error) {
    console.error('Не вдалося прочитати збереження', error)
    return []
  }
}

export function storeSaves(saves: GameSave[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves))
}