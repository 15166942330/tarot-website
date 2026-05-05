<template>
  <view class="page">
    <view class="section">
      <text class="section-title">默认参数</text>
      <view class="setting-row">
        <text class="setting-label">默认网格宽度</text>
        <input class="setting-input" type="number" v-model="settings.defaultGridWidth" />
      </view>
      <view class="setting-row">
        <text class="setting-label">默认网格高度</text>
        <input class="setting-input" type="number" v-model="settings.defaultGridHeight" />
      </view>
      <view class="setting-row">
        <text class="setting-label">默认颜色数</text>
        <input class="setting-input" type="number" v-model="settings.defaultColorCount" />
      </view>
    </view>

    <view class="section">
      <text class="section-title">显示</text>
      <view class="setting-row">
        <text class="setting-label">显示网格线</text>
        <switch :checked="settings.showGridLines" @change="toggleGridLines" color="#FF6B8A" />
      </view>
    </view>

    <view class="save-btn" @tap="save">
      <text>保存设置</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { loadSettings, saveSettings } from '../../utils/storage'

const settings = reactive(loadSettings())

function toggleGridLines(e: { detail: { value: boolean } }) {
  settings.showGridLines = e.detail.value
}

function save() {
  saveSettings({ ...settings })
  uni.showToast({ title: '已保存', icon: 'success' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #FFF8E7;
  padding: 24rpx;
}
.section {
  background: #FFF;
  padding: 24rpx;
  border-radius: 12rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}
.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 16rpx;
}
.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 0;
  border-bottom: 1px solid #F5F5F5;
}
.setting-label {
  font-size: 26rpx;
  color: #333;
}
.setting-input {
  width: 120rpx;
  text-align: right;
  font-size: 26rpx;
  color: #333;
  border: 1px solid #E0E0E0;
  border-radius: 8rpx;
  padding: 4rpx 12rpx;
}
.save-btn {
  margin-top: 32rpx;
  padding: 24rpx;
  text-align: center;
  background: #FF6B8A;
  color: #FFF;
  border-radius: 16rpx;
  font-size: 30rpx;
  box-shadow: 0 2rpx 8rpx rgba(255,107,138,0.3);
}
</style>
