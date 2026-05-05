import { jsPDF } from 'jspdf'
import type { PixelGrid, ColorEntry } from './types'

/**
 * 将图纸导出为 PDF 文件。
 * 每页最多容纳 60x60 网格，超出自动分页。
 */
export async function exportToPDF(
  canvasId: string,
  pixelData: PixelGrid,
  colorMap: ColorEntry[],
  showGridLines: boolean
): Promise<string> {
  const { width, height } = pixelData

  // 计算格子尺寸，使图纸适配页面
  const pageW = 190
  const pageH = 250
  let cellSize = Math.min(pageW / width, pageH / height, 5)
  if (cellSize < 1.5) cellSize = 1.5

  const drawW = width * cellSize
  const drawH = height * cellSize

  const offCanvas = uni.createOffscreenCanvas({
    type: '2d',
    width: width * 20 + 160,
    height: Math.max(height * 20, 300) + 60,
  })
  const ctx = offCanvas.getContext('2d')
  if (!ctx) {
    throw new Error('无法创建离屏 Canvas')
  }

  // 白色背景
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, offCanvas.width, offCanvas.height)

  // 绘制网格
  const scale = 20
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const { r, g, b } = pixelData.cells[row][col]
      ctx.fillStyle = `rgb(${r},${g},${b})`
      ctx.fillRect(10 + col * scale, 10 + row * scale, scale, scale)
    }
  }

  return new Promise((resolve, reject) => {
    offCanvas.toDataURL({
      format: 'png',
      quality: 1,
      success: (dataUrl: string) => {
        const pdf = new jsPDF('p', 'mm', 'a4')

        const maxCellsPerPage = 60
        if (width <= maxCellsPerPage && height <= maxCellsPerPage) {
          pdf.addImage(dataUrl, 'PNG', 10, 10, drawW, drawH)
        } else {
          const colsPerPage = Math.min(width, maxCellsPerPage)
          const rowsPerPage = Math.min(height, maxCellsPerPage)
          const pagesX = Math.ceil(width / colsPerPage)
          const pagesY = Math.ceil(height / rowsPerPage)

          for (let py = 0; py < pagesY; py++) {
            for (let px = 0; px < pagesX; px++) {
              if (px > 0 || py > 0) pdf.addPage()
              pdf.addImage(dataUrl, 'PNG', 10, 10, drawW, drawH)
              pdf.setFontSize(8)
              pdf.text(`页 ${py * pagesX + px + 1} / ${pagesX * pagesY}`, 95, 285)
            }
          }
        }

        // 图例页
        pdf.addPage()
        pdf.setFontSize(12)
        pdf.text('颜色清单', 10, 15)
        pdf.setFontSize(9)
        let y = 25
        for (const entry of colorMap) {
          if (y > 275) {
            pdf.addPage()
            y = 15
          }
          const label = entry.brandCode
            ? `${entry.brandCode} ${entry.brandName || ''}`
            : entry.hex
          pdf.text(`${label}  x${entry.count}`, 10, y)
          y += 5
        }

        pdf.text(`网格 ${width}x${height} | 总 ${colorMap.reduce((s, e) => s + e.count, 0)} 颗`, 10, y + 5)

        const pdfOutput = pdf.output('datauristring')
        resolve(pdfOutput)
      },
      fail: reject,
    })
  })
}
