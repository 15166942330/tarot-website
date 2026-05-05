<template>
  <view class="grid-slider">
    <view class="slider-header">
      <text class="slider-label">网格尺寸</text>
      <view class="lock-btn" @tap="toggleLock">
        <text>{{ store.gridLocked ? '锁定' : '解锁' }}</text>
      </view>
    </view>
    <view class="slider-row">
      <text class="dim-label">宽</text>
      <slider
        class="slider"
        :value="store.gridWidth"
        :min="10"
        :max="100"
        :step="1"
        activeColor="#FF6B8A"
        backgroundColor="#E0E0E0"
        blockSize="20"
        @change="onWidthChange"
      />
      <text class="dim-value">{{ store.gridWidth }}</text>
    </view>
    <view class="slider-row">
      <text class="dim-label">高</text>
      <slider
        class="slider"
        :value="store.gridHeight"
        :min="10"
        :max="100"
        :step="1"
        activeColor="#5BA4E6"
        backgroundColor="#E0E0E0"
        blockSize="20"
        @change="onHeightChange"
      />
      <text class="dim-value">{{ store.gridHeight }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { store } from '../utils/store'

let debounceTimer: number | null = null

function toggleLock() {
  store.gridLocked = !store.gridLocked
}

function onWidthChange(e: { detail: { value: number } }) {
  const val = e.detail.value
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    store.gridWidth = val
    if (store.gridLocked) {
      store.gridHeight = val
    }
  }, 50) as unknown as number
}

function onHeightChange(e: { detail: { value: number } }) {
  if (store.gridLocked) return
  const val = e.detail.value
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    store.gridHeight = val
  }, 50) as unknown as number
}
</script>

<style scoped>
.grid-slider {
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
  margin-bottom: 12rpx;
}
.slider-label {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}
.lock-btn {
  font-size: 24rpx;
  color: #FF6B8A;
  padding: 4rpx 16rpx;
  border: 1px solid #FF6B8A;
  border-radius: 20rpx;
}
.slider-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 8rpx;
}
.dim-label {
  font-size: 24rpx;
  color: #999;
  width: 32rpx;
}
.slider {
  flex: 1;
}
.dim-value {
  font-size: 28rpx;
  color: #333;
  width: 48rpx;
  text-align: right;
}
</style>
