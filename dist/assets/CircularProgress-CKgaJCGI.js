import{o as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./jsx-runtime-2KGuuB0J.js";import{C as r,J as i,Y as a,a as o,i as s,n as c,r as l,t as u,w as d}from"./createSimplePaletteValueFilter-CsnRoGhi.js";import{i as f,r as p}from"./useEnhancedEffect-BnsdIJqw.js";import{t as m}from"./useId-BET_pGZI.js";import{i as h,t as g}from"./utils-s_LoXvoN.js";var _=m,v=e(t(),1);function y(e){return d(`MuiCircularProgress`,e)}r(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`track`,`circle`,`circleDisableShrink`]);var b=n(),x=44,S=f`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,C=f`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,w=typeof S==`string`?null:p`
        animation: ${S} 1.4s linear infinite;
      `,T=typeof C==`string`?null:p`
        animation: ${C} 1.4s ease-in-out infinite;
      `,E=e=>{let{classes:t,variant:n,color:r,disableShrink:a}=e,o={root:[`root`,n,`color${c(r)}`],svg:[`svg`],track:[`track`],circle:[`circle`,a&&`circleDisableShrink`]};return i(o,y,t)},D=o(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${c(n.color)}`]]}})(s(({theme:e})=>{let t=g(e,{animation:`none`});return{display:`inline-block`,variants:[{props:{variant:`determinate`},style:{...h(e,`transform`)}},{props:{variant:`indeterminate`},style:w||{animation:`${S} 1.4s linear infinite`}},...t?[{props:{variant:`indeterminate`},style:t}]:[],...Object.entries(e.palette).filter(u()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}}))]}})),O=o(`svg`,{name:`MuiCircularProgress`,slot:`Svg`})({display:`block`}),k=o(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,n.disableShrink&&t.circleDisableShrink]}})(s(({theme:e})=>{let t=g(e,{animation:`none`});return{stroke:`currentColor`,variants:[{props:{variant:`determinate`},style:{...h(e,`stroke-dashoffset`)}},{props:{variant:`indeterminate`},style:{strokeDasharray:`80px, 200px`,strokeDashoffset:0}},{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:T||{animation:`${C} 1.4s ease-in-out infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:t}]:[]]}})),A=o(`circle`,{name:`MuiCircularProgress`,slot:`Track`})(s(({theme:e})=>({stroke:`currentColor`,opacity:(e.vars||e).palette.action.activatedOpacity}))),j=v.forwardRef(function(e,t){let n=l({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:o=!1,enableTrackSlot:s=!1,min:c,max:u,size:d=40,style:f,thickness:p=3.6,value:m=n.min??0,variant:h=`indeterminate`,...g}=n,_=c??0,v=u??100,y={...n,color:i,disableShrink:o,size:d,thickness:p,value:m,variant:h,enableTrackSlot:s},S=E(y),C={},w={},T={};if(h===`determinate`){let e=2*Math.PI*((x-p)/2),t=v-_;C.strokeDasharray=e.toFixed(3),C.strokeDashoffset=t>0?`${((v-m)/t*e).toFixed(3)}px`:`${e.toFixed(3)}px`,w.transform=`rotate(-90deg)`,T[`aria-valuenow`]=m,T[`aria-valuemin`]=_,T[`aria-valuemax`]=v}return(0,b.jsx)(D,{className:a(S.root,r),style:{width:d,height:d,...w,...f},ownerState:y,ref:t,role:`progressbar`,...T,...g,children:(0,b.jsxs)(O,{className:S.svg,ownerState:y,viewBox:`${x/2} ${x/2} ${x} ${x}`,children:[s?(0,b.jsx)(A,{className:S.track,ownerState:y,cx:x,cy:x,r:(x-p)/2,fill:`none`,strokeWidth:p,"aria-hidden":`true`}):null,(0,b.jsx)(k,{className:S.circle,style:C,ownerState:y,cx:x,cy:x,r:(x-p)/2,fill:`none`,strokeWidth:p})]})})});export{_ as n,j as t};