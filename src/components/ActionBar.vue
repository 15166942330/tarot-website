<template>
  <view class="action-bar" v-if="store.hasImage">
    <view class="btn btn-outline" @tap="goToList">
      <text>颜色清单</text>
    </view>
    <view class="btn btn-primary" @tap="openSaveOptions">
      <text>保存图纸</text>
    </view>
    <SaveOptions ref="saveOptionsRef" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { store } from '../utils/store'
import SaveOptions from './SaveOptions.vue'

const saveOptionsRef = ref<InstanceType<typeof SaveOptions>>()

function goToList() {
  uni.navigateTo({ url: '/pages/color-list/color-list' })
}

function openSaveOptions() {
  saveOptionsRef.value?.open()
}
</script>

<style scoped>
.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 16rpx;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  background: #FFFFFF;
  box-shadow: 0 -2rpx 12rpx rgba(0,0,0,0.06);
}
.btn {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  border-radius: 16rpx;
  font-size: 30rpx;
}
.btn-outline {
  border: 1.5px solid #FF6B8A;
  color: #FF6B8A;
  background: #FFF;
}
.btn-primary {
  background: #FF6B8A;
  color: #FFF;
  box-shadow: 0 2rpx 8rpx rgba(255,107,138,0.3);
}
</style>
