import { reactive } from 'vue'
import type { AppState } from './types'

export const store = reactive<AppState>({
  sourceImage: '',
  croppedImage: '',
  gridWidth: 32,
  gridHeight: 32,
  gridLocked: true,
  colorCount: 16,
  activePalette: 'generic',
  pixelData: null,
  colorMap: [],
  beadCounts: [],
  hasImage: false,
  isProcessing: false,
  showGridLines: true,
})

export function resetStore(): void {
  store.sourceImage = ''
  store.croppedImage = ''
  store.gridWidth = 32
  store.gridHeight = 32
  store.gridLocked = true
  store.colorCount = 16
  store.activePalette = 'generic'
  store.pixelData = null
  store.colorMap = []
  store.beadCounts = []
  store.hasImage = false
  store.isProcessing = false
  store.showGridLines = true
}
