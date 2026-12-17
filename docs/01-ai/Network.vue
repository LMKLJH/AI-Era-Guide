<script setup>
import {ref, computed} from 'vue'
const t = ref(1)
const weights = computed(()=>{
  const a=[2,1,0].map(x=>Math.exp(x/t.value))
  return a.map(x=>x/a.reduce((s,y)=>s+y,0))
})
</script>
<template>
<figure class="network">
<svg viewBox="0 0 330 154" role="img" aria-label="全连接网络，三个输入经过四个隐藏单元得到三个分数">
<g stroke="currentColor" opacity=".28"><g v-for="i in 3" :key="i"><g v-for="j in 4" :key="j"><line x1="43" :y1="38*i-10" x2="165" :y2="30*j-9"/><line x1="165" :y1="30*j-9" x2="287" :y2="38*i-10"/></g></g></g>
<g v-for="i in 3" :key="i"><circle cx="43" :cy="38*i-10" r="9" fill="#528ad2"/><circle cx="287" :cy="38*i-10" r="13" fill="#13796b"/><text x="287" :y="38*i-5" fill="white">{{3-i}}</text></g>
<circle v-for="j in 4" :key="j" cx="165" :cy="30*j-9" r="10" fill="#bc7929"/>
<g fill="currentColor"><text x="43" y="143">输入</text><text x="165" y="143">隐藏层</text><text x="287" y="143">输出分数</text></g>
</svg>
<label>温度 T = {{Number(t).toFixed(1)}}<input type="range" v-model.number="t" min="0.1" max="3" step="0.1"></label>
<div v-for="(w,i) in weights" :key="i">分数 {{2-i}}<span><i :style="{width:w*100+'%'}"></i></span>{{(w*100).toFixed(2)}}%</div>
<figcaption>数学演示 · 固定三个分数，只改变采样温度。图中连线表示权重，未展示偏置和激活函数。</figcaption>
</figure>
</template>
<style scoped>
.network{margin:24px 0;padding:16px;background:var(--vp-c-bg-soft);border-radius:14px;font-size:14px;font-variant-numeric:tabular-nums}
svg{display:block;max-width:440px;width:100%;margin:auto;text-anchor:middle;font-size:13px}
label,div{display:flex;gap:10px;align-items:center;margin:10px 0}
span,input{flex:1;min-width:0;accent-color:#13796b}
span,i{display:block;background:var(--vp-c-divider);height:10px;border-radius:6px}
i{background:#159784}
figcaption{color:var(--vp-c-text-2);line-height:1.6}
</style>
