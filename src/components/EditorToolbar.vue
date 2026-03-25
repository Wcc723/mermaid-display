<script setup lang="ts">
import { TEMPLATES } from '@/data/templates'

defineProps<{
  selectedTemplate: string
  canExport: boolean
}>()

defineEmits<{
  'select-template': [key: string]
  'export-svg': []
  'export-png': []
}>()
</script>

<template>
  <div class="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2">
    <h1 class="text-lg font-semibold text-gray-800">Mermaid Display</h1>

    <div class="mx-2 h-5 w-px bg-gray-300" />

    <label class="flex items-center gap-2 text-sm text-gray-600">
      範例模板
      <select
        :value="selectedTemplate"
        class="rounded border border-gray-300 bg-white px-2 py-1 text-sm"
        @change="$emit('select-template', ($event.target as HTMLSelectElement).value)"
      >
        <option v-for="t in TEMPLATES" :key="t.key" :value="t.key">
          {{ t.label }}
        </option>
      </select>
    </label>

    <div class="flex-1" />

    <button
      :disabled="!canExport"
      class="rounded bg-blue-500 px-3 py-1 text-sm text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
      @click="$emit('export-svg')"
    >
      SVG
    </button>
    <button
      :disabled="!canExport"
      class="rounded bg-green-500 px-3 py-1 text-sm text-white transition-colors hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-40"
      @click="$emit('export-png')"
    >
      PNG
    </button>
  </div>
</template>

<style scoped></style>
