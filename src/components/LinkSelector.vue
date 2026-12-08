<script setup>
import { store } from '@/store.js'
import GGLink from './GGLink.vue'
import PortalLink from './PortalLink.vue'
import TinkerLink from './TinkerLink.vue'

const props = defineProps(['id', 'name'])
</script>

<template>
  <TinkerLink v-if="store.preferredDb === 'tinker'" :id="props.id" :name="props.name" />
  <GGLink v-if="store.preferredDb === 'gg'" :id="props.id" :name="props.name" />
  <PortalLink v-if="store.preferredDb === 'portal'" :id="props.id" :name="props.name" />
</template>

<style scoped></style>
