import{n as e,t}from"./i18n-Bph4akHg.js";import{t as n}from"./useTranslation-C5zj7kHM.js";var r=[`input`,`textarea`,`number`,`select`,`date`,`switch`,`rate`],i=[24,12,8,6],a={enabled:!1,field:``,operator:`eq`,value:``},o={...a,target:``},s=[{label:`选项一`,value:`1`},{label:`选项二`,value:`2`}],c={input:`单行文本`,textarea:`多行文本`,number:`数字`,select:`下拉选择`,date:`日期`,switch:`开关`,rate:`评分`},l=new Set([`__proto__`,`prototype`,`constructor`]);function u(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function d(e,t=``){return typeof e==`string`?e:t}function f(e){return e===!0}function ee(e){return r.find(t=>t===e)??`input`}function te(e){return i.find(t=>t===e)??24}function p(e){if(!u(e))return a;let t=e.operator;return{enabled:f(e.enabled),field:d(e.field),operator:t===`neq`?`neq`:`eq`,value:d(e.value)}}function m(e){return u(e)?{...p(e),target:d(e.target)}:o}function h(e){return Array.isArray(e)?e.flatMap(e=>u(e)?[{label:d(e.label),value:d(e.value)}]:[]):[]}function g(e,t,n=new Set){let r=typeof e==`string`?e.trim():``,i=/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(r)&&!l.has(r)&&!n.has(r)?r:`field_${t+1}`,a=i,o=2;for(;n.has(a)||l.has(a);)a=`${i}_${o}`,o+=1;return a}function _(e){return`${e}-${typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`}`}function v(e){return e.label===``||e.label===c[e.type]}function y(e,t){return{id:_(`f`),type:e,label:c[e],prop:`field_${t}`,required:!1,placeholder:``,span:24,options:e===`select`?s:[],optionsSource:`static`,dictType:``,visibility:a,requiredWhen:a,setValueWhen:o}}function b(e,t,n=new Set){let r=u(e)?e:{},i=ee(r.type);return{id:d(r.id)||_(`f`),type:i,label:d(r.label,c[i]),prop:g(r.prop,t,n),required:f(r.required),placeholder:d(r.placeholder),span:te(r.span),options:h(r.options),optionsSource:r.optionsSource===`dict`?`dict`:`static`,dictType:d(r.dictType),visibility:p(r.visibility),requiredWhen:p(r.requiredWhen),setValueWhen:m(r.setValueWhen)}}function x(e){let t=u(e)?e:{},n=new Set,r=Array.isArray(t.fields)?t.fields.map((e,t)=>{let r=b(e,t,n);return n.add(r.prop),r}):[];return{id:d(t.id),name:d(t.name,`未命名表单`),fields:r,updatedAt:d(t.updatedAt)||new Date().toISOString()}}function S(e=`未命名表单`){return{id:``,name:e,fields:[],updatedAt:new Date().toISOString()}}function C(e){return JSON.stringify(e,null,2)}function w(e){let t=new Set(e.map(e=>e.prop)),n=1;for(;t.has(`field_${n}`);)n+=1;return`field_${n}`}function T(e){return e===`switch`?!1:e===`number`||e===`rate`?0:``}function E(e,t={}){let n={};for(let r of e.fields){let e=t[r.prop];n[r.prop]=e===void 0?T(r.type):e}return n}function ne(e,t,n){if(t<0||n<0||t>=e.length||n>=e.length||t===n)return e;let r=[...e],[i]=r.splice(t,1);return i===void 0?e:(r.splice(n,0,i),r)}function D(e,t,n){return e.field===t?{...e,field:n}:e}function O(e,t,n){return e.field===t?{...e,field:n}:e}function k(e,t){let n=e.find(e=>e.id===t);return n===void 0?e:e.filter(e=>e.id!==t).map(e=>({...e,visibility:D(e.visibility,n.prop,``),requiredWhen:D(e.requiredWhen,n.prop,``),setValueWhen:O(e.setValueWhen,n.prop,``)}))}function A(e,t,n){let r=e.find(e=>e.id===t);if(r===void 0)return e;let i=new Set(e.filter(e=>e.id!==t).map(e=>e.prop)),a=g(n,e.indexOf(r),i);return a===r.prop?e:e.map(e=>{let n={...e,visibility:D(e.visibility,r.prop,a),requiredWhen:D(e.requiredWhen,r.prop,a),setValueWhen:O(e.setValueWhen,r.prop,a)};return e.id===t?{...n,prop:a}:n})}function j(e){return e.replace(/[^\w\u4e00-\u9fa5-]+/g,`_`).replace(/^_+|_+$/g,``)||`form`}function M(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function N(e){return JSON.stringify(e).replace(/</g,`\\u003c`).replace(/>/g,`\\u003e`).replace(/&/g,`\\u0026`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)}function P(e,t){return{...e,field:t.get(e.field)??e.field}}function F(e){let t=new Set,n=new Map,r=e.fields.map(r=>{let i=g(r.prop,e.fields.indexOf(r),t);return t.add(i),n.has(r.prop)||n.set(r.prop,i),{id:r.id,key:i,prop:r.prop,label:r.label,type:r.type,required:r.required,placeholder:r.placeholder,span:r.span,options:r.options,visibility:P(r.visibility,n),requiredWhen:P(r.requiredWhen,n),setValueWhen:{...P(r.setValueWhen,n),target:r.setValueWhen.target}}});for(let[t,i]of r.entries()){let a=e.fields[t];a!==void 0&&(r[t]={...i,visibility:P(a.visibility,n),requiredWhen:P(a.requiredWhen,n),setValueWhen:{...P(a.setValueWhen,n),target:a.setValueWhen.target}})}let i=r.map(e=>({id:e.id,key:e.key,prop:e.prop,label:e.label,type:e.type,required:e.required,placeholder:e.placeholder,span:e.span,options:e.options,visibility:e.visibility,requiredWhen:e.requiredWhen,setValueWhen:e.setValueWhen})),a={};for(let e of r)a[e.key]=e.type===`switch`?!1:e.type===`number`||e.type===`rate`?0:``;return`/**
 * 由表单设计器本地出码（演示态：提交仅回显，不调用后端）。
 * 表单：${M(e.name.replace(/--/g,`- -`).replace(/[\r\n]/g,` `))}
 */
import { useEffect, useMemo, useState } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import FormControlLabel from "@mui/material/FormControlLabel"
import MenuItem from "@mui/material/MenuItem"
import Rating from "@mui/material/Rating"
import Switch from "@mui/material/Switch"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"

type FieldValue = string | number | boolean
type Values = Record<string, FieldValue>
interface MetaRule {
  enabled: boolean
  field: string
  operator: string
  value: string
}
interface MetaField {
  id: string
  key: string
  prop: string
  label: string
  type: string
  required: boolean
  placeholder: string
  span: number
  options: Array<{ label: string; value: string }>
  visibility: MetaRule
  requiredWhen: MetaRule
  setValueWhen: MetaRule & { target: string }
}

const fieldsMeta: MetaField[] = ${N(i)}
const initialValues: Values = ${N(a)}

function asText(value: FieldValue | undefined): string {
  if (value === undefined) return ""
  return String(value)
}

function ruleMatches(rule: MetaRule, values: Values): boolean {
  if (!rule.enabled || rule.field === "") return false
  const actual = asText(values[rule.field])
  return rule.operator === "neq" ? actual !== String(rule.value) : actual === String(rule.value)
}

function evaluate(values: Values) {
  const next: Values = { ...initialValues }
  for (const field of fieldsMeta) {
    const old = values[field.key]
    if (old !== undefined) next[field.key] = old
  }
  for (let pass = 0; pass <= fieldsMeta.length; pass += 1) {
    let changed = false
    for (const field of fieldsMeta) {
      const rule = field.setValueWhen
      if (
        rule.enabled &&
        rule.field !== "" &&
        rule.target !== "" &&
        ruleMatches(rule, next) &&
        asText(next[field.key]) !== rule.target
      ) {
        next[field.key] = rule.target
        changed = true
      }
    }
    if (!changed) break
  }
  const visible: Record<string, boolean> = {}
  const required: Record<string, boolean> = {}
  for (const field of fieldsMeta) {
    const ok = !field.visibility.enabled || ruleMatches(field.visibility, next)
    visible[field.key] = ok
    required[field.key] =
      ok && (field.required || (field.requiredWhen.enabled && ruleMatches(field.requiredWhen, next)))
  }
  return { values: next, visible, required }
}

function sameValues(a: Values, b: Values): boolean {
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key])
}

