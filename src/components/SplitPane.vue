<script setup lang="ts">
import { ref, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    initialRatio?: number
    minRatio?: number
    maxRatio?: number
  }>(),
  {
    initialRatio: 50,
    minRatio: 20,
    maxRatio: 80,
  },
)

const ratio = ref(props.initialRatio)
const isDragging = ref(false)
const containerRef = ref<HTMLElement | null>(null)

const leftStyle = computed(() => ({ width: `${ratio.value}%` }))
const rightStyle = computed(() => ({ width: `${100 - ratio.value}%` }))

function onMouseDown(e: MouseEvent) {
  e.preventDefault()
  isDragging.value = true
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

function onMouseMove(e: MouseEvent) {
  if (!isDragging.value || !containerRef.value) return
  const rect = containerRef.value.getBoundingClientRect()
  const newRatio = ((e.clientX - rect.left) / rect.width) * 100
  ratio.value = Math.min(props.maxRatio, Math.max(props.minRatio, newRatio))
}

function onMouseUp() {
  isDragging.value = false
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
}

function onTouchStart(e: TouchEvent) {
  e.preventDefault()
  isDragging.value = true
  document.addEventListener('touchmove', onTouchMove)
  document.addEventListener('touchend', onTouchEnd)
}

function onTouchMove(e: TouchEvent) {
  if (!isDragging.value || !containerRef.value || !e.touches[0]) return
  const rect = containerRef.value.getBoundingClientRect()
  const newRatio = ((e.touches[0].clientX - rect.left) / rect.width) * 100
  ratio.value = Math.min(props.maxRatio, Math.max(props.minRatio, newRatio))
}

function onTouchEnd() {
  isDragging.value = false
  document.removeEventListener('touchmove', onTouchMove)
  document.removeEventListener('touchend', onTouchEnd)
}
</script>

<template>
  <div
    ref="containerRef"
    class="flex h-full w-full"
    :class="{ 'select-none': isDragging }"
  >
    <div :style="leftStyle" class="overflow-hidden">
      <slot name="left" />
    </div>
    <div
      class="w-1 shrink-0 cursor-col-resize bg-slate-200 transition-colors hover:bg-indigo-400"
      :class="{ 'bg-indigo-500': isDragging }"
      @mousedown="onMouseDown"
      @touchstart="onTouchStart"
    />
    <div :style="rightStyle" class="overflow-hidden">
      <slot name="right" />
    </div>
  </div>
</template>

<style scoped></style>
