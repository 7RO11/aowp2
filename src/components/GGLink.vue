<script setup>
const props = defineProps(['id', 'name'])
let isNamed = false
if (props.name) {
  isNamed = true
}
</script>
<!-- the name prop should be populated for guide pages -->
<template>
  <a :href="`https://prk.gg/items/item/?id=${id}`" target="blank">{{
    isNamed ? name : 'PRK.gg Item Page'
  }}</a>
</template>

<style scoped></style>
