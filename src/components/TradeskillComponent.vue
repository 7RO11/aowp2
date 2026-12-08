<script setup>
import LinkSelector from './LinkSelector.vue'

defineProps([
  'sourceId',
  'targetId',
  'resultId',
  'sourceSrc',
  'targetSrc',
  'resultSrc',
  'source',
  'target',
  'result',
  'tradeskillInfo',
])
</script>

<template>
  <div class="fullContainer">
    <div>
      <img :src="`/icons/guides/${sourceSrc}.png`" />
      <h4><LinkSelector :id="sourceId" :name="source" /></h4>
    </div>
    <div class="big">+</div>
    <div>
      <img :src="`/icons/guides/${targetSrc}.png`" />
      <h4><LinkSelector :id="targetId" :name="target" /></h4>
    </div>
    <div class="big">=</div>
    <div>
      <img :src="`/icons/guides/${resultSrc}.png`" />
      <h4><LinkSelector :id="resultId" :name="result" /></h4>
    </div>
  </div>
  <div class="tradeskillInfo">
    {{ tradeskillInfo }}
  </div>
</template>

<style scoped>
.fullContainer {
  display: flex;
  align-items: baseline;
  justify-content: space-evenly;
}
@media screen and (min-width: 1024px) {
  .fullContainer {
    margin: 0 15% 0 15%;
  }
}
.fullContainer div {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 20%;
}
.tradeskillInfo {
  color: yellow;
  text-align: center;
}
@media (prefers-color-scheme: light) {
  .tradeskillInfo {
    color: orangered;
  }
}
.big {
  font-size: 2em;
}
</style>
