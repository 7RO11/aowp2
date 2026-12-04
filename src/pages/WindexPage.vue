<script setup>
import NavBar from '@/components/NavBar.vue'
import { ref } from 'vue'
import { getIndex } from '@/dbFunctions'
import IndexItem from '@/components/IndexItem.vue'

const search = ref('')
const fakeDb = ref(getIndex())

function filterDbBySearch() {
  return fakeDb.value.filter((item) => item.name.toLowerCase().includes(search.value.toLowerCase()))
}
</script>

<template>
  <NavBar />
  <h2>Search: <input v-model="search" /></h2>
  <p>{{ fakeDb.length }} items loaded!</p>
  <div>
    <IndexItem v-for="item of filterDbBySearch()" :key="item" :item="item" />
  </div>
</template>

<style scoped>
div {
  display: flex;
}
</style>
