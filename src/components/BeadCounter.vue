<template>
  <view class="bead-counter" v-if="store.hasImage" @tap="goToList">
    <text class="counter-text">
      共 {{ totalCount }} 颗 · {{ store.colorMap.length }} 色
    </text>
    <text class="counter-arrow">></text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { store } from '../utils/store'

const totalCount = computed(() =>
  store.colorMap.reduce((sum, entry) => sum + entry.count, 0)
)

function goToList() {
  uni.navigateTo({ url: '/pages/color-list/color-list' })
}
</script>

<style scoped>
.bead-counter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 24rpx;
  margin: 0 24rpx;
  background: #FFFFFF;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.counter-text {
  font-size: 28rpx;
  color: #333;
}
.counter-arrow {
  font-size: 28rpx;
  color: #CCC;
}
</style>
