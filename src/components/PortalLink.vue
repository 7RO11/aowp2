<script setup>
const props = defineProps(['id', 'name'])
let isNamed = false
if (props.name) {
  isNamed = true
}
</script>
<!-- in the event prk portal gets rebranded again -->
<!-- the name prop should be populated for guide pages -->
<template>
  <a :href="`https://portal.project-rk.com/Servers/ItemDetail/ithaca/${id}`" target="blank">{{
    isNamed ? name : 'Portal Item Page'
  }}</a>
</template>

<style scoped></style>
