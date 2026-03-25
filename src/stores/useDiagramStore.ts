import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { DEFAULT_TEMPLATE, TEMPLATES } from '@/data/templates'

export const useDiagramStore = defineStore('diagram', () => {
  const code = ref(DEFAULT_TEMPLATE.code)
  const renderedSvg = ref('')
  const error = ref<string | null>(null)
  const isRendering = ref(false)
  const selectedTemplate = ref(DEFAULT_TEMPLATE.key)

  const hasError = computed(() => error.value !== null)
  const canExport = computed(() => renderedSvg.value !== '' && !hasError.value)

  function updateCode(newCode: string) {
    code.value = newCode
  }

  function setRenderedSvg(svg: string) {
    renderedSvg.value = svg
    error.value = null
  }

  function setError(message: string) {
    error.value = message
  }

  function clearError() {
    error.value = null
  }

  function loadTemplate(templateKey: string) {
    const template = TEMPLATES.find((t) => t.key === templateKey)
    if (template) {
      selectedTemplate.value = templateKey
      code.value = template.code
    }
  }

  return {
    code,
    renderedSvg,
    error,
    isRendering,
    selectedTemplate,
    hasError,
    canExport,
    updateCode,
    setRenderedSvg,
    setError,
    clearError,
    loadTemplate,
  }
})
