import{r as e}from"./iframe-DXbzFobU.js";import{D as i,a,p as q}from"./DateInput-xd3wGg-l.js";import{F as p}from"./Field-Blouj7yi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./IconButton-BV-lyKSZ.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";import"./Input-C4LcK073.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./use-id-BpLVeQzg.js";const{useArgs:z}=__STORYBOOK_MODULE_PREVIEW_API__,ie={title:"Molecules/DateInput",component:a,subcomponents:{DateInputButton:i},tags:["autodocs"],parameters:{docs:{description:{component:["A typed date, DD/MM/YYYY (day first). The slashes are typed for you, paste survives any","punctuation (and ISO), Backspace steps over a separator, the caret stays by digit.","","**Value** is an ISO `YYYY-MM-DD` string, `''` while empty, half-typed or not a real date.","`onTextChange(text, state)` reports `empty | partial | invalid | valid` on every edit, for the","Field error. No calendar here: the DatePicker organism puts a Popover on `DateInputButton`."].join(`
`)}}},args:{"aria-label":"Interview date",value:"2026-03-27",size:"md",placeholder:"DD/MM/YYYY",disabled:!1,readOnly:!1,withButton:!0},argTypes:{value:{control:"text",description:"ISO `YYYY-MM-DD`, or `''`."},defaultValue:{control:!1,description:"Ignored here: `value` is always set in this story, so the field never falls back to it."},size:{control:"inline-radio",options:["sm","md","lg"]},placeholder:{control:"text"},disabled:{control:"boolean"},readOnly:{control:"boolean"},name:{control:"text"},"aria-label":{control:"text"},trailing:{control:!1},onValueChange:{control:!1},onTextChange:{control:!1},withButton:{control:"boolean",description:"Story only: a trailing `DateInputButton`."}},decorators:[t=>e.createElement("div",{className:"max-w-[320px]"},e.createElement(t,null))]},m=({label:t,children:r})=>e.createElement("div",{className:"flex min-w-[280px] flex-1 flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},t),r),o=e.createElement(i,{"aria-label":"Choose interview date from calendar"}),c={render:function(r){const{withButton:d,...n}=r,[,l]=z();return e.createElement(a,{...n,trailing:d?o:void 0,onValueChange:s=>l({value:s})})}},k=t=>new Date(`${t}T00:00:00Z`).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),u={parameters:{controls:{disable:!0}},render:function(){const[r,d]=e.useState("2026-03-27"),[n,l]=e.useState("valid"),[s,A]=e.useState("27/03/2026"),_=n==="invalid"?`${s} is not a real date. Use DD/MM/YYYY.`:void 0;return e.createElement(p,{label:"Interview date",required:!0,help:r?`Format DD/MM/YYYY. ${k(r)}`:"Format DD/MM/YYYY — the slashes are typed for you.",error:_},e.createElement(a,{value:r,onValueChange:d,onTextChange:($,R)=>{A($),l(R)},trailing:e.createElement(i,{"aria-label":"Change interview date"})}))}},g={parameters:{controls:{disable:!0}},decorators:[t=>e.createElement("div",{className:"max-w-none"},e.createElement(t,null))],render:()=>e.createElement("div",{className:"flex max-w-[680px] flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(m,{label:"rest"},e.createElement(p,{label:"Interview date",help:"Format DD/MM/YYYY — the slashes are typed for you. Panel slots run 10:00–18:00 IST on weekdays."},e.createElement(a,{trailing:o}))),e.createElement(m,{label:"filled"},e.createElement(p,{label:"Interview date",help:`Format DD/MM/YYYY. ${k("2026-03-27")}`},e.createElement(a,{defaultValue:"2026-03-27",trailing:e.createElement(i,{"aria-label":"Change interview date"})}))),e.createElement(m,{label:"invalid"},e.createElement(p,{label:"Interview date",required:!0,error:"31 February 2026 is not a real date. Use DD/MM/YYYY."},e.createElement(U,null))),e.createElement(m,{label:"disabled"},e.createElement(p,{label:"Interview date",help:"Locked once the offer letter is issued.",disabled:!0},e.createElement(a,{defaultValue:"2026-03-27",trailing:e.createElement(i,{"aria-label":"Change interview date"})}))))};function U(t){const r=e.useRef(null);return e.useEffect(()=>{const d=requestAnimationFrame(()=>{var s;const n=r.current;if(!n)return;const l=(s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value"))==null?void 0:s.set;l==null||l.call(n,"31022026"),n.dispatchEvent(new Event("input",{bubbles:!0}))});return()=>cancelAnimationFrame(d)},[]),e.createElement(a,{trailing:e.createElement(i,{"aria-label":"Change interview date"}),...t,ref:r})}const b={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},["sm","md","lg"].map(t=>e.createElement(a,{key:t,size:t,"aria-label":`Date ${t}`,defaultValue:"2026-03-04",trailing:o})))},v={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},e.createElement(a,{"aria-label":"Empty"}),e.createElement(a,{"aria-label":"Filled",defaultValue:"2026-03-27",trailing:o}),e.createElement(a,{"aria-label":"Invalid",defaultValue:"2026-03-27","aria-invalid":!0,trailing:o}),e.createElement(a,{"aria-label":"Disabled",defaultValue:"2026-03-27",disabled:!0,trailing:o}),e.createElement(a,{"aria-label":"Read-only",defaultValue:"2026-03-27",readOnly:!0}),e.createElement("span",{className:"text-xs text-content-secondary"},'parse("04032026") → ',q("04032026").iso))},de=["Playground","WithValidation","States","Sizes","Matrix"];var f,h,Y,y,D;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: function PlaygroundStory(args) {
    const {
      withButton,
      ...rest
    } = args as PlaygroundArgs;
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    return <DateInput {...rest} trailing={withButton ? calendar : undefined} onValueChange={value => updateArgs({
      value
    })} />;
  }
}`,...(Y=(h=c.parameters)==null?void 0:h.docs)==null?void 0:Y.source},description:{story:"Two-way: a complete, real date updates the `value` control (ISO), and the control drives the field.",...(D=(y=c.parameters)==null?void 0:y.docs)==null?void 0:D.description}}};var I,x,E,S,w;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function ValidationStory() {
    const [iso, setIso] = React.useState('2026-03-27');
    const [state, setState] = React.useState<DateInputState>('valid');
    const [text, setText] = React.useState('27/03/2026');
    const error = state === 'invalid' ? \`\${text} is not a real date. Use DD/MM/YYYY.\` : undefined;
    return <Field label="Interview date" required help={iso ? \`Format DD/MM/YYYY. \${long(iso)}\` : 'Format DD/MM/YYYY — the slashes are typed for you.'} error={error}>
        <DateInput value={iso} onValueChange={setIso} onTextChange={(t, s) => {
        setText(t);
        setState(s);
      }} trailing={<DateInputButton aria-label="Change interview date" />} />
      </Field>;
  }
}`,...(E=(x=u.parameters)==null?void 0:x.docs)==null?void 0:E.source},description:{story:"The form pattern: help says the date back in words, an impossible date is an error that repeats the rule.",...(w=(S=u.parameters)==null?void 0:S.docs)==null?void 0:w.description}}};var M,F,V;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div className="max-w-none"><Story /></div>],
  render: () => <div className="flex max-w-[680px] flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="rest">
        <Field label="Interview date" help="Format DD/MM/YYYY — the slashes are typed for you. Panel slots run 10:00–18:00 IST on weekdays.">
          <DateInput trailing={calendar} />
        </Field>
      </Spec>
      <Spec label="filled">
        <Field label="Interview date" help={\`Format DD/MM/YYYY. \${long('2026-03-27')}\`}>
          <DateInput defaultValue="2026-03-27" trailing={<DateInputButton aria-label="Change interview date" />} />
        </Field>
      </Spec>
      <Spec label="invalid">
        <Field label="Interview date" required error="31 February 2026 is not a real date. Use DD/MM/YYYY.">
          <InvalidSpecimen />
        </Field>
      </Spec>
      <Spec label="disabled">
        <Field label="Interview date" help="Locked once the offer letter is issued." disabled>
          <DateInput defaultValue="2026-03-27" trailing={<DateInputButton aria-label="Change interview date" />} />
        </Field>
      </Spec>
    </div>
}`,...(V=(F=g.parameters)==null?void 0:F.docs)==null?void 0:V.source}}};var T,C,N;b.parameters={...b.parameters,docs:{...(T=b.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {(['sm', 'md', 'lg'] as const).map(size => <DateInput key={size} size={size} aria-label={\`Date \${size}\`} defaultValue="2026-03-04" trailing={calendar} />)}
    </div>
}`,...(N=(C=b.parameters)==null?void 0:C.docs)==null?void 0:N.source}}};var O,B,P;v.parameters={...v.parameters,docs:{...(O=v.parameters)==null?void 0:O.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      <DateInput aria-label="Empty" />
      <DateInput aria-label="Filled" defaultValue="2026-03-27" trailing={calendar} />
      <DateInput aria-label="Invalid" defaultValue="2026-03-27" aria-invalid trailing={calendar} />
      <DateInput aria-label="Disabled" defaultValue="2026-03-27" disabled trailing={calendar} />
      <DateInput aria-label="Read-only" defaultValue="2026-03-27" readOnly />
      <span className="text-xs text-content-secondary">
        parse(&quot;04032026&quot;) → {parseDateInputText('04032026').iso}
      </span>
    </div>
}`,...(P=(B=v.parameters)==null?void 0:B.docs)==null?void 0:P.source}}};export{v as Matrix,c as Playground,b as Sizes,g as States,u as WithValidation,de as __namedExportsOrder,ie as default};
