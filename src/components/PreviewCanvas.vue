<template>
  <view class="preview-container">
    <!-- 无图片状态 -->
    <view v-if="!store.hasImage" class="empty-state" @tap="chooseImage">
      <view class="empty-box">
        <text class="empty-text">点击上传照片</text>
        <text class="empty-sub">开始创作拼豆图纸</text>
      </view>
    </view>

    <!-- 有图片状态：Canvas 预览 -->
    <view v-else class="canvas-wrapper">
      <canvas
        id="previewCanvas"
        canvas-id="previewCanvas"
        class="preview-canvas"
        :style="{ width: canvasSize + 'px', height: canvasSize + 'px' }"
      />
      <view v-if="store.isProcessing" class="processing-overlay">
        <text class="processing-text">处理中...</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { store } from '../utils/store'
import { pixelizeWithCanvas } from '../utils/pixelizer'
import { quantizeColors } from '../utils/color-quantizer'
import { mapToBrandPalette, loadPalette } from '../utils/palette-mapper'
import type { PixelGrid } from '../utils/types'

const canvasSize = ref(375)

function chooseImage() {
  uni.showActionSheet({
    itemList: ['从手机相册选择', '拍照'],
    success: (res) => {
      const sourceType = res.tapIndex === 0 ? 'album' : 'camera'
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: [sourceType as 'album' | 'camera'],
        success: (imgRes) => {
          const tempPath = imgRes.tempFilePaths[0]
          uni.compressImage({
            src: tempPath,
            quality: 80,
            compressedWidth: 1024,
            success: (compressed) => {
              store.sourceImage = tempPath
              store.croppedImage = compressed.tempFilePath
              store.hasImage = true
              processImage()
            },
            fail: () => {
              store.sourceImage = tempPath
              store.croppedImage = tempPath
              store.hasImage = true
              processImage()
            }
          })
        },
      })
    },
  })
}

async function processImage() {
  if (!store.croppedImage) return
  store.isProcessing = true

  try {
    const pixelData = await pixelizeWithCanvas(
      'previewCanvas',
      store.croppedImage,
      store.gridWidth,
      store.gridHeight
    )
    store.pixelData = pixelData

    const { colorMap } = quantizeColors(pixelData, store.colorCount)
    store.colorMap = colorMap

    if (store.activePalette !== 'generic') {
      const brandColors = await loadPalette(store.activePalette)
      store.beadCounts = mapToBrandPalette(colorMap, brandColors)
    } else {
      store.beadCounts = colorMap
    }

    drawPreview(pixelData)
  } finally {
    store.isProcessing = false
  }
}

function drawPreview(pixelData: PixelGrid) {
  const ctx = uni.createCanvasContext('previewCanvas')
  const { width, height, cells } = pixelData
  const cellSize = Math.floor(canvasSize.value / Math.max(width, height))

  ctx.clearRect(0, 0, canvasSize.value, canvasSize.value)

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const { r, g, b } = cells[row][col]
      ctx.setFillStyle(`rgb(${r},${g},${b})`)
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize)
    }
  }

  ctx.draw()
}

// 监听参数变化，增量更新
watch(
  () => [store.gridWidth, store.gridHeight],
  () => { if (store.hasImage) processImage() }
)

watch(
  () => store.colorCount,
  () => {
    if (store.hasImage && store.pixelData) {
      store.isProcessing = true
      const { colorMap } = quantizeColors(store.pixelData, store.colorCount)
      store.colorMap = colorMap
      drawPreview(store.pixelData)
      store.isProcessing = false
    }
  }
)

watch(
  () => store.activePalette,
  async () => {
    if (store.hasImage && store.colorMap.length > 0) {
      if (store.activePalette !== 'generic') {
        const brandColors = await loadPalette(store.activePalette)
        store.beadCounts = mapToBrandPalette(store.colorMap, brandColors)
      } else {
        store.beadCounts = store.colorMap
      }
    }
  }
)
</script>

<style scoped>
.preview-container {
  margin: 24rpx;
}
.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400rpx;
}
.empty-box {
  width: 100%;
  height: 400rpx;
  border: 3rpx dashed #E0E0E0;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #FFFFFF;
}
.empty-text {
  font-size: 32rpx;
  color: #999;
  margin-bottom: 8rpx;
}
.empty-sub {
  font-size: 24rpx;
  color: #CCC;
}
.canvas-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
}
.preview-canvas {
  border-radius: 8rpx;
  background: #FFF;
}
.processing-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255,255,255,0.7);
  border-radius: 8rpx;
}
.processing-text {
  font-size: 28rpx;
  color: #999;
}
</style>
