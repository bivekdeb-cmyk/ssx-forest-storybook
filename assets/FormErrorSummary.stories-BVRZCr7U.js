import{r as e}from"./iframe-DXbzFobU.js";import{F as m}from"./FormErrorSummary-D3nKKYDv.js";import{F as l}from"./Field-Blouj7yi.js";import{I as i}from"./Input-C4LcK073.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./status-glyphs-Bi4kjvXA.js";import"./Alert-CZn6s9bo.js";import"./IconButton-BV-lyKSZ.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./use-id-BpLVeQzg.js";const z={title:"Molecules/FormErrorSummary",component:m,tags:["autodocs"],parameters:{docs:{description:{component:["The list of errors at the top of a form after a failed submit (GOV.UK error summary): a count heading,","one link per error to `#fieldId`; following a link focuses the field and scrolls its label into view.","Errors are data: `[{ fieldId, message }]` or `{ [fieldId]: message }`. Empty, it renders nothing.",'It focuses itself when errors appear (`autoFocus`), and its body is `role="alert"`. Danger Alert styling.',"Repeat each message beside its field (FieldError), in the same words."].join(`
`)}}},argTypes:{headingAs:{control:"inline-radio",options:["h2","h3","h4","h5","h6"],table:{defaultValue:{summary:"h2"}}},autoFocus:{control:"boolean",table:{defaultValue:{summary:"true"}}},title:{control:"text"},description:{control:"text"}}},t=[{fieldId:"es-name",message:"Enter your full name, as on your Class XII marksheet"},{fieldId:"es-email",message:"Enter only the part before @scaler.com"},{fieldId:"es-fee",message:"Waivers go up to ₹1,95,000. Enter a smaller amount"}],r={args:{errors:t,autoFocus:!1,description:"Fix these to submit your application."},render:n=>e.createElement("div",{style:{display:"grid",gap:24,maxWidth:560}},e.createElement(m,{...n}),e.createElement(l,{label:"Full name",controlId:"es-name",error:t[0].message},e.createElement(i,null)),e.createElement(l,{label:"Scaler email",controlId:"es-email",error:t[1].message},e.createElement(i,{defaultValue:"aarav@gmail.com"})),e.createElement(l,{label:"Scholarship waiver requested (₹)",controlId:"es-fee",error:t[2].message},e.createElement(i,{inputMode:"numeric",defaultValue:"250000"})))},a={args:{errors:{"es-one":"Upload your Class XII marksheet as a PDF under 5 MB"},autoFocus:!1}},s={args:{autoFocus:!1,title:"Your payment did not go through",errors:[{message:"The bank declined ₹1,500. No money has left your account."},{fieldId:"es-upi",message:"Check the UPI ID and try again"}]}},o={args:{autoFocus:!1,errors:[{fieldId:"es-n1",message:"Enter an email like aarav.krishnan.cohort7@sst.scaler.com"},{fieldId:"es-n2",message:"Enter the 13-character roll number, e.g. SST-2029-0416"}]},render:n=>e.createElement("div",{style:{maxWidth:288}},e.createElement(m,{...n}))},H=["Default","Single","FormLevelError","Narrow"];var d,c,u,p,g;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    errors: ERRORS,
    autoFocus: false,
    description: 'Fix these to submit your application.'
  },
  render: args => <div style={{
    display: 'grid',
    gap: 24,
    maxWidth: 560
  }}>
      <FormErrorSummary {...args} />
      <Field label="Full name" controlId="es-name" error={ERRORS[0]!.message}>
        <Input />
      </Field>
      <Field label="Scaler email" controlId="es-email" error={ERRORS[1]!.message}>
        <Input defaultValue="aarav@gmail.com" />
      </Field>
      <Field label="Scholarship waiver requested (₹)" controlId="es-fee" error={ERRORS[2]!.message}>
        <Input inputMode="numeric" defaultValue="250000" />
      </Field>
    </div>
}`,...(u=(c=r.parameters)==null?void 0:c.docs)==null?void 0:u.source},description:{story:"Three problems, linked to the fields below.",...(g=(p=r.parameters)==null?void 0:p.docs)==null?void 0:g.description}}};var f,h,y,I,E;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    errors: {
      'es-one': 'Upload your Class XII marksheet as a PDF under 5 MB'
    },
    autoFocus: false
  }
}`,...(y=(h=a.parameters)==null?void 0:h.docs)==null?void 0:y.source},description:{story:"One problem: the singular heading.",...(E=(I=a.parameters)==null?void 0:I.docs)==null?void 0:E.description}}};var F,b,S,v,k;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    autoFocus: false,
    title: 'Your payment did not go through',
    errors: [{
      message: 'The bank declined ₹1,500. No money has left your account.'
    }, {
      fieldId: 'es-upi',
      message: 'Check the UPI ID and try again'
    }]
  }
}`,...(S=(b=s.parameters)==null?void 0:b.docs)==null?void 0:S.source},description:{story:"A form-level error has no field to link to, so it is listed as text.",...(k=(v=s.parameters)==null?void 0:v.docs)==null?void 0:k.description}}};var R,x,w,O,D;o.parameters={...o.parameters,docs:{...(R=o.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    autoFocus: false,
    errors: [{
      fieldId: 'es-n1',
      message: 'Enter an email like aarav.krishnan.cohort7@sst.scaler.com'
    }, {
      fieldId: 'es-n2',
      message: 'Enter the 13-character roll number, e.g. SST-2029-0416'
    }]
  },
  render: args => <div style={{
    maxWidth: 288
  }}>
      <FormErrorSummary {...args} />
    </div>
}`,...(w=(x=o.parameters)==null?void 0:x.docs)==null?void 0:w.source},description:{story:"A long unbroken message still wraps at 320px.",...(D=(O=o.parameters)==null?void 0:O.docs)==null?void 0:D.description}}};export{r as Default,s as FormLevelError,o as Narrow,a as Single,H as __namedExportsOrder,z as default};
