import type { PixelGrid, RGB } from './types'

/**
 * 将图片像素化为指定网格大小的 RGB 矩阵。
 * 每个格子采样中心点的颜色作为该格子的代表色。
 */
export async function pixelize(
  imagePath: string,
  gridWidth: number,
  gridHeight: number
): Promise<PixelGrid> {
  return new Promise((resolve, reject) => {
    uni.getImageInfo({
      src: imagePath,
      success: (imgInfo) => {
        const imgW = imgInfo.width
        const imgH = imgInfo.height

        const canvas = uni.createOffscreenCanvas({
          type: '2d',
          width: gridWidth,
          height: gridHeight
        })
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('无法获取 Canvas 上下文'))
          return
        }

        const img = canvas.createImage()
        img.onload = () => {
          ctx.drawImage(img, 0, 0, gridWidth, gridHeight)
          const imageData = ctx.getImageData(0, 0, gridWidth, gridHeight)
          const cells: RGB[][] = []

          for (let row = 0; row < gridHeight; row++) {
            const rowCells: RGB[] = []
            for (let col = 0; col < gridWidth; col++) {
              const idx = (row * gridWidth + col) * 4
              rowCells.push({
                r: imageData.data[idx],
                g: imageData.data[idx + 1],
                b: imageData.data[idx + 2],
              })
            }
            cells.push(rowCells)
          }

          resolve({ width: gridWidth, height: gridHeight, cells })
        }
        img.onerror = () => reject(new Error('图片加载失败'))
        img.src = imagePath
      },
      fail: (err) => reject(err),
    })
  })
}

/**
 * 使用微信原生 Canvas 进行像素化处理（兼容方案，用于 uni-app 小程序端）
 */
export function pixelizeWithCanvas(
  canvasId: string,
  imagePath: string,
  gridWidth: number,
  gridHeight: number
): Promise<PixelGrid> {
  return new Promise((resolve, reject) => {
    const ctx = uni.createCanvasContext(canvasId)

    uni.getImageInfo({
      src: imagePath,
      success: (imgInfo) => {
        ctx.drawImage(imagePath, 0, 0, gridWidth, gridHeight)
        ctx.draw(false, () => {
          uni.canvasGetImageData({
            canvasId,
            x: 0,
            y: 0,
            width: gridWidth,
            height: gridHeight,
            success: (res) => {
              const cells: RGB[][] = []
              for (let row = 0; row < gridHeight; row++) {
                const rowCells: RGB[] = []
                for (let col = 0; col < gridWidth; col++) {
                  const idx = (row * gridWidth + col) * 4
                  rowCells.push({
                    r: res.data[idx],
                    g: res.data[idx + 1],
                    b: res.data[idx + 2],
                  })
                }
                cells.push(rowCells)
              }
              resolve({ width: gridWidth, height: gridHeight, cells })
            },
            fail: reject,
          })
        })
      },
      fail: reject,
    })
  })
}
