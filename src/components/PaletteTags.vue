<template>
  <view class="palette-tags">
    <text class="section-label">品牌色板</text>
    <view class="tags-row">
      <view
        v-for="p in palettes"
        :key="p.key"
        class="tag"
        :class="{ active: store.activePalette === p.key }"
        @tap="selectPalette(p.key)"
      >
        <text>{{ p.name }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { store } from '../utils/store'

const palettes = [
  { key: 'generic', name: '通用色板' },
  { key: 'hama', name: 'Hama' },
  { key: 'perler', name: 'Perler' },
  { key: 'artkal', name: 'Artkal' },
]

function selectPalette(key: string) {
  if (store.activePalette !== key) {
    store.activePalette = key
  }
}
</script>

<style scoped>
.palette-tags {
  background: #FFFFFF;
  border-radius: 12rpx;
  padding: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.section-label {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 12rpx;
}
.tags-row {
  display: flex;
  gap: 12rpx;
  flex-wrap: wrap;
}
.tag {
  padding: 8rpx 24rpx;
  border: 1.5px solid #E0E0E0;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #999;
}
.tag.active {
  border-color: #FF6B8A;
  color: #FF6B8A;
  background: #FFF0F3;
}
</style>
