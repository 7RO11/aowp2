<script setup>
const props = defineProps(['id', 'name'])
let isNamed = false
if (props.name) {
  isNamed = true
}
</script>
<!-- the name prop should be populated for guide pages -->
<template>
  <a :href="`https://prk.tinkeringidiot.com/items/${id}`" target="blank">{{
    isNamed ? name : 'TinkerTools Item Page'
  }}</a>
</template>

<style scoped></style>
