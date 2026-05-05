<template>
  <view class="page">
    <!-- 导航栏 -->
    <view class="nav-bar">
      <text class="nav-title">拼豆图纸</text>
      <text class="nav-help" @tap="goHelp">?</text>
    </view>

    <!-- 预览画布 -->
    <PreviewCanvas />

    <!-- 珠子计数 -->
    <BeadCounter />

    <!-- 调节面板 -->
    <AdjustPanel />

    <!-- 隐藏画布用于导出 -->
    <canvas
      id="exportCanvas"
      canvas-id="exportCanvas"
      style="position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;"
    />

    <!-- 底部操作栏 -->
    <ActionBar />
  </view>
</template>

<script setup lang="ts">
import PreviewCanvas from '../../components/PreviewCanvas.vue'
import BeadCounter from '../../components/BeadCounter.vue'
import AdjustPanel from '../../components/AdjustPanel.vue'
import ActionBar from '../../components/ActionBar.vue'

function goHelp() {
  uni.navigateTo({ url: '/pages/help/help' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #FFF8E7;
  padding-top: 88rpx;
  padding-bottom: 120rpx;
}
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #FFF8E7;
  z-index: 10;
}
.nav-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #333;
}
.nav-help {
  position: absolute;
  right: 24rpx;
  font-size: 32rpx;
  color: #999;
  width: 48rpx;
  height: 48rpx;
  text-align: center;
  line-height: 48rpx;
  border: 1.5px solid #CCC;
  border-radius: 50%;
}
</style>
