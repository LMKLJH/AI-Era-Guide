<script setup>
import {reactive,computed} from 'vue'
const fields=['每月固定支出（元）','每单售价（元）','每单现金成本（元）','每月希望留给自己（元）','每月可投入工时','每单本人投入工时']
const v=reactive(fields.map(()=>'' ))
const result=computed(()=>{
 if(v.some(x=>x===''||!Number.isFinite(x)||x<0)||!v[5])return '请填完六项，每单工时须大于零。'
 const [f,p,c,w,h,t]=v, m=p-c
 if(m<=0)return '每单没有正结余。增加订单无法分摊固定支出。'
 const low=Math.ceil((f+w)/m-1e-10),high=Math.floor(h/t+1e-10)
 return '每月需要 '+low+' 单，时间最多允许 '+high+' 单。'+(low>high?'即使满负荷也差 '+(low-high)+' 单。':'时间够用，还要确认能否找到足够的付费客户。')
})
</script>
<template>
<section class="budget">
<strong>一人公司的月度试算</strong>
<div><label v-for="(f,i) in fields" :key="f">{{f}}<input v-model.number="v[i]" type="number" min="0" step="any" placeholder="输入实际数值"></label></div>
<output aria-live="polite">{{result}}</output>
<button @click="v.fill('')">清空重算</button>
</section>
</template>
<style scoped>
.budget{margin:24px 0;color:#19283a;background:#f1f5f8;padding:20px;border:1px solid #cbd5df;border-top:3px solid #164e68}
strong,output{color:#164e68;font-weight:700}
div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px;margin:16px 0}
label{font-size:14px}
input{display:block;width:100%;background:white;border:1px solid #aabac6;padding:6px 10px;color:#19283a}
input:focus-visible{outline:2px solid #164e68}
button{display:block;background:#164e68;color:white;padding:4px 12px;margin-top:14px;font-size:14px}
</style>
