import{r as e}from"./iframe-DXbzFobU.js";import{I as a}from"./Input-C4LcK073.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";const N=["sm","md","lg"],J={title:"Atoms/Input",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A single-line text field. It is a bare `<input>` — no wrapper element, no label","prop, no help-text prop.","","That is deliberate and it is the shadcn/ui shape. A label is a separate element with","its own `htmlFor`; help and error text are separate elements referenced by","`aria-describedby`. Those belong to **Field**, which composes them. An Input that","grows a `label` prop is an Input that can never be put inside anything else.","","Validity is `aria-invalid`, not an `invalid` boolean — the attribute is what assistive","technology reads *and* what the red border keys off, so there is one source of truth","instead of two that can disagree.","","`type` is the native attribute, untouched. Everything else on the props table comes",'free from `React.ComponentProps<"input">`, minus the legacy `size` attribute, which',"the size scale takes over.","","Use the **brand** and **theme** toolbar controls above to check any story across all","four combinations — SST/SSB x light/dark."].join(`
`)}}},args:{placeholder:"you@scaler.com",size:"md"},argTypes:{size:{control:"inline-radio",options:N,table:{defaultValue:{summary:"md"}},description:"Control height: 32 / 40 / 48px, from `--size-control-*`. Horizontal padding is constant across the scale."},type:{control:"select",options:["text","email","password","search","tel","url","number","date","file"],table:{defaultValue:{summary:"text"}}},disabled:{control:"boolean"},readOnly:{control:"boolean"},"aria-invalid":{control:"boolean",name:"aria-invalid"},placeholder:{control:"text"},defaultValue:{control:"text"}}},c=({children:r})=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:24,maxWidth:360}},r),X=({children:r})=>e.createElement("p",{className:"m-0 font-sans type-eyebrow text-content-secondary"},r),t=({label:r,children:R})=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:8}},e.createElement(X,null,r),R),n={},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(c,null,N.map(r=>e.createElement(t,{key:r,label:r},e.createElement(a,{size:r,placeholder:"you@scaler.com"}))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(c,null,e.createElement(t,{label:"default"},e.createElement(a,{placeholder:"you@scaler.com"})),e.createElement(t,{label:"filled"},e.createElement(a,{defaultValue:"priya.raman@scaler.com"})),e.createElement(t,{label:"invalid — aria-invalid, not a prop"},e.createElement(a,{defaultValue:"priya.raman@scaler","aria-invalid":!0})),e.createElement(t,{label:"read-only"},e.createElement(a,{defaultValue:"SSX-2026-0418",readOnly:!0})),e.createElement(t,{label:"disabled"},e.createElement(a,{defaultValue:"priya.raman@scaler.com",disabled:!0})),e.createElement(t,{label:"disabled, empty"},e.createElement(a,{placeholder:"you@scaler.com",disabled:!0})))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(c,null,e.createElement(t,{label:"email"},e.createElement(a,{type:"email",placeholder:"you@scaler.com",autoComplete:"email"})),e.createElement(t,{label:"password"},e.createElement(a,{type:"password",defaultValue:"correcthorsebattery",autoComplete:"current-password"})),e.createElement(t,{label:"search"},e.createElement(a,{type:"search",defaultValue:"data structures",placeholder:"Search cohorts"})),e.createElement(t,{label:"tel"},e.createElement(a,{type:"tel",placeholder:"+91 98765 43210",autoComplete:"tel"})),e.createElement(t,{label:"number"},e.createElement(a,{type:"number",defaultValue:12,min:0,max:24})),e.createElement(t,{label:"date"},e.createElement(a,{type:"date",defaultValue:"2026-04-18"})),e.createElement(t,{label:"file"},e.createElement(a,{type:"file"})))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gap:"var(--space-2)",maxWidth:360}},e.createElement("label",{htmlFor:"story-work-email",style:{font:"var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)",color:"var(--content-primary)"}},"Work email"," ",e.createElement("span",{"aria-hidden":"true",style:{color:"var(--status-danger-content)"}},"*")),e.createElement(a,{id:"story-work-email",type:"email",required:!0,"aria-describedby":"story-work-email-help",placeholder:"you@scaler.com"}),e.createElement("p",{id:"story-work-email-help",style:{margin:0,fontSize:"var(--font-size-sm)",color:"var(--content-secondary)"}},"We use this for your admission updates. It is never shared."))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gap:"var(--space-2)",maxWidth:360}},e.createElement("label",{htmlFor:"story-invalid-email",style:{font:"var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)",color:"var(--content-primary)"}},"Work email"),e.createElement(a,{id:"story-invalid-email",type:"email",defaultValue:"priya.raman@scaler","aria-invalid":!0,"aria-describedby":"story-invalid-email-error"}),e.createElement("p",{id:"story-invalid-email-error",style:{margin:0,fontSize:"var(--font-size-sm)",color:"var(--status-danger-content)"}},"Add a domain — this address is missing everything after the @."))},K=["Playground","Sizes","States","Types","ComposedWithLabelAndHelp","ComposedInvalid"];var m,p,u,y,h;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(u=(p=n.parameters)==null?void 0:p.docs)==null?void 0:u.source},description:{story:"Every prop, live. Start here.",...(h=(y=n.parameters)==null?void 0:y.docs)==null?void 0:h.description}}};var b,f,v,g,E;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      {SIZES.map(size => <Case key={size} label={size}>
          <Input size={size} placeholder="you@scaler.com" />
        </Case>)}
    </Stack>
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:"32 / 40 / 48px. The same three control heights Button uses, so a field and a button sit level on one row.",...(E=(g=l.parameters)==null?void 0:g.docs)==null?void 0:E.description}}};var w,C,S,k,I;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Case label="default">
        <Input placeholder="you@scaler.com" />
      </Case>
      <Case label="filled">
        <Input defaultValue="priya.raman@scaler.com" />
      </Case>
      <Case label="invalid — aria-invalid, not a prop">
        <Input defaultValue="priya.raman@scaler" aria-invalid />
      </Case>
      <Case label="read-only">
        <Input defaultValue="SSX-2026-0418" readOnly />
      </Case>
      <Case label="disabled">
        <Input defaultValue="priya.raman@scaler.com" disabled />
      </Case>
      <Case label="disabled, empty">
        <Input placeholder="you@scaler.com" disabled />
      </Case>
    </Stack>
}`,...(S=(C=s.parameters)==null?void 0:C.docs)==null?void 0:S.source},description:{story:`The full state set, in one column so the border weights can be compared
directly. **Disabled** is a fill, not an opacity — fading a control also fades
the surface behind it, and on a raised card the result is unreadable.
**Read-only** is not disabled: it stays legible, selectable and copyable, and
says "this is a value, not a field" with a dashed edge instead of by dimming
text someone may still need to read.`,...(I=(k=s.parameters)==null?void 0:k.docs)==null?void 0:I.description}}};var x,z,V,W,T;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Case label="email">
        <Input type="email" placeholder="you@scaler.com" autoComplete="email" />
      </Case>
      <Case label="password">
        <Input type="password" defaultValue="correcthorsebattery" autoComplete="current-password" />
      </Case>
      <Case label="search">
        <Input type="search" defaultValue="data structures" placeholder="Search cohorts" />
      </Case>
      <Case label="tel">
        <Input type="tel" placeholder="+91 98765 43210" autoComplete="tel" />
      </Case>
      <Case label="number">
        <Input type="number" defaultValue={12} min={0} max={24} />
      </Case>
      <Case label="date">
        <Input type="date" defaultValue="2026-04-18" />
      </Case>
      <Case label="file">
        <Input type="file" />
      </Case>
    </Stack>
}`,...(V=(z=o.parameters)==null?void 0:z.docs)==null?void 0:V.source},description:{story:`\`type\` is the native attribute and is passed straight through — the keyboard a
phone shows, the validation a browser runs and the autofill a password manager
offers all depend on it being honest.

\`type="search"\` suppresses the browser's own clear button. Chrome draws one
from an embedded image that picks up the platform accent, at a size CSS cannot
set, right where a Search field puts its own — two clear buttons, one of them
unstyleable.`,...(T=(W=o.parameters)==null?void 0:W.docs)==null?void 0:T.description}}};var A,F,O,D,H;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 'var(--space-2)',
    maxWidth: 360
  }}>
      <label htmlFor="story-work-email" style={{
      font: 'var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)',
      color: 'var(--content-primary)'
    }}>
        Work email{' '}
        <span aria-hidden="true" style={{
        color: 'var(--status-danger-content)'
      }}>
          *
        </span>
      </label>
      <Input id="story-work-email" type="email" required aria-describedby="story-work-email-help" placeholder="you@scaler.com" />
      <p id="story-work-email-help" style={{
      margin: 0,
      fontSize: 'var(--font-size-sm)',
      color: 'var(--content-secondary)'
    }}>
        We use this for your admission updates. It is never shared.
      </p>
    </div>
}`,...(O=(F=i.parameters)==null?void 0:F.docs)==null?void 0:O.source},description:{story:"What a real field looks like assembled by hand, before `Field` exists to do it\nfor you. Note what the Input itself does **not** know about: the label's\n`htmlFor`, the `aria-describedby` wiring, the gap. That is the whole argument\nfor keeping them out of it.",...(H=(D=i.parameters)==null?void 0:D.docs)==null?void 0:H.description}}};var L,P,j,q,B;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 'var(--space-2)',
    maxWidth: 360
  }}>
      <label htmlFor="story-invalid-email" style={{
      font: 'var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)',
      color: 'var(--content-primary)'
    }}>
        Work email
      </label>
      <Input id="story-invalid-email" type="email" defaultValue="priya.raman@scaler" aria-invalid aria-describedby="story-invalid-email-error" />
      <p id="story-invalid-email-error" style={{
      margin: 0,
      fontSize: 'var(--font-size-sm)',
      color: 'var(--status-danger-content)'
    }}>
        Add a domain — this address is missing everything after the @.
      </p>
    </div>
}`,...(j=(P=d.parameters)==null?void 0:P.docs)==null?void 0:j.source},description:{story:'The same field, failing. The message is referenced by `aria-describedby`, so a screen reader reads the reason and not just "invalid".',...(B=(q=d.parameters)==null?void 0:q.docs)==null?void 0:B.description}}};export{d as ComposedInvalid,i as ComposedWithLabelAndHelp,n as Playground,l as Sizes,s as States,o as Types,K as __namedExportsOrder,J as default};
