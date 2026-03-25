<script setup lang="ts">
defineProps<{
  svg: string
}>()
</script>

<template>
  <div class="flex h-full w-full items-center justify-center overflow-auto bg-white p-4">
    <div v-if="svg" v-html="svg" />
    <div v-else class="text-gray-400">預覽區域</div>
  </div>
</template>

<style scoped></style>
