const KEYS = {
  SETTINGS: 'bead_settings',
  HISTORY: 'bead_history',
}

interface UserSettings {
  defaultGridWidth: number
  defaultGridHeight: number
  defaultColorCount: number
  showGridLines: boolean
  gridLineColor: string
  gridLineWidth: number
}

const defaultSettings: UserSettings = {
  defaultGridWidth: 32,
  defaultGridHeight: 32,
  defaultColorCount: 16,
  showGridLines: true,
  gridLineColor: '#CCCCCC',
  gridLineWidth: 0.5,
}

export function saveSettings(settings: Partial<UserSettings>): void {
  const current = loadSettings()
  const merged = { ...current, ...settings }
  uni.setStorageSync(KEYS.SETTINGS, JSON.stringify(merged))
}

export function loadSettings(): UserSettings {
  try {
    const raw = uni.getStorageSync(KEYS.SETTINGS)
    if (raw) {
      return { ...defaultSettings, ...JSON.parse(raw) }
    }
  } catch { /* ignore */ }
  return { ...defaultSettings }
}

export interface HistoryEntry {
  id: string
  thumbnail: string
  gridWidth: number
  gridHeight: number
  colorCount: number
  createdAt: number
}

const MAX_HISTORY = 20

export function saveHistory(entry: HistoryEntry): void {
  const history = loadHistory()
  history.unshift(entry)
  if (history.length > MAX_HISTORY) {
    history.splice(MAX_HISTORY)
  }
  uni.setStorageSync(KEYS.HISTORY, JSON.stringify(history))
}

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = uni.getStorageSync(KEYS.HISTORY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return []
}

export function clearHistory(): void {
  uni.removeStorageSync(KEYS.HISTORY)
}
