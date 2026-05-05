<template>
  <scroll-view class="color-grid" scroll-y>
    <view
      v-for="(entry, idx) in displayList"
      :key="idx"
      class="color-row"
      @tap="highlightColor(entry.hex)"
      :class="{ highlighted: highlightedHex === entry.hex }"
    >
      <view
        class="color-swatch"
        :style="{ backgroundColor: entry.hex }"
      />
      <view class="color-info">
        <text class="color-name">
          {{ entry.brandCode ? entry.brandCode + ' ' + (entry.brandName || '') : entry.hex }}
        </text>
      </view>
      <text class="color-count">x {{ entry.count }}</text>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { store } from '../utils/store'

const highlightedHex = ref('')

const MAX_DISPLAY = 50

const displayList = computed(() => {
  const list = store.beadCounts.length > 0 ? store.beadCounts : store.colorMap
  return list.slice(0, MAX_DISPLAY)
})

function highlightColor(hex: string) {
  highlightedHex.value = hex
  setTimeout(() => { highlightedHex.value = '' }, 1500)
}
</script>

<style scoped>
.color-grid {
  max-height: 800rpx;
}
.color-row {
  display: flex;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1px solid #F5F5F5;
  transition: background 0.2s;
}
.color-row.highlighted {
  background: #FFF9C4;
}
.color-swatch {
  width: 48rpx;
  height: 48rpx;
  border-radius: 8rpx;
  border: 1px solid #E0E0E0;
  flex-shrink: 0;
}
.color-info {
  flex: 1;
  margin-left: 16rpx;
}
.color-name {
  font-size: 26rpx;
  color: #333;
}
.color-count {
  font-size: 26rpx;
  color: #666;
}
</style>
