<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { EditorView, keymap, lineNumbers, highlightActiveLine } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { markdown } from '@codemirror/lang-markdown'
import { syntaxHighlighting, defaultHighlightStyle, bracketMatching } from '@codemirror/language'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const editorContainer = ref<HTMLElement | null>(null)
let editorView: EditorView | null = null

function trimEmptyLines() {
  const cleaned = props.modelValue
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()
  emit('update:modelValue', cleaned)
}

onMounted(() => {
  if (!editorContainer.value) return

  const updateListener = EditorView.updateListener.of((update) => {
    if (update.docChanged) {
      emit('update:modelValue', update.state.doc.toString())
    }
  })

  const state = EditorState.create({
    doc: props.modelValue,
    extensions: [
      lineNumbers(),
      highlightActiveLine(),
      history(),
      bracketMatching(),
      markdown(),
      syntaxHighlighting(defaultHighlightStyle),
      keymap.of([...defaultKeymap, ...historyKeymap]),
      updateListener,
      EditorView.theme({
        '&': { height: '100%', fontSize: '13.5px' },
        '.cm-scroller': { overflow: 'auto', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' },
        '.cm-gutters': { backgroundColor: '#f8fafc', borderRight: '1px solid #e2e8f0' },
        '.cm-activeLineGutter': { backgroundColor: '#eef2ff' },
        '.cm-activeLine': { backgroundColor: '#f8fafc' },
      }),
    ],
  })

  editorView = new EditorView({
    state,
    parent: editorContainer.value,
  })
})

watch(
  () => props.modelValue,
  (newVal) => {
    if (!editorView) return
    const currentVal = editorView.state.doc.toString()
    if (newVal !== currentVal) {
      editorView.dispatch({
        changes: { from: 0, to: currentVal.length, insert: newVal },
      })
    }
  },
)

onBeforeUnmount(() => {
  editorView?.destroy()
  editorView = null
})
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="flex items-center border-b border-slate-200 bg-slate-50 px-3 py-1.5">
      <span class="text-xs font-medium text-slate-500">Mermaid</span>
      <div class="flex-1" />
      <button
        class="rounded px-2 py-0.5 text-xs text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-700"
        title="清除多餘空行"
        @click="trimEmptyLines"
      >
        清除空行
      </button>
    </div>
    <div ref="editorContainer" class="min-h-0 flex-1" />
  </div>
</template>

<style scoped></style>
