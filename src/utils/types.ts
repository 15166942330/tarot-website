export interface RGB {
  r: number
  g: number
  b: number
}

export interface PixelGrid {
  width: number
  height: number
  cells: RGB[][]
}

export interface ColorEntry {
  rgb: RGB
  hex: string
  count: number
  brandCode?: string
  brandName?: string
}

export interface BrandColor {
  code: string
  name: string
  rgb: [number, number, number]
}

export interface AppState {
  sourceImage: string
  croppedImage: string
  gridWidth: number
  gridHeight: number
  gridLocked: boolean
  colorCount: number
  activePalette: string
  pixelData: PixelGrid | null
  colorMap: ColorEntry[]
  beadCounts: ColorEntry[]
  hasImage: boolean
  isProcessing: boolean
  showGridLines: boolean
}

export interface DrawingOptions {
  showGridLines: boolean
  gridLineColor: string
  gridLineWidth: number
  showHoleMarkers: boolean
  cellSize: number
}
