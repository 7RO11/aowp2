<script setup>
import { RouterLink } from 'vue-router'

defineProps(['item'])
</script>

<template>
  <RouterLink :to="`/item/${item.id}`"
    ><span><img :src="`/icons/${item.iconSrc}.png`" />{{ item.name }}</span></RouterLink
  >
</template>

<style scoped>
span {
  display: flex;
  align-items: center;
  padding: 4px 8px 4px 8px;
}

img {
  margin-right: 8px;
}

span:hover {
  cursor: pointer;
}

@media (prefers-color-scheme: dark) {
  span:hover {
    background-color: var(--border-color);
  }
}

@media (prefers-color-scheme: light) {
  span:hover {
    background-color: lightgray;
  }
}
</style>
