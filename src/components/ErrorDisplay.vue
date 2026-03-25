<script setup lang="ts">
defineProps<{
  message: string | null
}>()

defineEmits<{
  dismiss: []
}>()
</script>

<template>
  <div
    v-if="message"
    class="flex items-center gap-2 border-t border-red-300 bg-red-50 px-4 py-2 text-sm text-red-700"
  >
    <span class="flex-1 font-mono text-xs">{{ message }}</span>
    <button
      class="shrink-0 rounded px-2 py-1 text-red-500 hover:bg-red-100"
      @click="$emit('dismiss')"
    >
      &times;
    </button>
  </div>
</template>

<style scoped></style>
