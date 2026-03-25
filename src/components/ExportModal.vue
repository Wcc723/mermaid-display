<script setup lang="ts">
import { ref, watch } from 'vue'
import { useExport } from '@/composables/useExport'

const props = defineProps<{
  visible: boolean
  type: 'svg' | 'png'
  svgString: string
}>()

const emit = defineEmits<{
  close: []
}>()

const { downloadSvg, generatePngDataUrl, downloadPng, copyImageToClipboard, copyTextToClipboard } =
  useExport()

const pngDataUrl = ref('')
const copied = ref(false)
const loading = ref(false)

watch(
  () => [props.visible, props.type] as const,
  async ([visible, type]) => {
    copied.value = false
    pngDataUrl.value = ''
    if (visible && type === 'png' && props.svgString) {
      loading.value = true
      try {
        pngDataUrl.value = await generatePngDataUrl(props.svgString)
      } finally {
        loading.value = false
      }
    }
  },
  { immediate: true },
)

async function onCopy() {
  if (props.type === 'svg') {
    await copyTextToClipboard(props.svgString)
  } else {
    await copyImageToClipboard(pngDataUrl.value)
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

function onDownload() {
  if (props.type === 'svg') {
    downloadSvg(props.svgString)
  } else {
    downloadPng(pngDataUrl.value)
  }
}

function onBackdropClick(e: MouseEvent) {
  if (e.target === e.currentTarget) {
    emit('close')
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="visible"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
        @click="onBackdropClick"
      >
        <div class="mx-4 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
          <div class="flex items-center justify-between border-b border-slate-200 px-5 py-3">
            <h2 class="text-sm font-semibold text-slate-700">
              {{ type === 'svg' ? 'SVG 匯出' : 'PNG 匯出' }}
            </h2>
            <button
              class="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              @click="$emit('close')"
            >
              &times;
            </button>
          </div>

          <div class="min-h-0 flex-1 overflow-auto p-5">
            <!-- SVG 模式 -->
            <template v-if="type === 'svg'">
              <div class="mb-4 flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div class="max-h-48 overflow-auto" v-html="svgString" />
              </div>
              <label class="mb-1 block text-xs font-medium text-slate-500">SVG 原始碼</label>
              <textarea
                readonly
                :value="svgString"
                class="h-40 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-600 focus:outline-none"
                @focus="($event.target as HTMLTextAreaElement).select()"
              />
            </template>

            <!-- PNG 模式 -->
            <template v-else>
              <div class="flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div v-if="loading" class="py-8 text-sm text-slate-400">產生中...</div>
                <img
                  v-else-if="pngDataUrl"
                  :src="pngDataUrl"
                  alt="Diagram PNG"
                  class="max-h-80 max-w-full object-contain"
                >
              </div>
            </template>
          </div>

          <div class="flex justify-end gap-2 border-t border-slate-200 px-5 py-3">
            <button
              class="rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              :disabled="type === 'png' && !pngDataUrl"
              @click="onCopy"
            >
              {{ copied ? '已複製' : type === 'svg' ? '複製程式碼' : '複製圖片' }}
            </button>
            <button
              class="rounded-lg bg-indigo-500 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-600"
              :disabled="type === 'png' && !pngDataUrl"
              @click="onDownload"
            >
              下載 {{ type.toUpperCase() }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.15s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
