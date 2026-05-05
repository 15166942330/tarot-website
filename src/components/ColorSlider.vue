<template>
  <view class="color-slider">
    <view class="slider-header">
      <text class="slider-label">颜色数量</text>
      <text class="color-value">{{ store.colorCount }} 色</text>
    </view>
    <slider
      class="slider"
      :value="store.colorCount"
      :min="4"
      :max="64"
      :step="4"
      activeColor="#66BB6A"
      backgroundColor="#E0E0E0"
      blockSize="20"
      @change="onColorChange"
    />
    <view class="slider-marks">
      <text>4</text>
      <text>16</text>
      <text>32</text>
      <text>48</text>
      <text>64</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { store } from '../utils/store'

let debounceTimer: number | null = null

function onColorChange(e: { detail: { value: number } }) {
  const val = Math.round(e.detail.value / 4) * 4
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    store.colorCount = Math.max(4, Math.min(64, val))
  }, 50) as unknown as number
}
</script>

<style scoped>
.color-slider {
  background: #FFFFFF;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.slider-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}
.slider-label {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}
.color-value {
  font-size: 26rpx;
  color: #66BB6A;
  font-weight: 500;
}
.slider {
  width: 100%;
}
.slider-marks {
  display: flex;
  justify-content: space-between;
  font-size: 20rpx;
  color: #ccc;
  padding: 0 8rpx;
}
</style>
