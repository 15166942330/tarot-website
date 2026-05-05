<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'
import { loadSettings } from './utils/storage'
import { store } from './utils/store'

onLaunch(() => {
  const settings = loadSettings()
  store.gridWidth = settings.defaultGridWidth
  store.gridHeight = settings.defaultGridHeight
  store.colorCount = settings.defaultColorCount
  store.showGridLines = settings.showGridLines
})
</script>

<style>
page {
  background: #FFF8E7;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 28rpx;
  color: #333;
}
</style>
