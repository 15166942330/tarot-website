<template>
  <view class="adjust-panel" v-if="store.hasImage">
    <GridSlider />
    <ColorSlider />
    <PaletteTags />
  </view>
</template>

<script setup lang="ts">
import { store } from '../utils/store'
import GridSlider from './GridSlider.vue'
import ColorSlider from './ColorSlider.vue'
import PaletteTags from './PaletteTags.vue'
</script>

<style scoped>
.adjust-panel {
  padding: 0 24rpx;
}
</style>
