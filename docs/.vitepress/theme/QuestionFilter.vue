<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
const term = ref('')
const count = ref(75)
let rows: HTMLElement[] = []
function filter() {
  const words = term.value.trim().toLowerCase().split(/\s+/)
  count.value = 0
  for (const row of rows) {
    const label = (row.textContent || '').toLowerCase()
    row.hidden = !words.every(w => label.includes(w))
    if (!row.hidden) count.value++
  }
}
function reset() { term.value = ''; filter() }
onMounted(() => {
  rows = Array.from(document.querySelectorAll<HTMLElement>('.research-q'))
  filter()
  window.addEventListener('hashchange', reset)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', reset))
</script>

<template>
  <div class="filterbox" :class="{ filtering: term.trim() }">
    <input type="search" v-model="term" @input="filter" aria-label="搜索问题与对应章节" placeholder="如 博士、EDU-003、权力" />
    <button type="button" @click="reset">清空</button>
    <span aria-live="polite">{{ count }} / 75</span>
  </div>
  <p v-if="count===0">没有找到对应的问题。试试更短的关键词，或用顶部搜索查找正文。</p>
</template>
