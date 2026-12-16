<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const copyWithTextarea = (text: string) => {
  const el = document.createElement('textarea')
  el.value = text
  el.style.position = 'fixed'
  el.style.opacity = '0'
  document.body.appendChild(el)
  el.select()
  document.execCommand('copy')
  el.remove()
}

const copy = async () => {
  const url = window.location.href
  try {
    await navigator.clipboard.writeText(url)
  } catch {
    copyWithTextarea(url)
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <Button
    :label="copied ? '복사했어요' : '링크 복사'"
    :severity="copied ? 'success' : 'secondary'"
    aria-live="polite"
    @click="copy"
  />
</template>
