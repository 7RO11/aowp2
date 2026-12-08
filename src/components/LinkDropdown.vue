<script setup>
import { store } from '@/store'
</script>

<script setup></script>

<template>
  <span>Preferred Database: </span>
  <select>
    <option @click="store.setDb('tinker')" :selected="store.preferredDb === 'tinker'">
      TinkerTools PRK
    </option>
    <option @click="store.setDb('gg')" :selected="store.preferredDb === 'gg'">PRK.gg</option>
    <option @click="store.setDb('portal')" :selected="store.preferredDb === 'portal'">
      Project Rubi-ka Portal
    </option>
  </select>
</template>

<style scoped>
select {
  margin-top: 1em;
}
</style>
