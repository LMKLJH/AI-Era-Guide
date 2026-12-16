<script setup lang="ts">
import { ref, computed } from 'vue'
const factors = ['改造后工资占比','工资领取者消费比例','剩余收入所有者消费比例','新增投资（元）']
const value = ref([30,90,40,0])
const rows = computed(() => [70, value.value[0]].map((share,i)=>{
  const wages=share*value.value[1]/100, owners=(100-share)*value.value[2]/100, extra=i?value.value[3]:0
  return {parts:[wages,owners,extra],total:wages+owners+extra}
}))
const diff=computed(()=>Math.round(100*(rows.value[1].total-rows.value[0].total))/100)
const fmt=(n:number)=>Number(n.toFixed(2))
</script>
<template>
  <section class="experiment" aria-label="模拟下一轮支出">
    <strong>动手算一笔账</strong>
    <p>总收入都按 100 元算，改造前工资固定为 70 元。两组消费比例同时作用于改造前后。只比较消费和新增投资，其他支出不变。</p>
    <label v-for="(name,i) in factors" :key="name">{{name}} <b>{{value[i]}}{{i===3?' 元':'%'}}</b>
      <input type="range" min="0" :max="i===3?50:100" step="1" v-model.number="value[i]" :aria-label="name" />
    </label>
    <div v-for="(row,i) in rows" :key="i" class="result">
      <b>{{ i?'改造后':'改造前' }}　{{fmt(row.total)}} 元</b>
      <div class="bar" aria-hidden="true"><div v-for="(n,j) in row.parts" :key="j" :style="{width:n/1.5+'%'}"></div></div>
      工资消费 {{fmt(row.parts[0])}}　所有者消费 {{fmt(row.parts[1])}}　新增投资 {{row.parts[2]}}
    </div>
    <p aria-live="polite"><strong>{{diff===0?'两期支出持平':('改造后支出'+(diff>0?'增加':'减少')+Math.abs(diff)+'元')}}</strong></p>
    <button @click="value=[30,90,40,20]">投资补足缺口</button>
    <button @click="value=[30,70,70,0]">两组消费比例相同</button>
    <button @click="value=[30,90,40,0]">恢复原例</button>
  </section>
</template>
<style scoped>
label {display:block;margin-top:12px}b{font-variant-numeric:tabular-nums}
label b{float:right}
input{display:block;width:100%;accent-color:var(--vp-c-brand-1);height:26px;cursor:pointer}
.result{margin:17px 0 0;font-size:14px}
.bar{display:flex;background:var(--vp-c-divider);height:14px;border-radius:4px;overflow:hidden;margin:5px 0}
.bar div{background:#158476}.bar div:nth-child(2){background:#cc8126}.bar div:nth-child(3){background:#6981cc}
</style>
