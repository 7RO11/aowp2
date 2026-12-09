<script setup>
import LinkSelector from './LinkSelector.vue'

defineProps([
  'firstId',
  'secondId',
  'thirdId',
  'fourthId',
  'fifthId',
  'firstSrc',
  'secondSrc',
  'thirdSrc',
  'fourthSrc',
  'fifthSrc',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
])
</script>

<template>
  <div class="fullContainer">
    <div v-if="first">
      <img :src="`/icons/guides/${firstSrc}.png`" />
      <h4><LinkSelector :id="firstId" :name="first" /></h4>
    </div>
    <div v-if="second">
      <img :src="`/icons/guides/${secondSrc}.png`" />
      <h4><LinkSelector :id="secondId" :name="second" /></h4>
    </div>
    <div v-if="third">
      <img :src="`/icons/guides/${thirdSrc}.png`" />
      <h4><LinkSelector :id="thirdId" :name="third" /></h4>
    </div>
    <div v-if="fourth">
      <img :src="`/icons/guides/${fourthSrc}.png`" />
      <h4><LinkSelector :id="fourthId" :name="fourth" /></h4>
    </div>
    <div v-if="fifth">
      <img :src="`/icons/guides/${fifthSrc}.png`" />
      <h4><LinkSelector :id="fifthId" :name="fifth" /></h4>
    </div>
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
</style>
