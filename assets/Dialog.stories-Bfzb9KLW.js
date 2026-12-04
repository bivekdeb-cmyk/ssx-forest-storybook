import{r as e}from"./iframe-DXbzFobU.js";import{s as ra}from"./CheckCircle.es-Dshb8sWo.js";import{c as J}from"./Warning.es-BZoZiLGu.js";import{m as sa}from"./WarningCircle.es-BaB4D3ZE.js";import{D as Je,a as da,b as ca,c as ma,d as pa,e as ua,f as ga,g as ha}from"./index-CPnONki_.js";import{u as fa}from"./index-gHuZECcj.js";import{c as C,a as ya}from"./cn-HysEarNk.js";import{C as Da,B as l}from"./Button-lBOCrm8L.js";import{u as ba}from"./use-composed-refs-Bfr16Ixt.js";import{t as va,T as ee}from"./Text-BF6xVqE8.js";import{h as wa}from"./Heading-x1iac-Ro.js";import{I as Ca}from"./IconButton-BV-lyKSZ.js";import{S as K}from"./story-layout-Dyssaz6G.js";import{I as W}from"./Icon-BwUD7ud4.js";import{F as _,a as xa}from"./Field-Blouj7yi.js";import{C as Qe}from"./Checkbox-DZaYh9i7.js";import{I as ae}from"./Input-C4LcK073.js";import{P as Ea}from"./PhoneInput-B9fk73le.js";import{f as Ta,g as _a,e as Na,d as Ba,c as Sa}from"./Select-36tuMolq.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-M2RG5F6j.js";import"./index-qTS608xz.js";import"./index-CNnu-d54.js";import"./index-hXZ0xJ5K.js";import"./index-BrxRfeP6.js";import"./Combination-oqio8wj7.js";import"./index-DXKGQdte.js";import"./Spinner-CMYmeqP6.js";import"./compose-refs-B25YpYSj.js";import"./use-id-BpLVeQzg.js";import"./index-DBs_2VGA.js";import"./index-PSDHuchY.js";import"./index-BGvnaNgq.js";import"./index-DpMICyTS.js";import"./index-CB2VXmIQ.js";import"./index-B6xCJ3On.js";import"./scale.generated-CBk-dfEc.js";function La(a){return e.createElement("svg",{viewBox:"0 0 256 256",fill:"currentColor","aria-hidden":"true",focusable:"false",...a},e.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))}function Aa(a){return e.createElement("svg",{viewBox:"0 0 256 256",fill:"currentColor","aria-hidden":"true",focusable:"false",...a},e.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"}))}const ea=e.createContext("default"),aa=e.createContext(!0),r=e.forwardRef(function({asChild:n=!1,...o},t){return e.createElement(Je,{ref:t,asChild:n,"data-dialog-close":"",...n?null:{"data-slot":"dialog-close"},...o})});r.displayName="DialogClose";const m=e.forwardRef(function({asChild:n=!1,...o},t){return e.createElement(ga,{ref:t,asChild:n,...n?null:{"data-slot":"dialog-trigger"},...o})});m.displayName="DialogTrigger";const X=ya(["fixed top-1/2 left-1/2 z-dialog -translate-x-1/2 -translate-y-1/2","w-[min(var(--size-panel-lg),calc(100vw-var(--space-8)))] max-sm:w-[calc(100vw-var(--space-6))]","flex max-h-[calc(100dvh-var(--space-8))] flex-col overflow-hidden","short-sm:max-h-[calc(100dvh-var(--space-4))]","rounded-xl border border-border-raised bg-surface-raised text-content shadow-overlay","font-sans outline-none","data-[state=open]:animate-ssx-dialog-in data-[state=closed]:animate-ssx-dialog-out","motion-reduce:animate-none"]),Pa=["[--dialog-split-w:min(var(--size-panel-2xl),calc(100vw-var(--space-8)))] [--dialog-media-w:calc(var(--dialog-split-w)*0.4)]","sm:w-[var(--dialog-split-w)] sm:ps-[var(--dialog-media-w)]","sm:min-h-[min(var(--dialog-split-min-height),calc(100dvh-var(--space-8)))]"],p=e.forwardRef(function({className:n,variant:o="default",layout:t="default",showClose:i=!1,closeLabel:s="Close",container:v,role:N,children:B,onOpenAutoFocus:D,onPointerDownOutside:d,onInteractOutside:w,...Y},$){const z=e.useRef(null),S=ba($,z),x=o==="destructive",j=e.useContext(aa),T=y=>{var A;if(D==null||D(y),y.defaultPrevented||!x)return;const L=(A=z.current)==null?void 0:A.querySelector('[data-slot="dialog-footer"] [data-dialog-close]');L&&(y.preventDefault(),L.focus())},Z=y=>{d==null||d(y),x&&y.preventDefault()},U=y=>{w==null||w(y),x&&y.preventDefault()};return e.createElement(ma,{container:v},e.createElement(Da,{value:void 0},e.createElement(pa,{"data-slot":"dialog-overlay",className:C("fixed inset-0 z-overlay bg-surface-overlay-scrim","data-[state=open]:animate-ssx-overlay-in data-[state=closed]:animate-ssx-overlay-out","motion-reduce:animate-none")}),e.createElement(ua,{ref:S,"data-slot":"dialog-content","data-variant":o,"data-layout":t,"data-elevation":"raised",role:N??(x?"alertdialog":"dialog"),"aria-modal":j?"true":void 0,className:C(X(),t==="split"&&Pa,i&&t==="default"&&"[&>[data-slot=dialog-header]]:pe-16",i&&t==="split"&&"sm:[&>[data-slot=dialog-header]]:pe-16",n),onOpenAutoFocus:T,onPointerDownOutside:Z,onInteractOutside:U,...Y},e.createElement(ea.Provider,{value:t},B),i?e.createElement(Je,{asChild:!0},e.createElement(Ca,{variant:"neutral",size:"sm","aria-label":s,"data-dialog-close-x":"",className:C("absolute top-4 right-4 z-raised short-sm:top-2",t!=="default"&&"border-border-raised bg-surface-raised text-content shadow-raised",t==="split"&&"sm:border-transparent sm:bg-transparent sm:text-content-secondary sm:shadow-none")},e.createElement(La,null))):null)))});p.displayName="DialogContent";const E=e.forwardRef(function({className:n,src:o,alt:t="",label:i,children:s,...v},N){const D=e.useContext(ea)==="split",d=!o&&(s==null||s===!1),w=d&&!t;return e.createElement("div",{ref:N,"data-slot":"dialog-media","data-layout":D?"split":"strip","data-placeholder":d?"":void 0,role:d&&t?"img":void 0,"aria-label":d&&t?t:void 0,"aria-hidden":w?"true":void 0,className:C("relative order-first w-full shrink-0 overflow-hidden bg-surface-sunken","border-b border-border-decorative",D?["aspect-video max-h-(--overlay-media-max-height)","sm:absolute sm:inset-y-0 sm:start-0 sm:w-[var(--dialog-media-w)]","sm:aspect-auto sm:max-h-none sm:border-e sm:border-b-0"]:"aspect-banner max-h-(--overlay-media-max-height)","[&>img]:absolute [&>img]:inset-0 [&>img]:block [&>img]:size-full [&>img]:object-cover",n),...v},o?e.createElement("img",{src:o,alt:t,decoding:"async"}):d?e.createElement("span",{"data-slot":"dialog-media-placeholder",className:"absolute inset-0 grid place-content-center gap-1 p-4 text-center text-content-secondary"},e.createElement(Aa,{className:"mx-auto size-icon-xl opacity-disabled"}),i!=null&&i!==!1&&i!==""?e.createElement("span",{className:"type-eyebrow"},i):null):s)});E.displayName="DialogMedia";const u=e.forwardRef(function({className:n,icon:o,children:t,...i},s){return e.createElement("div",{ref:s,"data-slot":"dialog-header",className:C("flex shrink-0 items-start gap-4 border-b border-border-decorative p-5","short-sm:py-3",n),...i},o!=null&&o!==!1?e.createElement("span",{"data-slot":"dialog-header-icon","aria-hidden":"true",className:"mt-1 flex flex-none [&_svg:not([class*='size-'])]:size-icon-xl"},o):null,e.createElement("div",{"data-slot":"dialog-header-text",className:"grid min-w-0 flex-1 gap-1"},t))});u.displayName="DialogHeader";const g=e.forwardRef(function({className:n,...o},t){return e.createElement(ca,{ref:t,"data-slot":"dialog-title",className:C(wa({size:"2"}),"text-content",n),...o})});g.displayName="DialogTitle";const h=e.forwardRef(function({className:n,...o},t){return e.createElement(da,{ref:t,"data-slot":"dialog-description",className:C(va({size:"sm",tone:"secondary"}),"m-0",n),...o})});h.displayName="DialogDescription";const b=e.forwardRef(function({className:n,...o},t){return e.createElement("div",{ref:t,"data-slot":"dialog-body",className:C("min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 short-sm:py-3","[--scroll-pad-x:var(--space-5)] [--scroll-pad-bottom:var(--space-5)] short-sm:[--scroll-pad-bottom:var(--space-3)]",n),...o})});b.displayName="DialogBody";const f=e.forwardRef(function({className:n,...o},t){return e.createElement("div",{ref:t,"data-slot":"dialog-footer",className:C("flex shrink-0 flex-wrap justify-end gap-2 border-t border-border-decorative px-5 py-4","short-sm:py-2",n),...o})});f.displayName="DialogFooter";function c({open:a,defaultOpen:n,onOpenChange:o,modal:t,title:i,description:s,trigger:v,triggerVariant:N,variant:B="default",cancelLabel:D="Cancel",confirmLabel:d,onConfirm:w,confirmLoading:Y=!1,showClose:$=!1,closeLabel:z="Close",layout:S="default",mediaSrc:x,mediaAlt:j="",children:T}){const[Z,U]=fa({prop:a,defaultProp:n??!1,onChange:o,caller:"Dialog"}),y=i!=null&&i!==!1,L=B==="destructive";let A=T;if(y){const ia=Q=>{w==null||w(Q),Q.defaultPrevented||U(!1)};A=e.createElement(e.Fragment,null,v!=null&&v!==!1?e.createElement(m,{asChild:!0},e.isValidElement(v)?v:e.createElement(l,{variant:N??(L?"danger":"primary")},v)):null,e.createElement(p,{variant:B,showClose:$,closeLabel:z,layout:x&&S==="default"?"strip":S},e.createElement(u,null,e.createElement(g,null,i),s!=null&&s!==!1?e.createElement(h,null,s):null),x||S!=="default"?e.createElement(E,{src:x||void 0,alt:j}):null,T!=null&&T!==!1?e.createElement(b,null,T):null,D||d?e.createElement(f,null,D?e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},D)):null,d?e.createElement(l,{variant:L?"danger":"primary",loading:Y,onClick:ia},d):null):null))}return e.createElement(ha,{open:Z,onOpenChange:U,modal:t},e.createElement(aa.Provider,{value:t!==!1},A))}c.displayName="Dialog";try{c.displayName="Dialog",c.__docgenInfo={description:"The state holder (`open` / `defaultOpen` / `onOpenChange`, `modal`). In the\ncompound API it renders no DOM of its own.",displayName:"Dialog",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{open:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"}],description:"",name:"open",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"},required:!1,tags:{},type:{name:"boolean"}},defaultOpen:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"}],description:"",name:"defaultOpen",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"},required:!1,tags:{},type:{name:"boolean"}},onOpenChange:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"}],description:"",name:"onOpenChange",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"},required:!1,tags:{},type:{name:"((open: boolean) => void)"}},modal:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"}],description:"",name:"modal",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogProps"},required:!1,tags:{},type:{name:"boolean"}},title:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form. With `title` set, the Dialog builds its own trigger, header,\nbody (`children`) and footer, so a CMS blok can describe a whole dialog in\nstrings. Leave it unset for the compound API.",name:"title",required:!1,tags:{},type:{name:"ReactNode"}},description:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the line under the title, wired as `aria-describedby`.",name:"description",required:!1,tags:{},type:{name:"ReactNode"}},trigger:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the button that opens the dialog. A string becomes a `Button`\nlabel; an element is used as-is (it must accept a ref and `onClick`).",name:"trigger",required:!1,tags:{},type:{name:"ReactNode"}},triggerVariant:{defaultValue:{value:"'primary', or 'danger' for a destructive dialog"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the trigger Button's variant, when `trigger` is a string.",name:"triggerVariant",required:!1,tags:{default:"'primary', or 'danger' for a destructive dialog"},type:{name:"enum",raw:"ButtonVariant",value:[{value:'"danger"'},{value:'"primary"'},{value:'"secondary"'},{value:'"tertiary"'},{value:'"neutral"'}]}},variant:{defaultValue:{value:"default"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: `destructive` makes an `alertdialog` whose confirm button is\n`danger` (see `DialogContent`).",name:"variant",required:!1,tags:{default:"'default'"},type:{name:"enum",raw:"DialogVariant",value:[{value:'"default"'},{value:'"destructive"'}]}},cancelLabel:{defaultValue:{value:"Cancel"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the safe answer, a `DialogClose`. Empty string: no cancel button.",name:"cancelLabel",required:!1,tags:{default:"'Cancel'"},type:{name:"string"}},confirmLabel:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the committing button's label. Unset: no confirm button.",name:"confirmLabel",required:!1,tags:{},type:{name:"string"}},onConfirm:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: called when the confirm button is pressed. The dialog then\ncloses, unless you call `event.preventDefault()` (to keep it open while a\nrequest is in flight, with `confirmLoading`).",name:"onConfirm",required:!1,tags:{},type:{name:"((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)"}},confirmLoading:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the confirm button is busy (`Button loading`). The dialog\nstays open until the server answers.",name:"confirmLoading",required:!1,tags:{default:"false"},type:{name:"boolean"}},showClose:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: draw the × close button.",name:"showClose",required:!1,tags:{default:"false"},type:{name:"boolean"}},layout:{defaultValue:{value:"default"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: where `mediaSrc` goes, `strip` (top) or `split` (left). With a\n`mediaSrc` and `default`, it is a strip; `strip` / `split` with no\n`mediaSrc` show the image placeholder.",name:"layout",required:!1,tags:{default:"'default'"},type:{name:"enum",raw:"DialogLayout",value:[{value:'"default"'},{value:'"split"'},{value:'"strip"'}]}},mediaSrc:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: an image URL for the dialog's picture (`DialogMedia`).",name:"mediaSrc",required:!1,tags:{},type:{name:"string"}},mediaAlt:{defaultValue:{value:""},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: alt text for `mediaSrc`. Empty: decorative.",name:"mediaAlt",required:!1,tags:{},type:{name:"string"}},closeLabel:{defaultValue:{value:"Close"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Flat form: the × button's accessible name.",name:"closeLabel",required:!1,tags:{default:"'Close'"},type:{name:"string"}}},tags:{}}}catch{}try{r.displayName="DialogClose",r.__docgenInfo={description:'Closes the dialog. Use with `asChild` and a `Button`\n(`<DialogClose asChild><Button variant="tertiary">Cancel</Button></DialogClose>`),\nwhich keeps its own look and `data-slot`. In a `destructive` dialog the first\n`DialogClose` in the footer receives focus on open.',displayName:"DialogClose",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{disabled:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"}],description:"",name:"disabled",parent:{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"},required:!1,tags:{},type:{name:"boolean"}},name:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"}],description:"",name:"name",parent:{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"},required:!1,tags:{},type:{name:"string"}},asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{m.displayName="DialogTrigger",m.__docgenInfo={description:'Opens the dialog. Use with `asChild` and a `Button`; Radix adds\n`aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` and `data-state`,\nand focus returns here on close.',displayName:"DialogTrigger",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{disabled:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"}],description:"",name:"disabled",parent:{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"},required:!1,tags:{},type:{name:"boolean"}},name:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"}],description:"",name:"name",parent:{fileName:"path0/node_modules/@types/react/index.d.ts",name:"ButtonHTMLAttributes"},required:!1,tags:{},type:{name:"string"}},asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{X.displayName="dialogContentVariants",X.__docgenInfo={description:"",displayName:"dialogContentVariants",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{class:{defaultValue:null,declarations:[{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"}],description:"",name:"class",required:!1,tags:{},type:{name:"ClassValue"}},className:{defaultValue:null,declarations:[{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"ClassValue"}}},tags:{}}}catch{}try{p.displayName="DialogContent",p.__docgenInfo={description:"The panel, with its scrim, in a portal. Compose `DialogHeader`,\n`DialogBody` and `DialogFooter` inside it.",displayName:"DialogContent",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}},forceMount:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogContentProps"}],description:`Used to force mounting when more control is needed. Useful when
controlling animation with React animation libraries.`,name:"forceMount",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogContentProps"},required:!1,tags:{},type:{name:"true"}},onCloseAutoFocus:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogContentImplProps"}],description:`Event handler called when auto-focusing on close.
Can be prevented.`,name:"onCloseAutoFocus",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogContentImplProps"},required:!1,tags:{},type:{name:"((event: Event) => void)"}},onEscapeKeyDown:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"}],description:`Event handler called when the escape key is down.
Can be prevented.`,name:"onEscapeKeyDown",parent:{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"},required:!1,tags:{},type:{name:"((event: KeyboardEvent) => void)"}},onPointerDownOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"}],description:"Event handler called when the a `pointerdown` event happens outside of the `DismissableLayer`.\nCan be prevented.",name:"onPointerDownOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"},required:!1,tags:{},type:{name:"((event: PointerDownOutsideEvent) => void)"}},deferPointerDownOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"}],description:"When `true`, a `'pointerdown'` event outside of the layered element will\nwait for the interaction's click event before dispatching, allowing\nthird-party code to stop propagation of later events and cancel dismissal.",name:"deferPointerDownOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"},required:!1,tags:{},type:{name:"boolean"}},onFocusOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"}],description:"Event handler called when the focus moves outside of the `DismissableLayer`.\nCan be prevented.",name:"onFocusOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"},required:!1,tags:{},type:{name:"((event: FocusOutsideEvent) => void)"}},onInteractOutside:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"}],description:"Event handler called when an interaction happens outside the `DismissableLayer`.\nSpecifically, when a `pointerdown` event happens outside or focus moves outside of it.\nCan be prevented.",name:"onInteractOutside",parent:{fileName:"path0/node_modules/@radix-ui/react-dismissable-layer/dist/index.d.mts",name:"DismissableLayerProps"},required:!1,tags:{},type:{name:"((event: PointerDownOutsideEvent | FocusOutsideEvent) => void)"}},onOpenAutoFocus:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogContentImplProps"}],description:`Event handler called when auto-focusing on open.
Can be prevented.`,name:"onOpenAutoFocus",parent:{fileName:"path0/node_modules/@radix-ui/react-dialog/dist/index.d.mts",name:"DialogContentImplProps"},required:!1,tags:{},type:{name:"((event: Event) => void)"}},variant:{defaultValue:{value:"default"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:'`destructive` for a confirmation that loses something ("Withdraw\napplication"): `role="alertdialog"`, a scrim click does not dismiss, and\nfocus opens on the footer\'s first `DialogClose` (the safe answer).',name:"variant",required:!1,tags:{default:"'default'"},type:{name:"enum",raw:"DialogVariant",value:[{value:'"default"'},{value:'"destructive"'}]}},layout:{defaultValue:{value:"default"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Where a `DialogMedia` goes. `strip`: a 2:1 band across the top. `split`:\nbeside the content (left, two fifths of an 800px panel) from `sm` up,\nstacked on top on a phone. Either way flush to the panel's edges.",name:"layout",required:!1,tags:{default:"'default'"},type:{name:"enum",raw:"DialogLayout",value:[{value:'"default"'},{value:'"split"'},{value:'"strip"'}]}},showClose:{defaultValue:{value:"false"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:`Draw a close (×) button in the top-right corner. The HTML's confirmations
have none — their footer IS the answer — so it is off by default; turn it
on for a form dialog whose footer has no Cancel.`,name:"showClose",required:!1,tags:{default:"false"},type:{name:"boolean"}},closeLabel:{defaultValue:{value:"Close"},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"The accessible name of the × button, with `showClose`.",name:"closeLabel",required:!1,tags:{default:"'Close'"},type:{name:"string"}},container:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Where the portal mounts. Defaults to `document.body`, which is themed by\nthe `data-brand` / `data-theme` attributes on `<html>`.",name:"container",required:!1,tags:{},type:{name:"Element | DocumentFragment | null"}}},tags:{}}}catch{}try{E.displayName="DialogMedia",E.__docgenInfo={description:"The picture of a `strip` or `split` dialog (see `DialogContent` `layout`):\nflush to the panel's edges and clipped by its corners. The photo, a child\nimage, or a placeholder (sunken surface, image glyph, optional caption).",displayName:"DialogMedia",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{src:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:"Image URL, cropped to the frame (`object-fit: cover`). Or pass your own\n`<img>` / `next/image` (`fill`) as the child. Neither: the placeholder.",name:"src",required:!1,tags:{},type:{name:"string"}},alt:{defaultValue:{value:""},declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:'Alt text. Empty (the default) makes the picture decorative: the title and\ndescription already say what the dialog is. On the placeholder, a\nnon-empty `alt` names the frame (`role="img"`).',name:"alt",required:!1,tags:{default:"''"},type:{name:"string"}},label:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:`The placeholder's caption ("Campus photo · 2 : 1"), under its image glyph.`,name:"label",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{u.displayName="DialogHeader",u.__docgenInfo={description:"The head band: optional status icon, then `DialogTitle` and\n`DialogDescription`, over a hairline.",displayName:"DialogHeader",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{icon:{defaultValue:null,declarations:[{fileName:"path0/src/components/Dialog/Dialog.tsx",name:"TypeLiteral"}],description:'The single status glyph beside the title and description (the HTML\'s\n32px `icon--xl`, inked by the decision\'s status: success for "Publish",\ndanger for "Withdraw"). Pass an `Icon` with its `tone`; it is decorative.',name:"icon",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{g.displayName="DialogTitle",g.__docgenInfo={description:"The dialog's name (an `h2`, the Heading `2` size). Required: Radix labels\nthe panel with it. Visually hide it if the design has no visible title.",displayName:"DialogTitle",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{h.displayName="DialogDescription",h.__docgenInfo={description:"What happens if the person confirms: who is affected and whether it can be\nundone. Wired as `aria-describedby`.",displayName:"DialogDescription",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{asChild:{defaultValue:{value:"false"},declarations:[{fileName:"path0/node_modules/@radix-ui/react-primitive/dist/index.d.mts",name:"TypeLiteral"}],description:"",name:"asChild",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}try{b.displayName="DialogBody",b.__docgenInfo={description:"The middle band. Scrolls when the panel would outgrow the viewport.",displayName:"DialogBody",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{},tags:{}}}catch{}try{f.displayName="DialogFooter",f.__docgenInfo={description:"The answer row, right-aligned: the safe answer (a `DialogClose` tertiary\nButton) first, the committing Button last.",displayName:"DialogFooter",filePath:"/vercel/path0/src/components/Dialog/Dialog.tsx",methods:[],props:{},tags:{}}}catch{}const ka=["default","destructive"],Va=["default","strip","split"],ta=`data:image/svg+xml;utf8,${encodeURIComponent(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">','<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">','<stop offset="0" stop-color="#1b2a6b"/><stop offset=".55" stop-color="#6d4bb3"/><stop offset="1" stop-color="#f29a6b"/>',"</linearGradient></defs>",'<rect width="800" height="1000" fill="url(#s)"/>','<circle cx="560" cy="420" r="90" fill="#ffd9a8" opacity=".85"/>','<path d="M0 640h140V470h170v110h120V360h160v280h210v360H0z" fill="#161a3a"/>','<path d="M0 800q200-60 400-20t400 10v210H0z" fill="#0c0f24"/>',"</svg>"].join(""))}`,Oa=["primary","secondary","tertiary","danger","neutral"],_t={title:"Organisms/Dialog",component:c,subcomponents:{DialogTrigger:m,DialogContent:p,DialogHeader:u,DialogTitle:g,DialogDescription:h,DialogBody:b,DialogFooter:f,DialogClose:r,DialogMedia:E},tags:["autodocs"],parameters:{docs:{description:{component:["A modal that stops everything until the person decides. Use it only for a decision that cannot be","undone by navigating away, or a short form that must not lose the page behind it. Radix Dialog:","focus is trapped, Escape and the scrim close it, focus returns to the trigger, the page is scroll-locked,","and the panel is labelled by `DialogTitle` and described by `DialogDescription`.","",'`variant="destructive"` is an `alertdialog`: the scrim does not dismiss it and focus opens on the safe',"answer (the footer's first `DialogClose`). Motion is productive only — a short scale-and-fade — and","nothing expressive, ever, on a destructive confirm.","","Compound API first; the flat `title` / `description` / `trigger` / `confirmLabel` form maps onto a","Storyblok blok (the body is `children`).","","**Media.** `DialogMedia` + `layout` on `DialogContent`: `strip` is a 2:1 picture across the top;","`split` puts the picture left (two fifths of an 800px panel) from `sm` up and stacks it on top on a","phone. Always flush to the panel edges, clipped by its corners; the × gets a raised chip wherever it","sits on the picture. Flat form: `layout`, `mediaSrc`, `mediaAlt`."].join(`
`)}}},args:{title:"Publish Week 6 grades?",description:"84 students in Cohort 7 will be emailed their Data Structures & Algorithms score and rank. You can still re-grade an individual submission afterwards.",trigger:"Publish Week 6 grades",variant:"default",cancelLabel:"Cancel",confirmLabel:"Publish to 84 students",confirmLoading:!1,showClose:!1,closeLabel:"Close",layout:"default",mediaSrc:"",mediaAlt:"",defaultOpen:!1,modal:!0},argTypes:{title:{control:"text",description:"Flat form: the dialog title. Setting it turns the flat form on."},description:{control:"text"},trigger:{control:"text"},triggerVariant:{control:"select",options:Oa},variant:{control:"select",options:ka},cancelLabel:{control:"text"},confirmLabel:{control:"text"},confirmLoading:{control:"boolean"},showClose:{control:"boolean"},closeLabel:{control:"text"},layout:{control:"inline-radio",options:Va,description:"Flat form: `strip` (top) or `split` (left) picture; the placeholder with no `mediaSrc`."},mediaSrc:{control:"text",description:'Flat form: an image URL (a strip unless `layout="split"`).'},mediaAlt:{control:"text"},open:{control:"boolean"},defaultOpen:{control:"boolean"},modal:{control:"boolean"},onOpenChange:{action:"openChange"},onConfirm:{action:"confirm"},children:{control:!1}}},P={render:a=>e.createElement(c,{key:`${a.variant}-${String(a.defaultOpen)}`,...a,mediaSrc:a.mediaSrc||void 0},e.createElement(_,{label:"Include the cohort percentile in the email",orientation:"horizontal"},e.createElement(Qe,{defaultChecked:!0})))},k={parameters:{controls:{disable:!0}},name:"Confirm · default",render:()=>e.createElement(K,{label:"confirm · default · click to open"},e.createElement(c,null,e.createElement(m,{asChild:!0},e.createElement(l,null,"Publish Week 6 grades")),e.createElement(p,null,e.createElement(u,{icon:e.createElement(W,{size:"xl",tone:"success"},e.createElement(ra,{weight:"fill"}))},e.createElement(g,null,"Publish Week 6 grades?"),e.createElement(h,null,"84 students in Cohort 7 will be emailed their Data Structures & Algorithms score and rank. You can still re-grade an individual submission afterwards.")),e.createElement(b,null,e.createElement(_,{label:"Include the cohort percentile in the email",orientation:"horizontal"},e.createElement(Qe,{defaultChecked:!0}))),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Cancel")),e.createElement(r,{asChild:!0},e.createElement(l,null,"Publish to 84 students"))))))},oa=()=>e.createElement("div",{role:"note",className:"flex gap-3 rounded-md border border-danger-border bg-danger-surface p-4 text-danger-content"},e.createElement(W,{size:"md",tone:"danger"},e.createElement(J,{weight:"fill"})),e.createElement("div",{className:"grid gap-0.5"},e.createElement(ee,{size:"sm",className:"font-semibold text-danger-content"},"Re-applying is only possible in the next admission cycle"),e.createElement(ee,{size:"sm",className:"text-danger-content"},"The next NSET window opens in October 2026."))),V={parameters:{controls:{disable:!0}},name:"Confirm · destructive",render:()=>e.createElement(K,{label:"confirm · destructive · click to open"},e.createElement(c,null,e.createElement(m,{asChild:!0},e.createElement(l,{variant:"danger"},"Withdraw application")),e.createElement(p,{variant:"destructive"},e.createElement(u,{icon:e.createElement(W,{size:"xl",tone:"danger"},e.createElement(J,{weight:"fill"}))},e.createElement(g,null,"Withdraw application SST-2029-0416?"),e.createElement(h,null,"Aarav Krishnan's application to the Batch of 2029 will be withdrawn, the interview slot on 18 Mar 2026 will be released to the waitlist, and the ₹1,500 application fee is non-refundable. This cannot be undone.")),e.createElement(b,null,e.createElement(oa,null)),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Keep application")),e.createElement(r,{asChild:!0},e.createElement(l,{variant:"danger"},"Withdraw application"))))))},O={parameters:{controls:{disable:!0}},name:"Confirm · destructive (open)",render:()=>e.createElement(c,{defaultOpen:!0},e.createElement(m,{asChild:!0},e.createElement(l,{variant:"danger"},"Withdraw application")),e.createElement(p,{variant:"destructive"},e.createElement(u,{icon:e.createElement(W,{size:"xl",tone:"danger"},e.createElement(J,{weight:"fill"}))},e.createElement(g,null,"Withdraw application SST-2029-0416?"),e.createElement(h,null,"Aarav Krishnan's application to the Batch of 2029 will be withdrawn, the interview slot on 18 Mar 2026 will be released to the waitlist, and the ₹1,500 application fee is non-refundable. This cannot be undone.")),e.createElement(b,null,e.createElement(oa,null)),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Keep application")),e.createElement(r,{asChild:!0},e.createElement(l,{variant:"danger"},"Withdraw application")))))},M={parameters:{controls:{disable:!0}},name:"Confirm · in flight",render:function(){const[n,o]=e.useState(!1),[t,i]=e.useState(!1);return e.createElement(K,{label:"confirm · loading · click to open, then confirm"},e.createElement(c,{open:n,onOpenChange:s=>{t||o(s)},title:"Release the hostel allotment?",description:"Room assignments for 312 first-year SST students go live immediately and cannot be re-run for 48 hours.",trigger:"Release allotment",confirmLabel:"Release allotment",confirmLoading:t,onConfirm:s=>{s.preventDefault(),i(!0),window.setTimeout(()=>{i(!1),o(!1)},1600)}}))}},Ma=[["sst-2029","Scaler School of Technology · Batch of 2029"],["ssb-2027","Scaler School of Business · PGP 2027"],["sst-mtech","SST · M.Tech in AI (working professionals)"]];function na(){return e.createElement("form",{id:"apply-now-lead",className:"grid gap-4",onSubmit:a=>{a.preventDefault()}},e.createElement(_,{label:"Full name",required:!0},e.createElement(ae,{autoComplete:"name",placeholder:"Aarav Krishnan",required:!0})),e.createElement(_,{label:"Email",required:!0,help:"We send your NSET slot and admit card here."},e.createElement(ae,{type:"email",autoComplete:"email",placeholder:"aarav.k@gmail.com",required:!0})),e.createElement(_,{label:"Mobile number",required:!0,help:"An admissions counsellor calls within one working day."},e.createElement(Ea,{defaultCountry:"IN"})),e.createElement(_,{label:"Programme",required:!0},e.createElement(Ta,{defaultValue:"sst-2029"},e.createElement(xa,null,e.createElement(_a,null,e.createElement(Na,null))),e.createElement(Ba,null,Ma.map(([a,n])=>e.createElement(Sa,{key:a,value:a},n))))))}function la({defaultOpen:a=!1}){return e.createElement(c,{defaultOpen:a},e.createElement(m,{asChild:!0},e.createElement(l,{shine:!0},"Apply now")),e.createElement(p,{showClose:!0,closeLabel:"Close application form"},e.createElement(u,null,e.createElement(g,null,"Apply to Scaler"),e.createElement(h,null,"Applications for the Batch of 2029 close on 30 Apr 2026. It takes two minutes; the NSET comes next.")),e.createElement(b,null,e.createElement(na,null)),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Not now")),e.createElement(l,{type:"submit",form:"apply-now-lead"},"Request a callback"))))}const I={parameters:{controls:{disable:!0}},name:"Apply now · lead form",render:()=>e.createElement(K,{label:"marketing · lead form dialog · click to open"},e.createElement(la,null))},q={parameters:{controls:{disable:!0}},name:"Apply now · lead form (open)",render:()=>e.createElement(la,{defaultOpen:!0})},F={parameters:{controls:{disable:!0}},name:"Anatomy · head + foot (open)",render:()=>e.createElement(c,{defaultOpen:!0},e.createElement(m,{asChild:!0},e.createElement(l,null,"Release allotment")),e.createElement(p,null,e.createElement(u,{icon:e.createElement(W,{size:"xl",tone:"warning"},e.createElement(sa,{weight:"fill"}))},e.createElement(g,null,"Release the hostel allotment?"),e.createElement(h,null,"Room assignments for 312 first-year SST students go live immediately and cannot be re-run for 48 hours.")),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Cancel")),e.createElement(r,{asChild:!0},e.createElement(l,null,"Release allotment")))))},G={layout:{control:"inline-radio",options:["strip","split"]},photo:{control:"boolean",description:"Story only: the stand-in photo, or the placeholder."},showClose:{control:"boolean",description:"The × (a raised chip where it sits on the picture)."},label:{control:"text",description:"The placeholder caption (with `photo` off)."}},R={name:"Media · split (open)",args:{layout:"split",photo:!0,showClose:!0,label:"Campus photo · 2 : 3"},argTypes:G,parameters:{controls:{include:Object.keys(G)}},render:a=>e.createElement(c,{key:a.layout,defaultOpen:!0},e.createElement(m,{asChild:!0},e.createElement(l,{shine:!0},"Apply now")),e.createElement(p,{layout:a.layout,showClose:a.showClose,closeLabel:"Close application form"},e.createElement(u,null,e.createElement(g,null,"Apply to Scaler"),e.createElement(h,null,"Applications for the Batch of 2029 close on 30 Apr 2026. It takes two minutes; the NSET comes next.")),e.createElement(E,{src:a.photo?ta:void 0,label:a.label}),e.createElement(b,null,e.createElement(na,null)),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Not now")),e.createElement(l,{type:"submit",form:"apply-now-lead"},"Request a callback"))))},H={name:"Media · strip (open)",args:{layout:"strip",photo:!0,showClose:!0,label:"Campus photo · 2 : 1"},argTypes:G,parameters:{controls:{include:Object.keys(G)}},render:a=>e.createElement(c,{key:a.layout,defaultOpen:!0},e.createElement(m,{asChild:!0},e.createElement(l,null,"Scholarship test")),e.createElement(p,{layout:a.layout,showClose:a.showClose,closeLabel:"Close scholarship details"},e.createElement(u,null,e.createElement(g,null,"NSET scholarship test, 12 Oct"),e.createElement(h,null,"Online, 90 minutes. Up to 100% of the tuition fee waived for the top scorers.")),e.createElement(E,{src:a.photo?ta:void 0,label:a.label}),e.createElement(f,null,e.createElement(r,{asChild:!0},e.createElement(l,{variant:"tertiary"},"Not now")),e.createElement(r,{asChild:!0},e.createElement(l,null,"Book a slot")))))},Nt=["Playground","PublishGrades","Withdraw","WithdrawOpen","Loading","ApplyNowLeadForm","ApplyNowLeadFormOpen","Anatomy","MediaSplit","MediaStrip"];var te,oe,ne,le,ie;P.parameters={...P.parameters,docs:{...(te=P.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: args => <Dialog key={\`\${args.variant}-\${String(args.defaultOpen)}\`} {...args} mediaSrc={args.mediaSrc || undefined}>
      <Field label="Include the cohort percentile in the email" orientation="horizontal">
        <Checkbox defaultChecked />
      </Field>
    </Dialog>
}`,...(ne=(oe=P.parameters)==null?void 0:oe.docs)==null?void 0:ne.source},description:{story:"The flat form, driven by the controls. The body is `children`.",...(ie=(le=P.parameters)==null?void 0:le.docs)==null?void 0:ie.description}}};var re,se,de,ce,me;k.parameters={...k.parameters,docs:{...(re=k.parameters)==null?void 0:re.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Confirm · default',
  render: () => <Spec label="confirm · default · click to open">
      <Dialog>
        <DialogTrigger asChild>
          <Button>Publish Week 6 grades</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader icon={<Icon size="xl" tone="success">
                <CheckCircle weight="fill" />
              </Icon>}>
            <DialogTitle>Publish Week 6 grades?</DialogTitle>
            <DialogDescription>
              84 students in Cohort 7 will be emailed their Data Structures &amp; Algorithms score and rank. You can
              still re-grade an individual submission afterwards.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Field label="Include the cohort percentile in the email" orientation="horizontal">
              <Checkbox defaultChecked />
            </Field>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="tertiary">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Publish to 84 students</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Spec>
}`,...(de=(se=k.parameters)==null?void 0:se.docs)==null?void 0:de.source},description:{story:`The HTML's "confirm · default": publish grades, with a success head icon and a body.`,...(me=(ce=k.parameters)==null?void 0:ce.docs)==null?void 0:me.description}}};var pe,ue,ge,he,fe;V.parameters={...V.parameters,docs:{...(pe=V.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Confirm · destructive',
  render: () => <Spec label="confirm · destructive · click to open">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="danger">Withdraw application</Button>
        </DialogTrigger>
        <DialogContent variant="destructive">
          <DialogHeader icon={<Icon size="xl" tone="danger">
                <Warning weight="fill" />
              </Icon>}>
            <DialogTitle>Withdraw application SST-2029-0416?</DialogTitle>
            <DialogDescription>
              Aarav Krishnan&apos;s application to the Batch of 2029 will be withdrawn, the interview slot on 18 Mar
              2026 will be released to the waitlist, and the ₹1,500 application fee is non-refundable. This cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <WithdrawBody />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="tertiary">Keep application</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="danger">Withdraw application</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Spec>
}`,...(ge=(ue=V.parameters)==null?void 0:ue.docs)==null?void 0:ge.source},description:{story:'The HTML\'s "confirm · destructive": an `alertdialog`. The scrim does not\ndismiss it; focus opens on "Keep application".',...(fe=(he=V.parameters)==null?void 0:he.docs)==null?void 0:fe.description}}};var ye,De,be,ve,we;O.parameters={...O.parameters,docs:{...(ye=O.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Confirm · destructive (open)',
  render: () => <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button variant="danger">Withdraw application</Button>
      </DialogTrigger>
      <DialogContent variant="destructive">
        <DialogHeader icon={<Icon size="xl" tone="danger">
              <Warning weight="fill" />
            </Icon>}>
          <DialogTitle>Withdraw application SST-2029-0416?</DialogTitle>
          <DialogDescription>
            Aarav Krishnan&apos;s application to the Batch of 2029 will be withdrawn, the interview slot on 18 Mar
            2026 will be released to the waitlist, and the ₹1,500 application fee is non-refundable. This cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <WithdrawBody />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="tertiary">Keep application</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="danger">Withdraw application</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(be=(De=O.parameters)==null?void 0:De.docs)==null?void 0:be.source},description:{story:"Opened on load, for review and screenshots: the destructive confirm.",...(we=(ve=O.parameters)==null?void 0:ve.docs)==null?void 0:we.description}}};var Ce,xe,Ee,Te,_e;M.parameters={...M.parameters,docs:{...(Ce=M.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Confirm · in flight',
  render: function LoadingStory() {
    const [open, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    return <Spec label="confirm · loading · click to open, then confirm">
        <Dialog open={open} onOpenChange={next => {
        if (!busy) setOpen(next);
      }} title="Release the hostel allotment?" description="Room assignments for 312 first-year SST students go live immediately and cannot be re-run for 48 hours." trigger="Release allotment" confirmLabel="Release allotment" confirmLoading={busy} onConfirm={event => {
        event.preventDefault();
        setBusy(true);
        window.setTimeout(() => {
          setBusy(false);
          setOpen(false);
        }, 1600);
      }} />
      </Spec>;
  }
}`,...(Ee=(xe=M.parameters)==null?void 0:xe.docs)==null?void 0:Ee.source},description:{story:"The HTML's loading note: the confirming button takes `loading` while the\nrequest is in flight, and the dialog stays open until the server answers.",...(_e=(Te=M.parameters)==null?void 0:Te.docs)==null?void 0:_e.description}}};var Ne,Be,Se,Le,Ae;I.parameters={...I.parameters,docs:{...(Ne=I.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Apply now · lead form',
  render: () => <Spec label="marketing · lead form dialog · click to open">
      <ApplyNowDialog />
    </Spec>
}`,...(Se=(Be=I.parameters)==null?void 0:Be.docs)==null?void 0:Se.source},description:{story:`Composition proof: an "Apply now" lead form built from Field, Input,
PhoneInput, Select and Button inside the Dialog parts. The Select and the
country picker portal above the dialog (z-popover over z-dialog).`,...(Ae=(Le=I.parameters)==null?void 0:Le.docs)==null?void 0:Ae.description}}};var Pe,ke,Ve,Oe,Me;q.parameters={...q.parameters,docs:{...(Pe=q.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Apply now · lead form (open)',
  render: () => <ApplyNowDialog defaultOpen />
}`,...(Ve=(ke=q.parameters)==null?void 0:ke.docs)==null?void 0:Ve.source},description:{story:"The lead form, opened on load.",...(Me=(Oe=q.parameters)==null?void 0:Oe.docs)==null?void 0:Me.description}}};var Ie,qe,Fe,Re,He;F.parameters={...F.parameters,docs:{...(Ie=F.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Anatomy · head + foot (open)',
  render: () => <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button>Release allotment</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader icon={<Icon size="xl" tone="warning">
              <WarningCircle weight="fill" />
            </Icon>}>
          <DialogTitle>Release the hostel allotment?</DialogTitle>
          <DialogDescription>
            Room assignments for 312 first-year SST students go live immediately and cannot be re-run for 48 hours.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="tertiary">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Release allotment</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(Fe=(qe=F.parameters)==null?void 0:qe.docs)==null?void 0:Fe.source},description:{story:"The head-and-foot anatomy with a warning icon and no body (the HTML's static specimen), opened.",...(He=(Re=F.parameters)==null?void 0:Re.docs)==null?void 0:He.description}}};var We,ze,Ue,Ge,Ke;R.parameters={...R.parameters,docs:{...(We=R.parameters)==null?void 0:We.docs,source:{originalSource:`{
  name: 'Media · split (open)',
  args: {
    layout: 'split',
    photo: true,
    showClose: true,
    label: 'Campus photo · 2 : 3'
  },
  argTypes: MEDIA_ARG_TYPES,
  // Storybook merges meta's argTypes (title, description, cancelLabel,
  // confirmLabel, mediaSrc, mediaAlt, modal, triggerVariant, …) additively
  // onto this story's own MEDIA_ARG_TYPES, but this render only ever reads
  // \`layout\` / \`photo\` / \`showClose\` / \`label\` — every inherited control was
  // showing in Controls with zero effect. Scope Controls to what this story
  // actually wires up.
  parameters: {
    controls: {
      include: Object.keys(MEDIA_ARG_TYPES)
    }
  },
  render: args => <Dialog key={args.layout} defaultOpen>
      <DialogTrigger asChild>
        <Button shine>Apply now</Button>
      </DialogTrigger>
      <DialogContent layout={args.layout} showClose={args.showClose} closeLabel="Close application form">
        <DialogHeader>
          <DialogTitle>Apply to Scaler</DialogTitle>
          <DialogDescription>
            Applications for the Batch of 2029 close on 30 Apr 2026. It takes two minutes; the NSET comes next.
          </DialogDescription>
        </DialogHeader>
        <DialogMedia src={args.photo ? CAMPUS_PHOTO : undefined} label={args.label} />
        <DialogBody>
          <LeadForm />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="tertiary">Not now</Button>
          </DialogClose>
          <Button type="submit" form="apply-now-lead">
            Request a callback
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(Ue=(ze=R.parameters)==null?void 0:ze.docs)==null?void 0:Ue.source},description:{story:'`layout="split"`: the picture left, the "Apply now" lead form right, from\n`sm` up; on a phone the picture stacks on top. Flush to the panel\'s edges.',...(Ke=(Ge=R.parameters)==null?void 0:Ge.docs)==null?void 0:Ke.description}}};var Ye,$e,je,Ze,Xe;H.parameters={...H.parameters,docs:{...(Ye=H.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  name: 'Media · strip (open)',
  args: {
    layout: 'strip',
    photo: true,
    showClose: true,
    label: 'Campus photo · 2 : 1'
  },
  argTypes: MEDIA_ARG_TYPES,
  // See MediaSplit above: scope Controls to the args this render actually
  // reads, rather than the full meta-level argTypes it inherits but ignores.
  parameters: {
    controls: {
      include: Object.keys(MEDIA_ARG_TYPES)
    }
  },
  render: args => <Dialog key={args.layout} defaultOpen>
      <DialogTrigger asChild>
        <Button>Scholarship test</Button>
      </DialogTrigger>
      <DialogContent layout={args.layout} showClose={args.showClose} closeLabel="Close scholarship details">
        <DialogHeader>
          <DialogTitle>NSET scholarship test, 12 Oct</DialogTitle>
          <DialogDescription>Online, 90 minutes. Up to 100% of the tuition fee waived for the top scorers.</DialogDescription>
        </DialogHeader>
        <DialogMedia src={args.photo ? CAMPUS_PHOTO : undefined} label={args.label} />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="tertiary">Not now</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Book a slot</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(je=($e=H.parameters)==null?void 0:$e.docs)==null?void 0:je.source},description:{story:'`layout="strip"`: a 2:1 picture across the top, over the header.',...(Xe=(Ze=H.parameters)==null?void 0:Ze.docs)==null?void 0:Xe.description}}};export{F as Anatomy,I as ApplyNowLeadForm,q as ApplyNowLeadFormOpen,M as Loading,R as MediaSplit,H as MediaStrip,P as Playground,k as PublishGrades,V as Withdraw,O as WithdrawOpen,Nt as __namedExportsOrder,_t as default};
