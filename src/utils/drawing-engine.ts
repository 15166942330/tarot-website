import type { PixelGrid, ColorEntry, DrawingOptions } from './types'

const defaultOptions: DrawingOptions = {
  showGridLines: true,
  gridLineColor: '#CCCCCC',
  gridLineWidth: 0.5,
  showHoleMarkers: false,
  cellSize: 16,
}

/**
 * 在 Canvas 上绘制完整拼豆图纸（网格 + 网格线 + 图例 + 底部标注）
 */
export function drawBlueprint(
  canvasId: string,
  pixelData: PixelGrid,
  colorMap: ColorEntry[],
  options: Partial<DrawingOptions> = {}
): Promise<void> {
  const opts = { ...defaultOptions, ...options }
  const { width, height, cells } = pixelData
  const cellSize = opts.cellSize
  const legendWidth = 140
  const footerHeight = 40
  const padding = 10

  const canvasW = width * cellSize + legendWidth + padding * 2
  const canvasH = height * cellSize + footerHeight + padding * 2

  return new Promise((resolve, reject) => {
    const ctx = uni.createCanvasContext(canvasId)

    // 白色背景
    ctx.setFillStyle('#FFFFFF')
    ctx.fillRect(0, 0, canvasW, canvasH)

    // 绘制网格块
    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        const { r, g, b } = cells[row][col]
        ctx.setFillStyle(`rgb(${r},${g},${b})`)
        ctx.fillRect(
          padding + col * cellSize,
          padding + row * cellSize,
          cellSize,
          cellSize
        )
      }
    }

    // 绘制网格线
    if (opts.showGridLines) {
      ctx.setStrokeStyle(opts.gridLineColor)
      ctx.setLineWidth(opts.gridLineWidth)
      for (let row = 0; row <= height; row++) {
        ctx.beginPath()
        ctx.moveTo(padding, padding + row * cellSize)
        ctx.lineTo(padding + width * cellSize, padding + row * cellSize)
        ctx.stroke()
      }
      for (let col = 0; col <= width; col++) {
        ctx.beginPath()
        ctx.moveTo(padding + col * cellSize, padding)
        ctx.lineTo(padding + col * cellSize, padding + height * cellSize)
        ctx.stroke()
      }
    }

    // 绘制图例（右侧）
    const legendX = padding + width * cellSize + 10
    const legendY = padding
    const maxLegendItems = Math.min(colorMap.length, 20)

    ctx.setFillStyle('#333333')
    ctx.setFontSize(10)
    ctx.fillText('图例', legendX, legendY + 10)

    for (let i = 0; i < maxLegendItems; i++) {
      const entry = colorMap[i]
      const y = legendY + 25 + i * 18

      // 色块
      ctx.setFillStyle(entry.hex)
      ctx.fillRect(legendX, y, 14, 14)
      ctx.setStrokeStyle('#CCCCCC')
      ctx.setLineWidth(0.5)
      ctx.strokeRect(legendX, y, 14, 14)

      // 名称
      ctx.setFillStyle('#333333')
      ctx.setFontSize(9)
      const label = entry.brandCode
        ? `${entry.brandCode} ${entry.brandName || ''}`
        : entry.hex
      ctx.fillText(label, legendX + 18, y + 11)

      // 数量
      ctx.fillText(`x${entry.count}`, legendX + 95, y + 11)
    }

    // 底部标注
    const footerY = padding + height * cellSize + 8
    ctx.setFillStyle('#999999')
    ctx.setFontSize(10)
    ctx.fillText(`网格 ${width}x${height}`, padding, footerY + 14)
    const total = colorMap.reduce((s, e) => s + e.count, 0)
    ctx.fillText(`总 ${total} 颗`, padding + 100, footerY + 14)
    ctx.fillText(`${colorMap.length} 色`, padding + 180, footerY + 14)

    ctx.draw(false, () => resolve())
  })
}