export default function GeneratedForm() {
  const [values, setValues] = useState<Values>(initialValues)
  const [echo, setEcho] = useState("")
  const evaluation = useMemo(() => evaluate(values), [values])

  useEffect(() => {
    if (sameValues(evaluation.values, values)) return
    setValues(evaluation.values)
  }, [evaluation.values, values])

  const change = (key: string, value: FieldValue) => {
    setValues((old) => ({ ...old, [key]: value }))
  }

  const submit = () => {
    const missing = fieldsMeta.filter(
      (field) => evaluation.required[field.key] === true && asText(evaluation.values[field.key]) === ""
    )
    if (missing.length > 0) {
      setEcho("Required: " + missing.map((field) => field.label).join(", "))
      return
    }
    setEcho(JSON.stringify(evaluation.values, null, 2))
  }

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(24, minmax(0, 1fr))", gap: 1.5 }}>
        {fieldsMeta.map((field) => {
          if (!evaluation.visible[field.key]) return null
          const value = evaluation.values[field.key]
          const invalid =
            evaluation.required[field.key] === true && asText(value) === ""
          let control
          if (field.type === "select") {
            control = (
              <TextField
                select
                fullWidth
                size="small"
                label={field.label}
                value={asText(value)}
                onChange={(event) => change(field.key, event.target.value)}
              >
                {field.options.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            )
          } else if (field.type === "switch") {
            control = (
              <FormControlLabel
                control={
                  <Switch
                    checked={Boolean(value)}
                    onChange={(event) => change(field.key, event.target.checked)}
                  />
                }
                label={field.label}
              />
            )
          } else if (field.type === "rate") {
            control = (
              <Rating
                value={Number(value)}
                onChange={(_event, next) => change(field.key, next ?? 0)}
              />
            )
          } else {
            control = (
              <TextField
                fullWidth
                size="small"
                label={field.label}
                placeholder={field.placeholder}
                type={field.type === "number" ? "number" : field.type === "date" ? "date" : undefined}
                multiline={field.type === "textarea"}
                minRows={field.type === "textarea" ? 3 : undefined}
                value={asText(value)}
                onChange={(event) =>
                  change(field.key, field.type === "number" ? Number(event.target.value) : event.target.value)
                }
                slotProps={field.type === "date" ? { inputLabel: { shrink: true } } : undefined}
              />
            )
          }
          return (
            <Box key={field.id} sx={{ gridColumn: "span " + field.span }}>
              {control}
              {invalid ? (
                <Typography variant="caption" color="error">
                  Required
                </Typography>
              ) : null}
            </Box>
          )
        })}
      </Box>
      <Button variant="contained" onClick={submit}>
        Submit
      </Button>
      {echo ? (
        <Alert severity="info">
          <pre>{echo}</pre>
        </Alert>
      ) : null}
    </Box>
  )
}
`}function I(e){return`${j(e.name)}.tsx`}function L(e){return`${j(e.name)}.json`}function R(e){return e===void 0?`undefined`:typeof e==`string`?e:String(e)}function z(e,t){if(!e.enabled||e.field===``)return!1;let n=R(t[e.field]);return e.operator===`neq`?n!==String(e.value):n===String(e.value)}function B(e,t){let n={...E(e,t)};for(let t=0;t<=e.fields.length;t+=1){let t=!1;for(let r of e.fields){let e=r.setValueWhen;e.enabled&&e.field!==``&&e.target!==``&&z(e,n)&&String(n[r.prop])!==e.target&&(n[r.prop]=e.target,t=!0)}if(!t)break}let r={},i={};for(let t of e.fields){let e=!t.visibility.enabled||z(t.visibility,n);r[t.prop]=e,i[t.prop]=e&&(t.required||t.requiredWhen.enabled&&z(t.requiredWhen,n))}return{values:n,visible:r,required:i}}function V(e){return e===void 0||e===``}function H(e,t){return e.fields.filter(e=>t.required[e.prop]===!0&&V(t.values[e.prop])).map(e=>e.prop)}function U(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}var W=`form-builder.schemas.v1`,G=`form-builder.seeded.v1`;function K(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}function q(e){if(e===null)return[];let t;try{t=e.getItem(W)}catch{return[]}if(t===null||t===``)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(e=>x(e)).filter(e=>e.id!==``):[]}catch{return[]}}function J(e,t){if(e!==null)try{e.setItem(W,JSON.stringify(t))}catch{}}function Y(e=K()){return[...q(e)].sort((e,t)=>Date.parse(t.updatedAt)-Date.parse(e.updatedAt))}function X(e,t=K()){let n={...S(e.trim()||`未命名表单`),id:_(`form`)};return J(t,[...q(t),n]),n}function re(e,t=K()){let n=x({...e,name:e.name.trim()||`未命名表单`,updatedAt:new Date().toISOString()});return n.id===``||J(t,q(t).some(e=>e.id===n.id)?q(t).map(e=>e.id===n.id?n:e):[...q(t),n]),n}function ie(e,t=K()){J(t,q(t).filter(t=>t.id!==e))}function Z(e,t,n,r,i=[]){let a=x({fields:[{id:e,type:t,prop:n,label:r,options:i}]}).fields[0];if(a===void 0)throw Error(`demoField: 归一化后字段缺失`);return a}function ae(e,t=K()){if(t!==null){try{if(t.getItem(`form-builder.seeded.v1`)!==null)return}catch{return}if(q(t).length>0)try{t.setItem(G,`1`)}catch{}else{J(t,[{...S(e.leave),id:`demo-leave-request`,fields:[Z(`demo-leave-type`,`select`,`leaveType`,`请假类型`,[{label:`年假`,value:`annual`},{label:`事假`,value:`personal`},{label:`病假`,value:`sick`}]),Z(`demo-leave-days`,`number`,`days`,`请假天数`),Z(`demo-leave-start`,`date`,`startDate`,`开始日期`),Z(`demo-leave-reason`,`textarea`,`reason`,`请假原因`)]},{...S(e.expense),id:`demo-expense-claim`,fields:[Z(`demo-expense-title`,`input`,`title`,`事由`),Z(`demo-expense-amount`,`number`,`amount`,`金额`),Z(`demo-expense-urgent`,`switch`,`urgent`,`加急`)]}]);try{t.setItem(G,`1`)}catch{}}}}var Q={input:`tool.build.field.input`,textarea:`tool.build.field.textarea`,number:`tool.build.field.number`,select:`tool.build.field.select`,date:`tool.build.field.date`,switch:`tool.build.field.switch`,rate:`tool.build.field.rate`},oe={24:`tool.build.spanFull`,12:`tool.build.spanHalf`,8:`tool.build.spanThird`,6:`tool.build.spanQuarter`};function se(e,t){return v(e)?t(Q[e.type]):e.label}function ce(e){let t=Date.parse(e);return Number.isNaN(t)?e:new Date(t).toLocaleString()}function le(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(i)}function $(){let{t:r}=n(t,{i18n:e,useSuspense:!1});return r}export{x as C,C as D,ne as E,w as S,A as T,L as _,le as a,y as b,K as c,ae as d,re as f,F as g,H as h,se as i,Y as l,U as m,Q as n,ce as o,B as p,oe as r,X as s,$ as t,ie as u,I as v,k as w,E as x,r as y};