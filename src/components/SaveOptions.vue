<template>
  <view class="save-overlay" v-if="visible" @tap="close">
    <view class="save-sheet" @tap.stop>
      <text class="sheet-title">保存图纸</text>
      <view class="save-option" @tap="saveAsPNG">
        <text>保存为图片 (PNG)</text>
      </view>
      <view class="save-option" @tap="saveAsPDF">
        <text>保存为 PDF</text>
      </view>
      <view class="save-option cancel" @tap="close">
        <text>取消</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { store } from '../utils/store'
import { drawBlueprint } from '../utils/drawing-engine'
import { exportToPDF } from '../utils/pdf-exporter'

const visible = ref(false)

function open() {
  visible.value = true
}

function close() {
  visible.value = false
}

async function saveAsPNG() {
  if (!store.pixelData) return
  close()

  uni.showLoading({ title: '绘制图纸中...' })

  try {
    await drawBlueprint('exportCanvas', store.pixelData, store.beadCounts)

    uni.canvasToTempFilePath({
      canvasId: 'exportCanvas',
      success: (res) => {
        uni.hideLoading()
        uni.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: () => {
            uni.showToast({ title: '图纸已保存到相册', icon: 'success' })
          },
          fail: () => {
            uni.showModal({
              title: '需要相册权限',
              content: '请在设置中允许保存图片',
              confirmText: '去设置',
              success: (modalRes) => {
                if (modalRes.confirm) {
                  uni.openSetting({})
                }
              }
            })
          }
        })
      },
      fail: () => {
        uni.hideLoading()
        uni.showToast({ title: '保存失败', icon: 'error' })
      },
    })
  } catch {
    uni.hideLoading()
    uni.showToast({ title: '绘制失败', icon: 'error' })
  }
}

async function saveAsPDF() {
  if (!store.pixelData) return
  close()

  uni.showLoading({ title: '生成 PDF 中...' })

  try {
    await exportToPDF(
      'exportCanvas',
      store.pixelData,
      store.beadCounts,
      store.showGridLines
    )
    uni.hideLoading()
    uni.showToast({ title: 'PDF 已生成', icon: 'success' })
  } catch {
    uni.hideLoading()
    uni.showToast({ title: 'PDF 生成失败', icon: 'error' })
  }
}

defineExpose({ open, close })
</script>

<style scoped>
.save-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: flex-end;
  z-index: 100;
}
.save-sheet {
  width: 100%;
  background: #FFFFFF;
  border-radius: 24rpx 24rpx 0 0;
  padding: 32rpx 24rpx;
  padding-bottom: 64rpx;
}
.sheet-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
  display: block;
  text-align: center;
  margin-bottom: 24rpx;
}
.save-option {
  padding: 24rpx;
  text-align: center;
  font-size: 30rpx;
  color: #333;
  border-top: 1px solid #F0F0F0;
}
.save-option.cancel {
  color: #999;
  margin-top: 12rpx;
  border-top: 1px solid #F0F0F0;
}
</style>
