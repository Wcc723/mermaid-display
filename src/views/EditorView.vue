<script setup lang="ts">
import { watch } from 'vue'
import { useDiagramStore } from '@/stores/useDiagramStore'
import { useMermaidRenderer } from '@/composables/useMermaidRenderer'
import { useExport } from '@/composables/useExport'
import EditorToolbar from '@/components/EditorToolbar.vue'
import SplitPane from '@/components/SplitPane.vue'
import MermaidEditor from '@/components/MermaidEditor.vue'
import MermaidPreview from '@/components/MermaidPreview.vue'
import ErrorDisplay from '@/components/ErrorDisplay.vue'

const store = useDiagramStore()
const { render } = useMermaidRenderer()
const { downloadSvg, downloadPng } = useExport()

let debounceTimer: ReturnType<typeof setTimeout> | undefined

async function renderDiagram() {
  store.isRendering = true
  try {
    const { svg } = await render(store.code)
    store.setRenderedSvg(svg)
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e)
    store.setError(message)
  } finally {
    store.isRendering = false
  }
}

watch(
  () => store.code,
  () => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(renderDiagram, 300)
  },
  { immediate: true },
)

function onUpdateCode(value: string) {
  store.updateCode(value)
}

function onSelectTemplate(key: string) {
  store.loadTemplate(key)
}

function onExportSvg() {
  downloadSvg(store.renderedSvg)
}

async function onExportPng() {
  await downloadPng(store.renderedSvg)
}
</script>

<template>
  <div class="flex h-screen flex-col">
    <EditorToolbar
      :selected-template="store.selectedTemplate"
      :can-export="store.canExport"
      @select-template="onSelectTemplate"
      @export-svg="onExportSvg"
      @export-png="onExportPng"
    />

    <SplitPane class="flex-1">
      <template #left>
        <MermaidEditor :model-value="store.code" @update:model-value="onUpdateCode" />
      </template>
      <template #right>
        <MermaidPreview :svg="store.renderedSvg" />
      </template>
    </SplitPane>

    <ErrorDisplay :message="store.error" @dismiss="store.clearError()" />
  </div>
</template>

<style scoped></style>
