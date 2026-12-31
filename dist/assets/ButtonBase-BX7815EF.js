import{o as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Cgl6Awd6.js";import{B as n,l as r,m as i,p as a}from"./identifier-DU6E3dSH.js";import{i as o,n as s,r as c,u as l}from"./capitalize-D1orHx9y.js";import{i as u,r as d,t as f}from"./useEnhancedEffect-BYK5bIbH.js";import{t as p}from"./useTheme-BLPknxUZ.js";import{t as m}from"./jsx-runtime-DGfbLYKy.js";var h=e(t(),1);function g(...e){let t=h.useRef(void 0),n=h.useCallback(t=>{let n=e.map(e=>{if(e==null)return null;if(typeof e==`function`){let n=e,r=n(t);return typeof r==`function`?r:()=>{n(null)}}return e.current=t,()=>{e.current=null}});return()=>{n.forEach(e=>e?.())}},e);return h.useMemo(()=>e.every(e=>e==null)?null:e=>{t.current&&=(t.current(),void 0),e!=null&&(t.current=n(e))},e)}function _(e){let t=h.useRef(e);return f(()=>{t.current=e}),h.useRef((...e)=>(0,t.current)(...e)).current}var v=_,y=g;function b(e){try{return e.matches(`:focus-visible`)}catch{}return!1}function x(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return h.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var S={};function ee(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=h.useRef(null),m=l===!0,g=x({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),_=h.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),v=h.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...g}:e},[a,m,g,s,t,c,o]);return{getButtonProps:h.useCallback((e=S)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{u&&e.stopPropagation(),a?e.preventDefault():t?.(e)},s=e=>{m&&g.onKeyDown(e),a||(d?.(e),n?.(e),e.target!==e.currentTarget||_()||(e.key===` `?e.preventDefault():e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())))},c=e=>{a||(f?.(e),r?.(e),e.target===e.currentTarget&&!_()&&e.key===` `&&!e.defaultPrevented&&e.currentTarget.click())};return{...v,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[v,a,m,g,_,d,f,u]),rootRef:p}}var C={};function w(e,t){let n=h.useRef(C);return n.current===C&&(n.current=e(t)),n}var T=class e{static create(){return new e}static use(){let t=w(e.create).current,[n,r]=h.useState(!1);return t.shouldMount=n,t.setShouldMount=r,h.useEffect(t.mountEffect,[n]),t}constructor(){this.ref={current:null},this.mounted=null,this.didMount=!1,this.shouldMount=!1,this.setShouldMount=null}mount(){return this.mounted||(this.mounted=D(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&this.ref.current!==null&&(this.didMount=!0,this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}};function E(){return T.use()}function D(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}var O=[];function k(e){h.useEffect(e,O)}var A=class e{static create(){return new e}currentId=null;start(e,t){this.clear(),this.currentId=setTimeout(()=>{this.currentId=null,t()},e)}clear=()=>{this.currentId!==null&&(clearTimeout(this.currentId),this.currentId=null)};disposeEffect=()=>this.clear};function j(){let e=w(A.create).current;return k(e.disposeEffect),e}var M=m();function te(e){let{className:t,classes:r,pulsate:i=!1,rippleX:a,rippleY:o,rippleSize:s,in:c,onExited:l,timeout:u}=e,[d,f]=h.useState(!1),p=j(),m=h.useRef(!1),g=h.useRef(l);g.current=l;let _=l!=null,v=n(t,r.ripple,r.rippleVisible,i&&r.ripplePulsate),y={width:s,height:s,top:-(s/2)+o,left:-(s/2)+a},b=n(r.child,d&&r.childLeaving,i&&r.childPulsate);return!c&&!d&&f(!0),h.useEffect(()=>{!c&&_?m.current||(m.current=!0,p.start(u,()=>{m.current=!1,g.current?.()})):(m.current=!1,p.clear())},[p,_,c,u]),(0,M.jsx)(`span`,{className:v,style:y,children:(0,M.jsx)(`span`,{className:b})})}var N=a(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`]),P=`(prefers-reduced-motion: reduce)`,F=0,ne=`0ms`,re=()=>{},I=()=>!1,ie=()=>!0,L=()=>re;function ae(e){let[t,n]=h.useState(()=>({enabled:e,matches:e?null:!1})),r=t.matches;return t.enabled!==e&&(r=null,e||(r=!1)),f(()=>{let r=t=>{n(n=>n.enabled===e&&n.matches===t?n:{enabled:e,matches:t})};if(!e){t.enabled&&r(!1);return}if(typeof window>`u`||typeof window.matchMedia!=`function`){r(!1);return}let i=window.matchMedia(P),a=()=>{r(i.matches)};return a(),i.addEventListener(`change`,a),()=>{i.removeEventListener(`change`,a)}},[e,t.enabled]),r}var R={...h}.useSyncExternalStore;function z(e){let t=e?ie:I,[n,r]=h.useMemo(()=>{if(!e||typeof window>`u`||typeof window.matchMedia!=`function`)return[I,L];let t=window.matchMedia(P);return[()=>t.matches,e=>(t.addEventListener(`change`,e),()=>{t.removeEventListener(`change`,e)})]},[e]);return R(r,n,t)}var B=R===void 0?ae:z;function V(e,t){let n=B(!t&&e===`system`),r=!t&&(e===`always`||e===`system`&&n!==!1);return h.useMemo(()=>({shouldReduceMotion:r,getTransitionTiming(e){return r?{duration:F,delay:ne}:e}}),[r])}var H=550,U={},W=[],oe=()=>{};function G(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function K({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}let o;if(n)o=Math.sqrt((2*r.width**2+r.height**2)/3),o%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}var q=u`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,J=u`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,se=u`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;function ce(e){if(e.motion.reducedMotion===`always`)return null;let t=d`
    &.${N.rippleVisible} {
      animation-name: ${q};
      animation-duration: ${H}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${N.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${N.childLeaving} {
      animation-name: ${J};
      animation-duration: ${H}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${N.childPulsate} {
      animation-name: ${se};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?d`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var le=o(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),Y=o(te,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${N.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${N.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${N.childLeaving} {
    opacity: 0;
  }

  & .${N.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>ce(e)}
`,ue=h.forwardRef(function(e,t){let r=s({props:e,name:`MuiTouchRipple`}),i=V(p().motion.reducedMotion,!1),{center:a=!1,classes:o=U,className:c,...l}=r,[u,d]=h.useState({items:W,order:W}),f=u.items,m=h.useRef(0),g=h.useRef(null),_=h.useRef(!1);k(()=>(_.current=!0,()=>{_.current=!1})),h.useEffect(()=>{g.current&&=(g.current(),null)},[f]);let y=h.useRef(!1),b=j(),x=h.useRef(null),S=h.useRef(null),ee=v(e=>{_.current&&d(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:G(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),C=v(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=m.current;m.current+=1,d(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:G(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),g.current=a}),w=v((e=U,t=U,n=oe)=>{let{pulsate:r=!1,center:i=a||t.pulsate,fakeElement:o=!1}=t;if(e?.type===`mousedown`&&y.current){y.current=!1;return}e?.type===`touchstart`&&(y.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=K({event:e,element:o?null:S.current,center:i});e?.touches?x.current===null&&(x.current=()=>{C({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},b.start(80,()=>{x.current&&=(x.current(),null)})):C({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),T=v(()=>{w(U,{pulsate:!0})}),E=v((e,t)=>{b.clear(),e?.type===`touchend`&&x.current?(x.current(),x.current=null,b.start(0,()=>{E(e,t)})):(x.current=null,d(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:G(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),g.current=t)});h.useImperativeHandle(t,()=>({pulsate:T,start:w,stop:E}),[T,w,E]);let D=new Map(f.map(e=>[e.key,e])),O=u.order.map(e=>D.get(e)).filter(Boolean);return(0,M.jsx)(le,{className:n(N.root,o.root,c),ref:S,...l,children:O.map(e=>(0,M.jsx)(Y,{classes:{ripple:n(o.ripple,N.ripple),rippleVisible:n(o.rippleVisible,N.rippleVisible),ripplePulsate:n(o.ripplePulsate,N.ripplePulsate),child:n(o.child,N.child),childLeaving:n(o.childLeaving,N.childLeaving),childPulsate:n(o.childPulsate,N.childPulsate)},timeout:i.shouldReduceMotion?0:H,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>ee(e.key)},e.key))})});function X(e){return i(`MuiButtonBase`,e)}var Z=a(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`]),de=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,o=l({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},X,a);return n&&!i&&r&&(o.root+=` ${r}`),o},fe=o(`button`,{name:`MuiButtonBase`,slot:`Root`})(c(({theme:e})=>({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${Z.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:e.focusVisible&&{...r,[`&.${Z.focusVisible}`]:e.focusVisible}}]}))),pe=h.forwardRef(function(e,t){let r=s({props:e,name:`MuiButtonBase`}),{action:i,centerRipple:a=!1,children:o,className:c,component:l=`button`,disabled:u=!1,disableRipple:d=!1,disableTouchRipple:f=!1,focusRipple:p=!1,focusVisibleClassName:m,focusableWhenDisabled:g,suppressFocusVisible:_=!1,internalNativeButton:x,internalDisabledThemeFocusVisible:S=!1,LinkComponent:C=`a`,nativeButton:w,onBlur:T,onClick:D,onContextMenu:O,onDragLeave:k,onFocus:A,onFocusVisible:j,onKeyDown:te,onKeyUp:N,onMouseDown:P,onMouseLeave:F,onMouseUp:ne,onTouchEnd:re,onTouchMove:I,onTouchStart:ie,tabIndex:L=0,TouchRippleProps:ae,touchRippleRef:R,type:z,...B}=r,V=!!(B.href||B.to),H=!!B.formAction,U=l;U===`button`&&V&&(U=C);let W=typeof U==`string`?U===`button`:x??!1,oe=w??W,G=E(),K=y(G.ref,R),[q,J]=h.useState(!1);(u||_)&&q&&J(!1);let se=v(e=>{p&&!e.repeat&&q&&e.key===` `&&G.stop(e,()=>{G.start(e)})}),ce=v(e=>{p&&e.key===` `&&q&&!e.defaultPrevented&&G.stop(e,()=>{G.pulsate(e)})}),{getButtonProps:le,rootRef:Y}=ee({nativeButton:oe,nativeButtonProp:w,internalNativeButton:W,allowInferredHostMismatch:V||typeof U==`string`,disabled:u,type:z,hasFormAction:H,tabIndex:L,onBeforeKeyDown:se,onBeforeKeyUp:ce}),{onClick:X,onKeyDown:Z,onKeyUp:pe,...me}=le({onClick:D,onKeyDown:te,onKeyUp:N});h.useImperativeHandle(i,()=>({focusVisible:()=>{J(!0),Y.current.focus()}}),[Y]);let he=G.shouldMount&&!d&&!u;h.useEffect(()=>{q&&p&&!d&&G.pulsate()},[d,p,q,G]);let ge=Q(G,`start`,P,f),_e=Q(G,`stop`,O,f),ve=Q(G,`stop`,k,f),ye=Q(G,`stop`,ne,f),be=Q(G,`stop`,e=>{q&&e.preventDefault(),F&&F(e)},f),xe=Q(G,`start`,ie,f),Se=Q(G,`stop`,re,f),Ce=Q(G,`stop`,I,f),we=Q(G,`stop`,e=>{b(e.target)||J(!1),T&&T(e)},!1),Te=v(e=>{Y.current||=e.currentTarget,!_&&b(e.target)&&(J(!0),j&&j(e)),A&&A(e)}),$={};V&&($.tabIndex=u?-1:L,u&&($[`aria-disabled`]=u),$.type=z);let Ee=y(t,Y),De={...r,centerRipple:a,component:l,disabled:u,disableRipple:d,disableTouchRipple:f,focusRipple:p,suppressFocusVisible:_,tabIndex:L,focusVisible:q,internalDisabledThemeFocusVisible:S},Oe=de(De);return(0,M.jsxs)(fe,{as:U,className:n(Oe.root,c),ownerState:De,onBlur:we,onClick:X,onContextMenu:_e,onFocus:Te,onKeyDown:Z,onKeyUp:pe,onMouseDown:ge,onMouseLeave:be,onMouseUp:ye,onDragLeave:ve,onTouchEnd:Se,onTouchMove:Ce,onTouchStart:xe,ref:Ee,...V?$:me,...B,children:[o,he?(0,M.jsx)(ue,{ref:K,center:a,...ae}):null]})});function Q(e,t,n,r=!1){return v(i=>(n&&n(i),r||e[t](i),!0))}export{j as a,y as c,g as d,A as i,v as l,Z as n,w as o,V as r,b as s,pe as t,_ as u};