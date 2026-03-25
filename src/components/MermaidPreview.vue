<script setup lang="ts">
import { ref, watch } from 'vue'

defineProps<{
  svg: string
}>()

const scale = ref(1)
const translateX = ref(0)
const translateY = ref(0)
const isDragging = ref(false)
let dragStartX = 0
let dragStartY = 0
let startTranslateX = 0
let startTranslateY = 0

const MIN_SCALE = 0.1
const MAX_SCALE = 5

function onWheel(e: WheelEvent) {
  e.preventDefault()
  const delta = e.deltaY > 0 ? -0.1 : 0.1
  const newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale.value + delta))
  scale.value = Math.round(newScale * 100) / 100
}

function onMouseDown(e: MouseEvent) {
  if (e.button !== 0) return
  isDragging.value = true
  dragStartX = e.clientX
  dragStartY = e.clientY
  startTranslateX = translateX.value
  startTranslateY = translateY.value
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

function onMouseMove(e: MouseEvent) {
  if (!isDragging.value) return
  translateX.value = startTranslateX + (e.clientX - dragStartX) / scale.value
  translateY.value = startTranslateY + (e.clientY - dragStartY) / scale.value
}

function onMouseUp() {
  isDragging.value = false
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
}

function resetView() {
  scale.value = 1
  translateX.value = 0
  translateY.value = 0
}

function onDblClick() {
  resetView()
}

watch(
  () => scale.value,
  () => {},
)
</script>

<template>
  <div class="relative flex h-full flex-col">
    <div class="flex items-center border-b border-slate-200 bg-slate-50 px-3 py-1.5">
      <span class="text-xs font-medium text-slate-500">預覽</span>
    </div>

    <div
      class="min-h-0 flex-1 overflow-hidden bg-white"
      :class="{ 'cursor-grabbing': isDragging, 'cursor-grab': !isDragging }"
      @wheel="onWheel"
      @mousedown="onMouseDown"
      @dblclick="onDblClick"
    >
      <div
        v-if="svg"
        class="flex h-full w-full items-center justify-center"
        :style="{
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          transformOrigin: 'center center',
        }"
        v-html="svg"
      />
      <div v-else class="flex h-full items-center justify-center text-sm text-slate-300">
        輸入 Mermaid 語法以預覽圖表
      </div>
    </div>

    <button
      class="absolute bottom-3 right-3 rounded-md bg-white/90 px-2 py-1 text-xs font-medium text-slate-500 shadow-sm ring-1 ring-slate-200 backdrop-blur transition-colors hover:text-indigo-600"
      title="雙擊預覽區也可重置"
      @click="resetView"
    >
      {{ Math.round(scale * 100) }}%
    </button>
  </div>
</template>

<style scoped></style>
