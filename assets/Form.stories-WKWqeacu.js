import{r as e}from"./iframe-DXbzFobU.js";import{c as de,a as ue}from"./cn-HysEarNk.js";import{u as pe}from"./use-composed-refs-Bfr16Ixt.js";import{f as fe,a as he,b as ye,F as le}from"./FormErrorSummary-D3nKKYDv.js";import{F as me}from"./FormActions-RXb42AeK.js";import{F as d,b as T}from"./Field-Blouj7yi.js";import{I as N}from"./Input-C4LcK073.js";import{B as _}from"./Button-lBOCrm8L.js";import{I as R,a as be,b as q,c as L,d as ge}from"./InputGroup-CcRjtz0S.js";import{a as ve,R as D}from"./RadioGroup-66R_eAdl.js";import{N as Ee}from"./NumberInput-BnP5nhOv.js";import"./preload-helper-Dp1pzeXC.js";import"./compose-refs-B25YpYSj.js";import"./status-glyphs-Bi4kjvXA.js";import"./Alert-CZn6s9bo.js";import"./IconButton-BV-lyKSZ.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-DNOizJem.js";import"./use-id-BpLVeQzg.js";import"./Spinner-CMYmeqP6.js";import"./index-Df4SqoBz.js";import"./index-BtJw9XcP.js";import"./index-CI2-t_Le.js";import"./index-BGvnaNgq.js";import"./index-M2RG5F6j.js";import"./index-qTS608xz.js";import"./index-BrxRfeP6.js";import"./index-gHuZECcj.js";import"./index-DpMICyTS.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";function Fe(a){const t=[],i=a.elements;for(let l=0;l<i.length;l+=1){const n=i[l];n.willValidate&&n.validity&&!n.validity.valid&&t.push(n)}return t}const C=ue("grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 font-sans"),f=e.forwardRef(function({className:t,noValidate:i=!0,constraintValidation:l=!0,onInvalidSubmit:n,focusOnError:u=!0,onSubmit:r,...w},h){const y=e.useRef(null),V=pe(h,y),[b,m]=e.useState(0),o=e.useRef(null);e.useEffect(()=>{if(b===0||!u)return;const s=y.current;if(!s)return;const c=fe(s)??he(s)??ye(o.current);o.current=null,c&&c.ownerDocument.activeElement!==c&&c.focus()},[b,u]);const p=s=>{const c=s.currentTarget;if(l&&i){const g=Fe(c);if(g.length>0){s.preventDefault(),n?(o.current=g[0]??null,n(g.map(A=>({fieldId:A.id||void 0,message:A.validationMessage})),s),m(A=>A+1)):c.reportValidity();return}}r==null||r(s),m(g=>g+1)};return e.createElement("form",{ref:V,"data-slot":"form",noValidate:i,className:de(C(),t),onSubmit:p,...w})});f.displayName="Form";try{C.displayName="formVariants",C.__docgenInfo={description:"",displayName:"formVariants",filePath:"/vercel/path0/src/components/Form/Form.tsx",methods:[],props:{class:{defaultValue:null,declarations:[{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"}],description:"",name:"class",required:!1,tags:{},type:{name:"ClassValue"}},className:{defaultValue:null,declarations:[{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"ClassValue"}}},tags:{}}}catch{}try{f.displayName="Form",f.__docgenInfo={description:"",displayName:"Form",filePath:"/vercel/path0/src/components/Form/Form.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"path0/node_modules/@types/react/index.d.ts",name:"FormHTMLAttributes"}],description:"",name:"name",parent:{fileName:"path0/node_modules/@types/react/index.d.ts",name:"FormHTMLAttributes"},required:!1,tags:{},type:{name:"string"}},constraintValidation:{defaultValue:{value:"true"},declarations:[{fileName:"path0/src/components/Form/Form.tsx",name:"TypeLiteral"}],description:`Check the controls' native constraints before \`onSubmit\`, and cancel the
submit when any fail. Turn off when your own validation (a schema) is
the only source of truth and the constraint attributes are there for
semantics and keyboards.`,name:"constraintValidation",required:!1,tags:{default:"true"},type:{name:"boolean"}},onInvalidSubmit:{defaultValue:null,declarations:[{fileName:"path0/src/components/Form/Form.tsx",name:"TypeLiteral"}],description:"Called instead of `onSubmit` when native constraints fail, with one\n`FormError` per failing control (`fieldId` is its `id`, `message` the\nbrowser's `validationMessage` — replace it with your own words). Set\nyour error state here; focus moves after React commits it.",name:"onInvalidSubmit",required:!1,tags:{},type:{name:"((errors: FormError[], event: SubmitEvent<HTMLFormElement>) => void)"}},focusOnError:{defaultValue:{value:"true"},declarations:[{fileName:"path0/src/components/Form/Form.tsx",name:"TypeLiteral"}],description:"After a submit, move focus to the FormErrorSummary, or to the first\n`aria-invalid` control when there is no summary.",name:"focusOnError",required:!1,tags:{default:"true"},type:{name:"boolean"}}},tags:{}}}catch{}const at={title:"Molecules/Form",component:f,tags:["autodocs"],parameters:{docs:{description:{component:["A `<form>` that makes a failed submit land somewhere: the `FormErrorSummary` when one is rendered,","otherwise the first `aria-invalid` field. It owns no values, rules or messages, so plain state,","react-hook-form and server actions all work.","",'**On submit:** native constraints on the controls (`required`, `type="email"`, `min`/`max`, `pattern`) are',"checked first (`constraintValidation`); a failure cancels the submit and calls `onInvalidSubmit(errors)`,","or shows the browser message when there is no handler. Otherwise `onSubmit` runs, and after React commits","what it set, focus moves to the summary or the first invalid field.","","**`noValidate` is on by default** — the browser bubbles are replaced by FieldError and the summary;","the constraints are still checked. `noValidate={false}` hands validation back to the browser.","","**Async** (react-hook-form, server actions): the summary focuses itself when it appears, so render one."].join(`
`)}}},argTypes:{noValidate:{control:"boolean",table:{defaultValue:{summary:"true"}}},constraintValidation:{control:"boolean",table:{defaultValue:{summary:"true"}}},focusOnError:{control:"boolean",table:{defaultValue:{summary:"true"}}}}};function ce(a){const t={};return a.name.trim()||(t.name="Enter your full name, as on your Class XII marksheet"),a.email.trim()?/[@\s]/.test(a.email)&&(t.email="Enter only the part before @scaler.com"):t.email="Enter the first part of your Scaler email",a.track||(t.track="Choose the track you are applying to"),a.fee!=null&&a.fee>195e3&&(t.fee="Waivers go up to ₹1,95,000. Enter a smaller amount"),t}const Se=["name","email","track","fee"],k={name:"app-name",email:"app-email",track:"app-track",fee:"app-fee"};function Ie(a){return Se.filter(t=>a[t]).map(t=>({fieldId:k[t],message:a[t]}))}function x({initial:a={name:"",email:"",track:"",fee:null},initialErrors:t={},sticky:i=!1,latency:l=0}){const[n,u]=e.useState(a),[r,w]=e.useState(t),[h,y]=e.useState(!1),[V,b]=e.useState(!1),m=(o,p)=>u(s=>({...s,[o]:p}));return e.createElement(f,{"aria-label":"SST application",style:{maxWidth:i?void 0:560},onSubmit:o=>{o.preventDefault(),y(!1);const p=()=>{const s=ce(n);w(s),b(!1),Object.keys(s).length===0&&y(!0)};l?(b(!0),window.setTimeout(p,l)):p()}},e.createElement(le,{errors:Ie(r),description:"Fix these to submit your application."}),h?e.createElement("p",{role:"status",className:"m-0 type-body text-success-content"},"Application submitted. We will email you within 2 working days."):null,e.createElement(T,{legend:"About you"},e.createElement(d,{label:"Full name",controlId:k.name,error:r.name,required:!0},e.createElement(N,{autoComplete:"name",value:n.name,onChange:o=>m("name",o.target.value)})),e.createElement(d,{label:"Scaler email",controlId:k.email,help:"We create the mailbox when you accept the offer.",error:r.email,required:!0},e.createElement(R,null,e.createElement(be,{autoComplete:"off",spellCheck:!1,value:n.email,onChange:o=>m("email",o.target.value)}),e.createElement(q,{align:"inline-end"},e.createElement(L,null,"@scaler.com"))))),e.createElement(T,{legend:"Track",hideLegend:!0,variant:"choices",error:r.track},e.createElement("p",{className:"m-0 type-label text-content"},"Which track are you applying to?"),e.createElement(ve,{id:k.track,"aria-label":"Track","aria-invalid":r.track?!0:void 0,value:n.track,onValueChange:o=>m("track",o)},e.createElement(d,{label:"Software engineering",orientation:"horizontal"},e.createElement(D,{value:"swe"})),e.createElement(d,{label:"Data science and AI",orientation:"horizontal"},e.createElement(D,{value:"ds"})))),e.createElement(d,{label:"Scholarship waiver requested",controlId:k.fee,optional:!0,help:"Up to ₹1,95,000 of the ₹19,50,000 programme fee.",error:r.fee},e.createElement(R,null,e.createElement(q,null,e.createElement(L,null,"₹")),e.createElement(ge,null,e.createElement(Ee,{stepper:!1,min:0,step:500,clampOnBlur:!1,value:n.fee,onValueChange:o=>m("fee",o)})))),e.createElement(me,{sticky:i},e.createElement(_,{variant:"secondary"},"Save draft"),e.createElement(_,{type:"submit",loading:V},"Submit application")))}const v={name:"Application form",parameters:{controls:{disable:!0}},render:()=>e.createElement(x,null)},E={parameters:{controls:{disable:!0}},render:()=>e.createElement(x,{initial:{name:"Aarav Krishnan",email:"aarav@gmail.com",track:"",fee:25e4},initialErrors:ce({name:"Aarav Krishnan",email:"aarav@gmail.com",track:"",fee:25e4})})},F={parameters:{controls:{disable:!0}},render:()=>e.createElement(x,{latency:1200})},S={args:{noValidate:!0,constraintValidation:!0,focusOnError:!0},render:function(t){const[i,l]=e.useState([]),n=r=>{if(i.find(h=>h.fieldId===r))return r==="nc-mail"?"Enter an email address like name@example.com":"Enter your 6-digit pincode"},u=i.map(r=>({fieldId:r.fieldId,message:n(r.fieldId??"")??r.message}));return e.createElement(f,{...t,"aria-label":"Hostel address",style:{maxWidth:480},onInvalidSubmit:l,onSubmit:r=>{r.preventDefault(),l([])}},e.createElement(le,{errors:u}),e.createElement(d,{label:"Parent's email",controlId:"nc-mail",error:n("nc-mail")},e.createElement(N,{type:"email",required:!0,autoComplete:"email"})),e.createElement(d,{label:"Pincode",controlId:"nc-pin",error:n("nc-pin")},e.createElement(N,{inputMode:"numeric",pattern:"[0-9]{6}",required:!0,autoComplete:"postal-code"})),e.createElement(me,null,e.createElement(_,{type:"submit"},"Save address")))}},I={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{height:420,overflow:"auto",border:"1px solid var(--border-decorative)",padding:16,"--scroll-pad-x":"16px","--scroll-pad-bottom":"16px"}},e.createElement(x,{sticky:!0}))},nt=["ApplicationFormStory","FailedSubmit","AsyncValidation","NativeConstraints","StickyActions"];var O,M,G,P,W;v.parameters={...v.parameters,docs:{...(O=v.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Application form',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ApplicationForm />
}`,...(G=(M=v.parameters)==null?void 0:M.docs)==null?void 0:G.source},description:{story:"Submit it empty: focus goes to the summary; each link focuses its field.",...(W=(P=v.parameters)==null?void 0:P.docs)==null?void 0:W.description}}};var B,H,K,j,z;E.parameters={...E.parameters,docs:{...(B=E.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ApplicationForm initial={{
    name: 'Aarav Krishnan',
    email: 'aarav@gmail.com',
    track: '',
    fee: 250000
  }} initialErrors={validate({
    name: 'Aarav Krishnan',
    email: 'aarav@gmail.com',
    track: '',
    fee: 250000
  })} />
}`,...(K=(H=E.parameters)==null?void 0:H.docs)==null?void 0:K.source},description:{story:"After a failed submit: three problems, listed and linked, each repeated beside its field.",...(z=(j=E.parameters)==null?void 0:j.docs)==null?void 0:z.description}}};var U,X,J,Q,Y;F.parameters={...F.parameters,docs:{...(U=F.parameters)==null?void 0:U.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ApplicationForm latency={1200} />
}`,...(J=(X=F.parameters)==null?void 0:X.docs)==null?void 0:J.source},description:{story:`A server round trip (1.2s): the errors arrive after the submit handler has
returned, and the summary focuses itself when it appears.`,...(Y=(Q=F.parameters)==null?void 0:Q.docs)==null?void 0:Y.description}}};var Z,$,ee,te,re;S.parameters={...S.parameters,docs:{...(Z=S.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    noValidate: true,
    constraintValidation: true,
    focusOnError: true
  },
  render: function Render(args) {
    const [errors, setErrors] = React.useState<FormError[]>([]);
    const messageFor = (id: string) => {
      const e = errors.find(x => x.fieldId === id);
      if (!e) return undefined;
      return id === 'nc-mail' ? 'Enter an email address like name@example.com' : 'Enter your 6-digit pincode';
    };
    const summary = errors.map(e => ({
      fieldId: e.fieldId,
      message: messageFor(e.fieldId ?? '') ?? e.message
    }));
    return <Form {...args} aria-label="Hostel address" style={{
      maxWidth: 480
    }} onInvalidSubmit={setErrors} onSubmit={event => {
      event.preventDefault();
      setErrors([]);
    }}>
        <FormErrorSummary errors={summary} />
        <Field label="Parent's email" controlId="nc-mail" error={messageFor('nc-mail')}>
          <Input type="email" required autoComplete="email" />
        </Field>
        <Field label="Pincode" controlId="nc-pin" error={messageFor('nc-pin')}>
          <Input inputMode="numeric" pattern="[0-9]{6}" required autoComplete="postal-code" />
        </Field>
        <FormActions>
          <Button type="submit">Save address</Button>
        </FormActions>
      </Form>;
  }
}`,...(ee=($=S.parameters)==null?void 0:$.docs)==null?void 0:ee.source},description:{story:'Native constraints only: `required` and `type="email"` on the controls, messages from `onInvalidSubmit`.',...(re=(te=S.parameters)==null?void 0:te.docs)==null?void 0:re.description}}};var ae,ne,oe,se,ie;I.parameters={...I.parameters,docs:{...(ae=I.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () =>
  // A padded scroll container that declares its padding (the scroll-pad
  // contract, as SideDrawer / Dialog / BottomSheet bodies do), so the bar
  // sticks flush to its visible bottom and sides.
  <div style={{
    height: 420,
    overflow: 'auto',
    border: '1px solid var(--border-decorative)',
    padding: 16,
    ['--scroll-pad-x' as string]: '16px',
    ['--scroll-pad-bottom' as string]: '16px'
  }}>
      <ApplicationForm sticky />
    </div>
}`,...(oe=(ne=I.parameters)==null?void 0:ne.docs)==null?void 0:oe.source},description:{story:"A long form in a scroll container: the actions stay pinned to its bottom until the form ends.",...(ie=(se=I.parameters)==null?void 0:se.docs)==null?void 0:ie.description}}};export{v as ApplicationFormStory,F as AsyncValidation,E as FailedSubmit,S as NativeConstraints,I as StickyActions,nt as __namedExportsOrder,at as default};
