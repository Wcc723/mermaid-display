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
    class="flex items-center gap-2 border-t border-red-200 bg-red-50/80 px-5 py-2 text-sm text-red-600"
  >
    <span class="flex-1 font-mono text-xs leading-relaxed">{{ message }}</span>
    <button
      class="shrink-0 rounded-md px-2 py-1 text-red-400 transition-colors hover:bg-red-100 hover:text-red-600"
      @click="$emit('dismiss')"
    >
      &times;
    </button>
  </div>
</template>

<style scoped></style>
