<template>
  <view class="page">
    <view class="section">
      <text class="section-title">如何使用</text>
      <text class="section-text">1. 点击预览区上传照片或拍照</text>
      <text class="section-text">2. 裁剪出想要制作拼豆的区域</text>
      <text class="section-text">3. 调节网格尺寸和颜色数量</text>
      <text class="section-text">4. 查看珠子清单并保存图纸</text>
    </view>
    <view class="section">
      <text class="section-title">颜色映射原理</text>
      <text class="section-text">系统使用 K-Means 聚类算法将照片颜色归约为指定数量的代表色，每个网格取其中心点颜色后映射到最接近的聚类中心。</text>
    </view>
    <view class="section">
      <text class="section-title">品牌色板</text>
      <text class="section-text">通用色板：使用量化后的 RGB 颜色直接显示。</text>
      <text class="section-text">Hama/Perler/Artkal：使用 CIE76 色差算法将量化颜色映射到各品牌的实际珠子颜色。</text>
    </view>
    <view class="section">
      <text class="section-title">提示</text>
      <text class="section-text">建议上传清晰、光线均匀的照片。网格数越大，图纸越精细，但所需拼豆种类和数量也越多。</text>
    </view>
  </view>
</template>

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
  display: block;
  margin-bottom: 12rpx;
}
.section-text {
  font-size: 26rpx;
  color: #666;
  display: block;
  line-height: 1.8;
  margin-bottom: 4rpx;
}
</style>
