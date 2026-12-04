import{r as e}from"./iframe-DXbzFobU.js";import{O as t,a as y,b as r}from"./OtpInput-B1quw549.js";import{S as z}from"./Spinner-CMYmeqP6.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";const J={title:"Atoms/OtpInput",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["A one-time code, typed or pasted. Six `aria-hidden` boxes over **one** real transparent",'`<input>` (`input-otp`): one label, one value, `autocomplete="one-time-code"` on the one',"field iOS / Android will fill, and the browser’s own paste, Backspace, arrows and undo.",'Non-digits are refused; a pasted SMS ("Your Scaler code is 284193") is stripped to digits.',"","Invalid (`aria-invalid`) restyles the **whole** control. `verifying` keeps the digits legible",'(it is not disabled), goes read-only + `aria-busy`, and pairs with a `role="status"` line.',"Focus shows twice: a ring around the group, and the box under the caret."].join(`
`)}}},args:{"aria-label":"Verification code"},argTypes:{maxLength:{control:{type:"number",min:4,max:8}},disabled:{control:"boolean"},verifying:{control:"boolean"},"aria-invalid":{control:"boolean",name:"aria-invalid"}}},u=({children:n})=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:40,alignItems:"flex-start"}},n),a=({tag:n,label:o,htmlFor:f,children:d})=>e.createElement("div",{style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:8,justifyItems:"start",alignContent:"start",maxWidth:360,minWidth:0}},e.createElement("span",{style:{font:"600 11px/1 var(--font-family-mono)",color:"var(--content-secondary)",textTransform:"uppercase"}},n),e.createElement("label",{htmlFor:f,style:{font:"var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)"}},o),d),m=({id:n,children:o})=>e.createElement("p",{id:n,className:"text-sm text-content-secondary"},o),l={},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,e.createElement(a,{tag:"empty",label:"Verification code",htmlFor:"otp-empty"},e.createElement(t,{id:"otp-empty","aria-describedby":"otp-empty-help"}),e.createElement(m,{id:"otp-empty-help"},"Six digits, sent to +91 98450 21174. Expires in 10 minutes.")),e.createElement(a,{tag:"partially filled · 3 of 6",label:"Verification code",htmlFor:"otp-partial"},e.createElement(t,{id:"otp-partial",defaultValue:"284"})),e.createElement(a,{tag:"complete · 6 of 6",label:"Verification code",htmlFor:"otp-complete"},e.createElement(t,{id:"otp-complete",defaultValue:"284193"})),e.createElement(a,{tag:"focused · caret on box 4",label:"Verification code",htmlFor:"otp-focus"},e.createElement(t,{id:"otp-focus",defaultValue:"284",autoFocus:!0})),e.createElement(a,{tag:"invalid · wrong code",label:"Verification code",htmlFor:"otp-invalid"},e.createElement(t,{id:"otp-invalid",defaultValue:"284190","aria-invalid":!0,"aria-describedby":"otp-invalid-err"}),e.createElement("p",{id:"otp-invalid-err",className:"text-sm text-danger-content"},"That code is not right. Two attempts left before the code is reissued.")),e.createElement(a,{tag:"disabled",label:"Verification code",htmlFor:"otp-disabled"},e.createElement(t,{id:"otp-disabled",disabled:!0,"aria-describedby":"otp-disabled-help"}),e.createElement(m,{id:"otp-disabled-help"},"Disabled until a code has actually been sent.")))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,e.createElement(a,{tag:"verifying · role=status + loader",label:"Verification code",htmlFor:"otp-verifying"},e.createElement(t,{id:"otp-verifying",verifying:!0,defaultValue:"284193","aria-describedby":"otp-verifying-status"}),e.createElement("p",{id:"otp-verifying-status",role:"status",className:"flex items-center gap-2 text-sm text-content-secondary"},e.createElement(z,{size:"sm"}),"Checking code…")),e.createElement(a,{tag:"complete · with resend",label:"Verification code",htmlFor:"otp-resend"},e.createElement(t,{id:"otp-resend",defaultValue:"284193","aria-describedby":"otp-resend-help"}),e.createElement(m,{id:"otp-resend-help"},"A new code can be requested again in 00:24.")))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,e.createElement(a,{tag:"3 + 3",label:"Verification code",htmlFor:"otp-split"},e.createElement(t,{id:"otp-split",className:"gap-4"},e.createElement(y,null,e.createElement(r,{index:0}),e.createElement(r,{index:1}),e.createElement(r,{index:2})),e.createElement(y,null,e.createElement(r,{index:3}),e.createElement(r,{index:4}),e.createElement(r,{index:5})))),e.createElement(a,{tag:"maxLength 4",label:"PIN from the email",htmlFor:"otp-four"},e.createElement(t,{id:"otp-four",maxLength:4,defaultValue:"19"})))},s={parameters:{controls:{disable:!0}},render:()=>{const n=()=>{const[o,f]=e.useState(""),[d,b]=e.useState(null);return e.createElement(u,null,e.createElement(a,{tag:`controlled · value = "${o}"`,label:"Verification code",htmlFor:"otp-ctl"},e.createElement(t,{id:"otp-ctl",value:o,onChange:g=>{f(g),b(null)},onComplete:g=>b(g)}),e.createElement(m,{id:"otp-ctl-help"},d?`onComplete(${d})`:"Type or paste six digits.")),e.createElement(a,{tag:"uncontrolled · defaultValue",label:"Verification code",htmlFor:"otp-unc"},e.createElement(t,{id:"otp-unc",defaultValue:"28"})))};return e.createElement(n,null)}},K=["Playground","States","Verifying","CustomLayout","ControlledAndUncontrolled"];var h,x,E,S,v;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(E=(x=l.parameters)==null?void 0:x.docs)==null?void 0:E.source},description:{story:"Every prop, live. Type, paste, Backspace, arrows.",...(v=(S=l.parameters)==null?void 0:S.docs)==null?void 0:v.description}}};var V,I,O;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec tag="empty" label="Verification code" htmlFor="otp-empty">
        <OtpInput id="otp-empty" aria-describedby="otp-empty-help" />
        <Help id="otp-empty-help">Six digits, sent to +91 98450 21174. Expires in 10 minutes.</Help>
      </Spec>
      <Spec tag="partially filled · 3 of 6" label="Verification code" htmlFor="otp-partial">
        <OtpInput id="otp-partial" defaultValue="284" />
      </Spec>
      <Spec tag="complete · 6 of 6" label="Verification code" htmlFor="otp-complete">
        <OtpInput id="otp-complete" defaultValue="284193" />
      </Spec>
      <Spec tag="focused · caret on box 4" label="Verification code" htmlFor="otp-focus">
        <OtpInput id="otp-focus" defaultValue="284" autoFocus />
      </Spec>
      <Spec tag="invalid · wrong code" label="Verification code" htmlFor="otp-invalid">
        <OtpInput id="otp-invalid" defaultValue="284190" aria-invalid aria-describedby="otp-invalid-err" />
        <p id="otp-invalid-err" className="text-sm text-danger-content">
          That code is not right. Two attempts left before the code is reissued.
        </p>
      </Spec>
      <Spec tag="disabled" label="Verification code" htmlFor="otp-disabled">
        <OtpInput id="otp-disabled" disabled aria-describedby="otp-disabled-help" />
        <Help id="otp-disabled-help">Disabled until a code has actually been sent.</Help>
      </Spec>
    </Row>
}`,...(O=(I=c.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var w,F,C,R,B;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec tag="verifying · role=status + loader" label="Verification code" htmlFor="otp-verifying">
        <OtpInput id="otp-verifying" verifying defaultValue="284193" aria-describedby="otp-verifying-status" />
        <p id="otp-verifying-status" role="status" className="flex items-center gap-2 text-sm text-content-secondary">
          <Spinner size="sm" />
          Checking code…
        </p>
      </Spec>
      <Spec tag="complete · with resend" label="Verification code" htmlFor="otp-resend">
        <OtpInput id="otp-resend" defaultValue="284193" aria-describedby="otp-resend-help" />
        <Help id="otp-resend-help">A new code can be requested again in 00:24.</Help>
      </Spec>
    </Row>
}`,...(C=(F=i.parameters)==null?void 0:F.docs)==null?void 0:C.source},description:{story:"Verifying: read-only + busy, digits at full contrast, inert edges, a status line beside it.",...(B=(R=i.parameters)==null?void 0:R.docs)==null?void 0:B.description}}};var N,T,D,H,A;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec tag="3 + 3" label="Verification code" htmlFor="otp-split">
        <OtpInput id="otp-split" className="gap-4">
          <OtpInputGroup>
            <OtpInputSlot index={0} />
            <OtpInputSlot index={1} />
            <OtpInputSlot index={2} />
          </OtpInputGroup>
          <OtpInputGroup>
            <OtpInputSlot index={3} />
            <OtpInputSlot index={4} />
            <OtpInputSlot index={5} />
          </OtpInputGroup>
        </OtpInput>
      </Spec>
      <Spec tag="maxLength 4" label="PIN from the email" htmlFor="otp-four">
        <OtpInput id="otp-four" maxLength={4} defaultValue="19" />
      </Spec>
    </Row>
}`,...(D=(T=p.parameters)==null?void 0:T.docs)==null?void 0:D.source},description:{story:"Custom layout: `OtpInputGroup` / `OtpInputSlot`, e.g. a 3 + 3 split or a 4-digit code.",...(A=(H=p.parameters)==null?void 0:H.docs)==null?void 0:A.description}}};var L,G,k,P,$;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const Demo = () => {
      const [code, setCode] = React.useState('');
      const [done, setDone] = React.useState<string | null>(null);
      return <Row>
          <Spec tag={\`controlled · value = "\${code}"\`} label="Verification code" htmlFor="otp-ctl">
            <OtpInput id="otp-ctl" value={code} onChange={v => {
            setCode(v);
            setDone(null);
          }} onComplete={(v: string) => setDone(v)} />
            <Help id="otp-ctl-help">{done ? \`onComplete(\${done})\` : 'Type or paste six digits.'}</Help>
          </Spec>
          <Spec tag="uncontrolled · defaultValue" label="Verification code" htmlFor="otp-unc">
            <OtpInput id="otp-unc" defaultValue="28" />
          </Spec>
        </Row>;
    };
    return <Demo />;
  }
}`,...(k=(G=s.parameters)==null?void 0:G.docs)==null?void 0:k.source},description:{story:"Controlled with `onComplete`, beside uncontrolled.",...($=(P=s.parameters)==null?void 0:P.docs)==null?void 0:$.description}}};export{s as ControlledAndUncontrolled,p as CustomLayout,l as Playground,c as States,i as Verifying,K as __namedExportsOrder,J as default};
