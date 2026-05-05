<template>
  <view class="page">
    <!-- 信息卡片 -->
    <view class="info-card">
      <view class="info-row">
        <text class="info-label">网格</text>
        <text class="info-value">{{ store.gridWidth }} x {{ store.gridHeight }}</text>
      </view>
      <view class="info-row">
        <text class="info-label">总珠数</text>
        <text class="info-value">{{ totalCount }} 颗</text>
      </view>
      <view class="info-row">
        <text class="info-label">颜色数</text>
        <text class="info-value">{{ store.colorMap.length }} 色</text>
      </view>
      <view class="info-row" v-if="store.activePalette !== 'generic'">
        <text class="info-label">色板</text>
        <text class="info-value">{{ paletteName }}</text>
      </view>
    </view>

    <!-- 颜色清单 -->
    <view class="list-section">
      <text class="section-title">颜色清单</text>
      <ColorGrid />
    </view>

    <!-- 操作栏 -->
    <view class="bottom-bar">
      <view class="btn btn-outline" @tap="copyList">
        <text>复制清单</text>
      </view>
      <view class="btn btn-outline" @tap="shareList">
        <text>分享清单</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { store } from '../../utils/store'
import ColorGrid from '../../components/ColorGrid.vue'

const totalCount = computed(() =>
  store.colorMap.reduce((s, e) => s + e.count, 0)
)

const paletteName = computed(() => {
  const names: Record<string, string> = {
    generic: '通用', hama: 'Hama', perler: 'Perler', artkal: 'Artkal'
  }
  return names[store.activePalette] || store.activePalette
})

function copyList() {
  const list = (store.beadCounts.length > 0 ? store.beadCounts : store.colorMap)
  const text = list.map(e => {
    const name = e.brandCode ? `${e.brandName}(${e.brandCode})` : e.hex
    return `${name}：${e.count}颗`
  }).join('\n')

  uni.setClipboardData({
    data: text,
    success: () => {
      uni.showToast({ title: '已复制到剪贴板', icon: 'success' })
    },
  })
}

function shareList() {
  uni.showToast({ title: '请使用右上角分享', icon: 'none' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #FFF8E7;
  padding-bottom: 120rpx;
}
.info-card {
  background: #FFF;
  margin: 24rpx;
  padding: 24rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.info-row {
  display: flex;
  justify-content: space-between;
  padding: 8rpx 0;
}
.info-label {
  font-size: 26rpx;
  color: #999;
}
.info-value {
  font-size: 26rpx;
  color: #333;
  font-weight: 500;
}
.list-section {
  background: #FFF;
  margin: 0 24rpx;
  padding: 24rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.section-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 16rpx;
}
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 16rpx;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  background: #FFF;
  box-shadow: 0 -2rpx 12rpx rgba(0,0,0,0.06);
}
.btn {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  border-radius: 16rpx;
  font-size: 28rpx;
}
.btn-outline {
  border: 1.5px solid #FF6B8A;
  color: #FF6B8A;
  background: #FFF;
}
</style>
