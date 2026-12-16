<script setup lang="ts">
import { ref } from 'vue'
const prompts = [
 '我正在决定什么？最晚哪天必须决定？',
 '我最看好的解释是什么？最强的相反解释是什么？',
 '两种解释对下周哪件事给出不同预期？',
 '我能花多少时间和钱？谁会受影响，谁需要事先同意？',
 '什么结果让我扩大投入、换方向或立刻停止？',
 '谁能独立验收？下次复盘是哪一天？'
]
const values = ref(prompts.map(()=> ''))
function save() {
  const md = ['# 我的四周试验单', ...prompts.map((p,i)=>'## '+p+'\n\n'+(values.value[i].trim() || '尚待填写')), '## 四周记录', ...[1,2,3,4].map(n=>'### 第 '+n+' 周\n\n- 预期\n- 实际观察\n- 哪个判断变了\n- 下一步')].join('\n\n')
  const href = URL.createObjectURL(new Blob([md], {type:'text/markdown;charset=utf-8'}))
  const link = document.createElement('a')
  link.href = href
  link.download = '我的四周试验单.md'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(href), 30000)
}
</script>
<template>
  <section class="experiment" aria-label="个人试验单">
    <p>可直接填写，也可以下载空白模板。填写内容仅在当前页面中处理，离开前请下载保存。</p>
    <label v-for="(prompt,i) in prompts" :key="i">{{i+1}}. {{prompt}}
      <textarea v-model="values[i]" rows="2" :aria-label="prompt"></textarea>
    </label>
    <button @click="save">下载试验单与四周记录（Markdown）</button>
  </section>
</template>
<style scoped>
label{display:block;margin-bottom:16px}
textarea{display:block;width:100%;margin:5px 0;padding:8px;border:1px solid var(--vp-c-border);border-radius:6px;background:var(--vp-c-bg);font:inherit;resize:vertical}
</style>
