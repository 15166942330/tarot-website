import type { PixelGrid, RGB, ColorEntry } from './types'

function rgbToHex(rgb: RGB): string {
  const toHex = (n: number) => n.toString(16).padStart(2, '0')
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`.toUpperCase()
}

function rgbDistance(a: RGB, b: RGB): number {
  const dr = a.r - b.r
  const dg = a.g - b.g
  const db = a.b - b.b
  return dr * dr + dg * dg + db * db
}

/**
 * K-Means++ 初始化：选择 k 个距离尽可能远的初始中心点
 */
function kmeansPlusPlus(colors: RGB[], k: number): RGB[] {
  const centers: RGB[] = []
  centers.push(colors[Math.floor(Math.random() * colors.length)])

  for (let i = 1; i < k; i++) {
    const distances: number[] = colors.map((c) => {
      let minDist = Infinity
      for (const center of centers) {
        const d = rgbDistance(c, center)
        if (d < minDist) minDist = d
      }
      return minDist
    })

    const totalDist = distances.reduce((sum, d) => sum + d, 0)
    let rand = Math.random() * totalDist
    for (let j = 0; j < colors.length; j++) {
      rand -= distances[j]
      if (rand <= 0) {
        centers.push(colors[j])
        break
      }
    }
    if (centers.length <= i) {
      centers.push(colors[colors.length - 1])
    }
  }

  return centers
}

/**
 * 使用 K-Means 聚类将颜色量化到指定数量。
 * 返回量化后的 PixelGrid 和颜色统计列表（按数量降序）。
 */
export function quantizeColors(
  pixelData: PixelGrid,
  targetCount: number
): { quantizedGrid: PixelGrid; colorMap: ColorEntry[] } {
  const { width, height, cells } = pixelData
  const allColors: RGB[] = []

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      allColors.push(cells[row][col])
    }
  }

  // 如果目标颜色数大于等于实际颜色数，直接统计返回
  const uniqueColors = new Map<string, RGB>()
  for (const c of allColors) {
    uniqueColors.set(`${c.r},${c.g},${c.b}`, c)
  }
  if (uniqueColors.size <= targetCount) {
    const colorMap = buildColorMap(allColors)
    return { quantizedGrid: pixelData, colorMap }
  }

  // K-Means 聚类
  let centers = kmeansPlusPlus(allColors, targetCount)
  const maxIterations = 10

  for (let iter = 0; iter < maxIterations; iter++) {
    const clusters: RGB[][] = centers.map(() => [])
    for (const c of allColors) {
      let minDist = Infinity
      let minIdx = 0
      for (let i = 0; i < centers.length; i++) {
        const d = rgbDistance(c, centers[i])
        if (d < minDist) {
          minDist = d
          minIdx = i
        }
      }
      clusters[minIdx].push(c)
    }

    let changed = false
    for (let i = 0; i < centers.length; i++) {
      if (clusters[i].length === 0) continue
      const avg: RGB = {
        r: Math.round(clusters[i].reduce((s, c) => s + c.r, 0) / clusters[i].length),
        g: Math.round(clusters[i].reduce((s, c) => s + c.g, 0) / clusters[i].length),
        b: Math.round(clusters[i].reduce((s, c) => s + c.b, 0) / clusters[i].length),
      }
      if (rgbDistance(avg, centers[i]) > 0) changed = true
      centers[i] = avg
    }

    if (!changed) break
  }

  // 构建量化后的网格
  const lookup = new Map<string, RGB>()
  const quantizedCells: RGB[][] = []
  for (let row = 0; row < height; row++) {
    const rowCells: RGB[] = []
    for (let col = 0; col < width; col++) {
      const original = cells[row][col]
      const key = `${original.r},${original.g},${original.b}`
      if (!lookup.has(key)) {
        let minDist = Infinity
        let nearest = centers[0]
        for (const c of centers) {
          const d = rgbDistance(original, c)
          if (d < minDist) {
            minDist = d
            nearest = c
          }
        }
        lookup.set(key, nearest)
      }
      rowCells.push(lookup.get(key)!)
    }
    quantizedCells.push(rowCells)
  }

  const allQuantized: RGB[] = []
  for (const row of quantizedCells) {
    for (const c of row) {
      allQuantized.push(c)
    }
  }

  return {
    quantizedGrid: { width, height, cells: quantizedCells },
    colorMap: buildColorMap(allQuantized),
  }
}

function buildColorMap(colors: RGB[]): ColorEntry[] {
  const countMap = new Map<string, { rgb: RGB; count: number }>()
  for (const c of colors) {
    const key = `${c.r},${c.g},${c.b}`
    const entry = countMap.get(key)
    if (entry) {
      entry.count++
    } else {
      countMap.set(key, { rgb: c, count: 1 })
    }
  }
  return Array.from(countMap.values())
    .map(({ rgb, count }) => ({
      rgb,
      hex: rgbToHex(rgb),
      count,
    }))
    .sort((a, b) => b.count - a.count)
}
