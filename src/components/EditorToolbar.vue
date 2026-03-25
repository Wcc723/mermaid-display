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
  <div class="flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-2.5 shadow-sm">
    <h1 class="text-lg font-bold tracking-tight text-indigo-600">MermaidFlow</h1>

    <div class="mx-1 h-5 w-px bg-slate-200" />

    <label class="flex items-center gap-2 text-sm text-slate-600">
      <span class="font-medium">範例</span>
      <select
        :value="selectedTemplate"
        class="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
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
      class="rounded-lg bg-indigo-500 px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-indigo-600 hover:shadow disabled:cursor-not-allowed disabled:opacity-40"
      @click="$emit('export-svg')"
    >
      SVG
    </button>
    <button
      :disabled="!canExport"
      class="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-emerald-600 hover:shadow disabled:cursor-not-allowed disabled:opacity-40"
      @click="$emit('export-png')"
    >
      PNG
    </button>
  </div>
</template>

<style scoped></style>
