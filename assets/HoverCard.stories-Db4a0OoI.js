import{r as e}from"./iframe-DXbzFobU.js";import{j as f,r as _e}from"./index-BkbCPGKe.js";import{c as x}from"./index-Df4SqoBz.js";import{c as Ne}from"./index-BtJw9XcP.js";import{u as Ce}from"./index-gHuZECcj.js";import{u as Se}from"./index-DNOizJem.js";import{c as ye,R as Oe,A as Re,C as De}from"./index-CB2VXmIQ.js";import{P as Ie,D as ke}from"./index-CNnu-d54.js";import{P as xe}from"./index-DXKGQdte.js";import{P as Be}from"./index-hXZ0xJ5K.js";import{c as Ae}from"./cn-HysEarNk.js";import{s as U}from"./scale.generated-CBk-dfEc.js";import{C as Ve,B as Le}from"./Button-lBOCrm8L.js";import{u as Me}from"./use-id-BpLVeQzg.js";import{p as ze}from"./Popover-COEHqxNV.js";import{T as v}from"./Text-BF6xVqE8.js";import{L as qe}from"./Link-C5hg4LH2.js";import{e as be,c as Pe}from"./Avatar-DlQJZQDM.js";import{H as F}from"./Heading-x1iac-Ro.js";import{B as A}from"./Badge-P2GY3A_H.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CVTTHD0u.js";import"./index-qTS608xz.js";import"./index-BrxRfeP6.js";import"./index-DBs_2VGA.js";import"./Spinner-CMYmeqP6.js";import"./Combination-oqio8wj7.js";import"./index-M2RG5F6j.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";var Fe=Object.defineProperty,b=(a,t)=>Fe(a,"name",{value:t,configurable:!0}),L,j="HoverCard",[we,zt]=Ne(j,[ye]),W=ye(),[je,V]=we(j),We=b(a=>{const{__scopeHoverCard:t,children:n,open:o,defaultOpen:d,onOpenChange:r,openDelay:s=700,closeDelay:h=300}=a,i=W(t),l=e.useRef(0),u=e.useRef(0),p=e.useRef(!1),P=e.useRef(!1),[g,m]=Ce({prop:o,defaultProp:d??!1,onChange:r,caller:j}),c=e.useCallback(()=>{clearTimeout(u.current),l.current=window.setTimeout(()=>m(!0),s)},[s,m]),k=e.useCallback(()=>{clearTimeout(l.current),!p.current&&!P.current&&(u.current=window.setTimeout(()=>m(!1),h))},[h,m]),B=e.useCallback(()=>m(!1),[m]);return e.useEffect(()=>()=>{clearTimeout(l.current),clearTimeout(u.current)},[]),f.jsx(je,{scope:t,open:g,onOpenChange:m,onOpen:c,onClose:k,onDismiss:B,hasSelectionRef:p,isPointerDownOnContentRef:P,children:f.jsx(Oe,{...i,children:n})})},"HoverCard"),Ke="HoverCardTrigger",Ue=e.forwardRef(b(function(t,n){const{__scopeHoverCard:o,...d}=t,r=V(Ke,o),s=W(o);return f.jsx(Re,{asChild:!0,...s,children:f.jsx(Be.a,{"data-state":r.open?"open":"closed",...d,ref:n,onPointerEnter:x(t.onPointerEnter,S(r.onOpen)),onPointerLeave:x(t.onPointerLeave,S(r.onClose)),onFocus:x(t.onFocus,r.onOpen),onBlur:x(t.onBlur,r.onClose),onTouchStart:x(t.onTouchStart,h=>h.preventDefault())})})},"HoverCardTrigger")),Ee="HoverCardPortal",[Ge,$e]=we(Ee,{forceMount:void 0}),Ye=b(a=>{const{__scopeHoverCard:t,forceMount:n,children:o,container:d}=a,r=V(Ee,t);return f.jsx(Ge,{scope:t,forceMount:n,children:f.jsx(xe,{present:n||r.open,children:f.jsx(Ie,{asChild:!0,container:d,children:o})})})},"HoverCardPortal"),z="HoverCardContent",Je=e.forwardRef(b(function(t,n){const o=$e(z,t.__scopeHoverCard),{forceMount:d=o.forceMount,...r}=t,s=V(z,t.__scopeHoverCard);return f.jsx(xe,{present:d||s.open,children:f.jsx(Qe,{"data-state":s.open?"open":"closed",...r,onPointerEnter:x(t.onPointerEnter,S(s.onOpen)),onPointerLeave:x(t.onPointerLeave,S(s.onClose)),ref:n})})},"HoverCardContent")),Qe=e.forwardRef(b(function(t,n){const{__scopeHoverCard:o,onEscapeKeyDown:d,onPointerDownOutside:r,onFocusOutside:s,onInteractOutside:h,...i}=t,l=V(z,o),u=W(o),p=e.useRef(null),P=Se(n,p),[g,m]=e.useState(!1);return e.useEffect(()=>{if(g){const c=document.body;return L=c.style.userSelect||c.style.webkitUserSelect,c.style.userSelect="none",c.style.webkitUserSelect="none",()=>{c.style.userSelect=L,c.style.webkitUserSelect=L}}},[g]),e.useEffect(()=>{if(p.current){const c=b(()=>{m(!1),l.isPointerDownOnContentRef.current=!1,setTimeout(()=>{var B;((B=document.getSelection())==null?void 0:B.toString())!==""&&(l.hasSelectionRef.current=!0)})},"handlePointerUp");return document.addEventListener("pointerup",c),()=>{document.removeEventListener("pointerup",c),l.hasSelectionRef.current=!1,l.isPointerDownOnContentRef.current=!1}}},[l.isPointerDownOnContentRef,l.hasSelectionRef]),e.useEffect(()=>{p.current&&He(p.current).forEach(k=>k.setAttribute("tabindex","-1"))}),f.jsx(ke,{asChild:!0,disableOutsidePointerEvents:!1,onInteractOutside:h,onEscapeKeyDown:d,onPointerDownOutside:r,onFocusOutside:x(s,c=>{c.preventDefault()}),onDismiss:l.onDismiss,children:f.jsx(De,{...u,...i,onPointerDown:x(i.onPointerDown,c=>{c.currentTarget.contains(c.target)&&m(!0),l.hasSelectionRef.current=!1,l.isPointerDownOnContentRef.current=!0}),ref:P,style:{...i.style,userSelect:g?"text":void 0,WebkitUserSelect:g?"text":void 0,"--radix-hover-card-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-hover-card-content-available-width":"var(--radix-popper-available-width)","--radix-hover-card-content-available-height":"var(--radix-popper-available-height)","--radix-hover-card-trigger-width":"var(--radix-popper-anchor-width)","--radix-hover-card-trigger-height":"var(--radix-popper-anchor-height)"}})})},"HoverCardContentImpl"));function S(a){return t=>t.pointerType==="touch"?void 0:a()}b(S,"excludeTouch");function He(a){const t=[],n=document.createTreeWalker(a,NodeFilter.SHOW_ELEMENT,{acceptNode:b(o=>o.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP,"acceptNode")});for(;n.nextNode();)t.push(n.currentNode);return t}b(He,"getTabbableNodes");var Xe=We,Ze=Ue,et=Ye,tt=Je;const at=400,rt=200,K=e.createContext(null);function C({open:a,defaultOpen:t=!1,onOpenChange:n,openDelay:o=at,closeDelay:d=rt,...r}){const[s,h]=Ce({prop:a,defaultProp:t,onChange:n,caller:"HoverCard"}),i=Me(),l=e.useMemo(()=>({open:s,contentId:i,setOpen:h}),[s,i,h]);return e.createElement(K.Provider,{value:l},e.createElement(Xe,{open:s,onOpenChange:h,openDelay:o,closeDelay:d,...r}))}C.displayName="HoverCard";function nt(a){var t;return!!((t=a==null?void 0:a.closest)!=null&&t.call(a,"a[href]"))}const w=e.forwardRef(function({asChild:t=!1,tapBehavior:n="auto","aria-describedby":o,onPointerDown:d,onClick:r,...s},h){const i=e.useContext(K),l=[o,i==null?void 0:i.contentId].filter(Boolean).join(" ")||void 0,u=e.useRef({touch:!1,wasOpen:!1});return e.createElement(Ze,{ref:h,asChild:t,"aria-describedby":l,onPointerDown:p=>{d==null||d(p),u.current={touch:p.pointerType==="touch",wasOpen:!!(i!=null&&i.open)}},onClick:p=>{r==null||r(p);const{touch:P,wasOpen:g}=u.current;if(u.current={touch:!1,wasOpen:!1},!P||!i||n==="none"||p.defaultPrevented)return;const m=nt(p.currentTarget);if(!(m&&n!=="preview-first")){if(g){m||i.setOpen(!1);return}m&&p.preventDefault(),i.setOpen(!0)}},...t?null:{"data-slot":"hover-card-trigger"},...s})});w.displayName="HoverCardTrigger";const y=e.forwardRef(function({className:t,side:n="bottom",align:o="start",sideOffset:d=U["1.5"],container:r,role:s="note",children:h,...i},l){const u=e.useContext(K),[p,P]=e.useState(!1);e.useEffect(()=>P(!0),[]);const g=e.createElement(et,{container:r},e.createElement(Ve,{value:void 0},e.createElement(tt,{ref:l,id:u==null?void 0:u.contentId,role:s,"data-slot":"hover-card-content","data-elevation":"raised",side:n,align:o,sideOffset:d,collisionPadding:U[2],className:Ae(ze({padding:"md"}),"w-panel-sm max-w-(--radix-hover-card-content-available-width)","max-h-(--radix-hover-card-content-available-height) overflow-y-auto overscroll-contain",t),...i},h))),m=r??(p&&typeof document<"u"?document.body:null),c=u&&!u.open&&p&&m?_e.createPortal(e.createElement("div",{id:u.contentId,hidden:!0,"data-slot":"hover-card-description"},h),m):null;return e.createElement(e.Fragment,null,g,c)});y.displayName="HoverCardContent";try{C.displayName="HoverCard",C.__docgenInfo={description:"The state holder (`open` / `defaultOpen` / `onOpenChange`, `openDelay`,\n`closeDelay`). Renders no DOM of its own.",displayName:"HoverCard",filePath:"/vercel/path0/src/components/HoverCard/HoverCard.tsx",methods:[],props:{open:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"}],description:"",name:"open",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},required:!1,tags:{},type:{name:"boolean"}},defaultOpen:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"}],description:"",name:"defaultOpen",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},required:!1,tags:{},type:{name:"boolean"}},onOpenChange:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"}],description:"",name:"onOpenChange",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},required:!1,tags:{},type:{name:"((open: boolean) => void)"}},openDelay:{defaultValue:{value:"400"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:"Hover intent before the card opens, in ms. Focus uses it too.",name:"openDelay",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},required:!1,tags:{default:"400"},type:{name:"number"}},closeDelay:{defaultValue:{value:"200"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:`Grace after the pointer leaves before the card closes, in ms — the time
it has to travel from the trigger into the card.`,name:"closeDelay",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardProps"},required:!1,tags:{default:"200"},type:{name:"number"}}},tags:{}}}catch{}try{w.displayName="HoverCardTrigger",w.__docgenInfo={description:"The name being previewed. An `<a>` by default — the preview's real page;\nwith `asChild`, a `Link` or a tertiary `Button`. It is `aria-describedby`\nthe card.",displayName:"HoverCardTrigger",filePath:"/vercel/path0/src/components/HoverCard/HoverCard.tsx",methods:[],props:{asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}},tapBehavior:{defaultValue:{value:"auto"},declarations:[{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:"What a tap on a touch screen does (mouse, pen and keyboard are\nunaffected). `auto` opens the card from a non-link trigger and lets a\nlink navigate; `preview-first` makes a link's first tap open the card\ninstead; `none` turns the tap path off.",name:"tapBehavior",required:!1,tags:{default:"'auto'"},type:{name:"enum",raw:"HoverCardTapBehavior",value:[{value:'"none"'},{value:'"auto"'},{value:'"preview-first"'}]}}},tags:{}}}catch{}try{y.displayName="HoverCardContent",y.__docgenInfo={description:'The card (`.popover.hoverCard`): the popover surface at a fixed 300px.\nName it with `aria-label` ("Profile preview: Ishita Raghunathan").',displayName:"HoverCardContent",filePath:"/vercel/path0/src/components/HoverCard/HoverCard.tsx",methods:[],props:{asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}},sticky:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"sticky",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"enum",raw:'"always" | "partial"',value:[{value:'"always"'},{value:'"partial"'}]}},sideOffset:{defaultValue:{value:"space['1.5']"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:"Gap between the trigger and the card, in px.",name:"sideOffset",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{default:"6"},type:{name:"number"}},alignOffset:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"alignOffset",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"number"}},arrowPadding:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"arrowPadding",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"number"}},avoidCollisions:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"avoidCollisions",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"boolean"}},collisionBoundary:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"collisionBoundary",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"Boundary | Boundary[]"}},collisionPadding:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"collisionPadding",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:'number | Partial<Record<"left" | "right" | "bottom" | "top", number>>'}},hideWhenDetached:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"hideWhenDetached",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"boolean"}},updatePositionStrategy:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"}],description:"",name:"updatePositionStrategy",parent:{fileName:"path0/node_modules/@radix-ui/react-popper/dist/index.d.mts",name:"PopperContentProps"},required:!1,tags:{},type:{name:"enum",raw:'"always" | "optimized"',value:[{value:'"always"'},{value:'"optimized"'}]}},forceMount:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentProps"}],description:`Used to force mounting when more control is needed. Useful when
controlling animation with React animation libraries.`,name:"forceMount",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentProps"},required:!1,tags:{},type:{name:"true"}},onEscapeKeyDown:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"}],description:`Event handler called when the escape key is down.
Can be prevented.`,name:"onEscapeKeyDown",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"},required:!1,tags:{},type:{name:"((event: KeyboardEvent) => void)"}},onPointerDownOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"}],description:"Event handler called when the a `pointerdown` event happens outside of the `HoverCard`.\nCan be prevented.",name:"onPointerDownOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"},required:!1,tags:{},type:{name:"((event: PointerDownOutsideEvent) => void)"}},onFocusOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"}],description:"Event handler called when the focus moves outside of the `HoverCard`.\nCan be prevented.",name:"onFocusOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"},required:!1,tags:{},type:{name:"((event: FocusOutsideEvent) => void)"}},onInteractOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"}],description:"Event handler called when an interaction happens outside the `HoverCard`.\nSpecifically, when a `pointerdown` event happens outside or focus moves outside of it.\nCan be prevented.",name:"onInteractOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-hover-card/dist/index.d.mts",name:"HoverCardContentImplProps"},required:!1,tags:{},type:{name:"((event: PointerDownOutsideEvent | FocusOutsideEvent) => void)"}},side:{defaultValue:{value:"bottom"},declarations:[{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:`The side of the trigger the card opens on; Radix flips it when there is
no room.`,name:"side",required:!1,tags:{default:"'bottom'"},type:{name:"enum",raw:"HoverCardSide",value:[{value:'"left"'},{value:'"right"'},{value:'"bottom"'},{value:'"top"'}]}},align:{defaultValue:{value:"start"},declarations:[{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:"Alignment against the trigger. `end` is the HTML's `.popover--end`, for a\nname near the trailing edge.",name:"align",required:!1,tags:{default:"'start'"},type:{name:"enum",raw:"HoverCardAlign",value:[{value:'"center"'},{value:'"start"'},{value:'"end"'}]}},container:{defaultValue:null,declarations:[{fileName:"path0/src/components/HoverCard/HoverCard.tsx",name:"TypeLiteral"}],description:"Where the portal mounts. Defaults to `document.body`, which is themed by\nthe `data-brand` / `data-theme` attributes on `<html>`.",name:"container",required:!1,tags:{},type:{name:"Element | DocumentFragment | null"}}},tags:{}}}catch{}const{useArgs:ot}=__STORYBOOK_MODULE_PREVIEW_API__,st=["auto","preview-first","none"],it=["top","right","bottom","left"],dt=["start","center","end"],D=a=>({docs:{story:{inline:!1,height:`${a}px`}}}),qt={title:"Molecules/HoverCard",component:y,subcomponents:{HoverCard:C,HoverCardTrigger:w},tags:["autodocs"],parameters:{docs:{description:{component:["A richer popover that **previews** the thing behind a name — a mentor, a student, a cohort —","so the reader does not navigate away. Preview only: nothing inside is interactive, and","everything it shows also exists on the real page.","","`HoverCard` › `HoverCardTrigger asChild` (a `Link` or tertiary `Button`) · `HoverCardContent`",'(`aria-label="Profile preview: …"`).',"","Hover intent: opens after 400ms, closes 200ms after the pointer leaves, stays while the",'pointer is inside. Opens on focus, closes on blur. `role="note"`, and the trigger is',"`aria-describedby` the card even while it is closed, so its content is announced without","opening anything. Portals to `<body>`, themed by `data-brand` / `data-theme` on `<html>`."].join(`
`)}}},argTypes:{side:{control:"select",options:it,table:{defaultValue:{summary:"bottom"}},description:"The side of the trigger the card opens on."},align:{control:"select",options:dt,table:{defaultValue:{summary:"start"}},description:"Alignment against the trigger (`end` = `.popover--end`)."},sideOffset:{control:"number",table:{defaultValue:{summary:"6"}}},"aria-label":{control:"text",description:"The note’s accessible name."},avoidCollisions:{control:"boolean",table:{defaultValue:{summary:"true"}}},container:{control:!1},children:{control:!1}}},O=({gap:a=8,children:t})=>e.createElement("div",{style:{display:"grid",gap:a}},t),q=({gap:a=12,children:t})=>e.createElement("div",{style:{display:"flex",gap:a,alignItems:"center",flexWrap:"wrap"}},t),Te=({children:a})=>e.createElement("div",{style:{display:"flex",gap:12,alignItems:"center"}},a);function M({value:a,label:t}){return e.createElement("div",{style:{display:"grid",gap:2}},e.createElement(F,{as:"p",size:"3",className:"tabular-nums"},a),e.createElement(v,{as:"span",size:"xs",tone:"secondary"},t))}function R(){return e.createElement(O,null,e.createElement(Te,null,e.createElement(be,{size:"lg"},e.createElement(Pe,null,"IR")),e.createElement(O,{gap:2},e.createElement(F,{as:"p",size:"3"},"Ishita Raghunathan"),e.createElement(v,{as:"span",size:"sm",tone:"secondary"},"Principal Engineer · Distributed Systems"),e.createElement(v,{as:"span",size:"sm",tone:"secondary"},"Razorpay, Bengaluru"))),e.createElement(v,{size:"sm",tone:"secondary"},"Mentors SST System Design & the Batch of 2028 capstone track. Ex-Amazon, ex-Gojek."),e.createElement(q,{gap:24},e.createElement(M,{value:"142",label:"1:1 sessions"}),e.createElement(M,{value:"4.9",label:"Mentor rating"}),e.createElement(M,{value:"31",label:"Mentees"})),e.createElement(q,{gap:8},e.createElement(A,{tone:"brand"},"SST"),e.createElement(A,{tone:"success"},"Accepting mentees")))}function lt(){return e.createElement(O,null,e.createElement(Te,null,e.createElement(be,{size:"lg"},e.createElement(Pe,null,"AK")),e.createElement(O,{gap:2},e.createElement(F,{as:"p",size:"3"},"Aarav Krishnan"),e.createElement(v,{as:"span",size:"sm",tone:"secondary"},"SST-2029-0416 · Cohort 7 · Bengaluru"),e.createElement(v,{as:"span",size:"sm",tone:"secondary"},"aarav.k@sst.scaler.com"))),e.createElement(v,{size:"sm",tone:"secondary"},"Year 2, Applied Machine Learning elective. Capstone: a multi-region job scheduler."),e.createElement(q,{gap:8},e.createElement(A,{tone:"brand"},"Batch of 2029"),e.createElement(A,{tone:"warning"},"Scholarship review")))}const I=({children:a})=>e.createElement(w,{asChild:!0},e.createElement(Le,{variant:"tertiary",size:"sm"},a)),E={args:{open:!0,openDelay:400,closeDelay:200,side:"bottom",align:"start",sideOffset:6,"aria-label":"Profile preview: Ishita Raghunathan"},argTypes:{open:{control:"boolean",description:"Story only: the card is open (two-way)."},openDelay:{control:"number",description:"HoverCard: hover intent before opening, ms.",table:{defaultValue:{summary:"400"}}},closeDelay:{control:"number",description:"HoverCard: grace before closing, ms.",table:{defaultValue:{summary:"200"}}}},parameters:D(420),render:function({open:t,openDelay:n,closeDelay:o,...d}){const[,r]=ot();return e.createElement("div",{style:{paddingBottom:340}},e.createElement(v,{size:"sm",tone:"secondary"},"Week 9 System Design review is led by"," ",e.createElement(C,{open:t,onOpenChange:s=>r({open:s}),openDelay:n,closeDelay:o},e.createElement(I,null,"Ishita Raghunathan"),e.createElement(y,{...d},e.createElement(R,null))),", with office hours every Thursday."))}},H={name:"Mentor preview, triggered from a name",parameters:{...D(400),controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:320}},e.createElement(v,{size:"sm",tone:"secondary"},"Week 9 System Design review is led by"," ",e.createElement(C,{defaultOpen:!0},e.createElement(I,null,"Ishita Raghunathan"),e.createElement(y,{"aria-label":"Profile preview: Ishita Raghunathan"},e.createElement(R,null))),", with office hours every Thursday."))},T={name:"Student preview, align end",parameters:{...D(360),controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:280,maxWidth:560}},e.createElement(v,{size:"sm",tone:"secondary"},"Flagged for the scholarship review call:"," ",e.createElement(C,{defaultOpen:!0},e.createElement(I,null,"Aarav Krishnan"),e.createElement(y,{align:"end","aria-label":"Profile preview: Aarav Krishnan"},e.createElement(lt,null))),", ahead of the 18 Mar 2026 committee."))},_={parameters:{...D(400),controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:320}},e.createElement(v,{size:"sm",tone:"secondary"},"Week 9 System Design review is led by"," ",e.createElement(C,null,e.createElement(I,null,"Ishita Raghunathan"),e.createElement(y,{"aria-label":"Profile preview: Ishita Raghunathan"},e.createElement(R,null))),", with office hours every Thursday."))},N={name:"On touch: tap to preview",args:{tapBehavior:"preview-first"},argTypes:{tapBehavior:{control:"inline-radio",options:st,description:"HoverCardTrigger: what a tap on a touch screen does (the link row below).",table:{defaultValue:{summary:"auto"}}}},parameters:D(460),render:({tapBehavior:a})=>e.createElement("div",{style:{paddingBottom:340}},e.createElement(O,null,e.createElement(v,{size:"sm",tone:"secondary"},"Button trigger, tap to open:"," ",e.createElement(C,null,e.createElement(I,null,"Ishita Raghunathan"),e.createElement(y,{"aria-label":"Profile preview: Ishita Raghunathan"},e.createElement(R,null)))),e.createElement(v,{size:"sm",tone:"secondary"},"Link trigger, ",e.createElement("code",null,'tapBehavior="',a,'"'),":"," ",e.createElement(C,null,e.createElement(w,{asChild:!0,tapBehavior:a},e.createElement(qe,{href:"#mentor-ishita"},"Ishita Raghunathan")),e.createElement(y,{"aria-label":"Profile preview: Ishita Raghunathan"},e.createElement(R,null))))))},Ft=["Playground","MentorPreview","StudentPreview","Rest","OnTouch"];var G,$,Y,J,Q;E.parameters={...E.parameters,docs:{...(G=E.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    open: true,
    openDelay: 400,
    closeDelay: 200,
    side: 'bottom',
    align: 'start',
    sideOffset: 6,
    'aria-label': 'Profile preview: Ishita Raghunathan'
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Story only: the card is open (two-way).'
    },
    openDelay: {
      control: 'number',
      description: 'HoverCard: hover intent before opening, ms.',
      table: {
        defaultValue: {
          summary: '400'
        }
      }
    },
    closeDelay: {
      control: 'number',
      description: 'HoverCard: grace before closing, ms.',
      table: {
        defaultValue: {
          summary: '200'
        }
      }
    }
  },
  parameters: openInDocs(420),
  render: function PlaygroundStory({
    open,
    openDelay,
    closeDelay,
    ...content
  }) {
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    return <div style={{
      paddingBottom: 340
    }}>
        <Text size="sm" tone="secondary">
          Week 9 System Design review is led by{' '}
          <HoverCard open={open} onOpenChange={next => updateArgs({
          open: next
        })} openDelay={openDelay} closeDelay={closeDelay}>
            <NameTrigger>Ishita Raghunathan</NameTrigger>
            <HoverCardContent {...content}>
              <MentorCard />
            </HoverCardContent>
          </HoverCard>
          , with office hours every Thursday.
        </Text>
      </div>;
  }
}`,...(Y=($=E.parameters)==null?void 0:$.docs)==null?void 0:Y.source},description:{story:"`open` is two-way: hovering, focus and blur update the control.",...(Q=(J=E.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var X,Z,ee,te,ae;H.parameters={...H.parameters,docs:{...(X=H.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Mentor preview, triggered from a name',
  parameters: {
    ...openInDocs(400),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 320
  }}>
      <Text size="sm" tone="secondary">
        Week 9 System Design review is led by{' '}
        <HoverCard defaultOpen>
          <NameTrigger>Ishita Raghunathan</NameTrigger>
          <HoverCardContent aria-label="Profile preview: Ishita Raghunathan">
            <MentorCard />
          </HoverCardContent>
        </HoverCard>
        , with office hours every Thursday.
      </Text>
    </div>
}`,...(ee=(Z=H.parameters)==null?void 0:Z.docs)==null?void 0:ee.source},description:{story:"The mentor preview, open: avatar, role, stats and badges.",...(ae=(te=H.parameters)==null?void 0:te.docs)==null?void 0:ae.description}}};var re,ne,oe,se,ie;T.parameters={...T.parameters,docs:{...(re=T.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'Student preview, align end',
  parameters: {
    ...openInDocs(360),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 280,
    maxWidth: 560
  }}>
      <Text size="sm" tone="secondary">
        Flagged for the scholarship review call:{' '}
        <HoverCard defaultOpen>
          <NameTrigger>Aarav Krishnan</NameTrigger>
          <HoverCardContent align="end" aria-label="Profile preview: Aarav Krishnan">
            <StudentCard />
          </HoverCardContent>
        </HoverCard>
        , ahead of the 18 Mar 2026 committee.
      </Text>
    </div>
}`,...(oe=(ne=T.parameters)==null?void 0:ne.docs)==null?void 0:oe.source},description:{story:'A second trigger near the trailing edge: `align="end"`. Hover or Tab to it.',...(ie=(se=T.parameters)==null?void 0:se.docs)==null?void 0:ie.description}}};var de,le,ce,pe,me;_.parameters={..._.parameters,docs:{...(de=_.parameters)==null?void 0:de.docs,source:{originalSource:`{
  parameters: {
    ...openInDocs(400),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 320
  }}>
      <Text size="sm" tone="secondary">
        Week 9 System Design review is led by{' '}
        <HoverCard>
          <NameTrigger>Ishita Raghunathan</NameTrigger>
          <HoverCardContent aria-label="Profile preview: Ishita Raghunathan">
            <MentorCard />
          </HoverCardContent>
        </HoverCard>
        , with office hours every Thursday.
      </Text>
    </div>
}`,...(ce=(le=_.parameters)==null?void 0:le.docs)==null?void 0:ce.source},description:{story:"Rest state: hover (400ms intent) or Tab to the name.",...(me=(pe=_.parameters)==null?void 0:pe.docs)==null?void 0:me.description}}};var ue,he,ve,fe,ge;N.parameters={...N.parameters,docs:{...(ue=N.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'On touch: tap to preview',
  args: {
    tapBehavior: 'preview-first'
  },
  argTypes: {
    tapBehavior: {
      control: 'inline-radio',
      options: TAP_BEHAVIORS,
      description: 'HoverCardTrigger: what a tap on a touch screen does (the link row below).',
      table: {
        defaultValue: {
          summary: 'auto'
        }
      }
    }
  },
  parameters: openInDocs(460),
  render: ({
    tapBehavior
  }) => <div style={{
    paddingBottom: 340
  }}>
      <Stack>
        <Text size="sm" tone="secondary">
          Button trigger, tap to open:{' '}
          <HoverCard>
            <NameTrigger>Ishita Raghunathan</NameTrigger>
            <HoverCardContent aria-label="Profile preview: Ishita Raghunathan">
              <MentorCard />
            </HoverCardContent>
          </HoverCard>
        </Text>
        <Text size="sm" tone="secondary">
          Link trigger, <code>tapBehavior=&quot;{tapBehavior}&quot;</code>:{' '}
          <HoverCard>
            <HoverCardTrigger asChild tapBehavior={tapBehavior}>
              <Link href="#mentor-ishita">Ishita Raghunathan</Link>
            </HoverCardTrigger>
            <HoverCardContent aria-label="Profile preview: Ishita Raghunathan">
              <MentorCard />
            </HoverCardContent>
          </HoverCard>
        </Text>
      </Stack>
    </div>
}`,...(ve=(he=N.parameters)==null?void 0:he.docs)==null?void 0:ve.source},description:{story:`On a touch screen (open this story in a phone emulator, or on a phone).
Radix ignores touch for hover and iOS does not focus a button on tap, so the
card has a tap path, set per trigger with \`tapBehavior\`:

- A **button** trigger (\`auto\`): a tap opens the card, the next tap or a tap
  outside closes it.
- A **link** trigger (\`auto\`): a tap navigates, as a link must. Everything in
  the card is on the page the link leads to, so nothing is lost.
- A link with \`preview-first\`: the first tap opens the card instead of
  navigating; a second tap while it is open follows the link. Opt in only
  where the preview is the point, and say so in the UI.

Mouse, pen and keyboard behave exactly as on desktop in every case.`,...(ge=(fe=N.parameters)==null?void 0:fe.docs)==null?void 0:ge.description}}};export{H as MentorPreview,N as OnTouch,E as Playground,_ as Rest,T as StudentPreview,Ft as __namedExportsOrder,qt as default};
