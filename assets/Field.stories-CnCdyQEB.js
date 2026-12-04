import{r as e}from"./iframe-DXbzFobU.js";import{F as r,a as Se,b as y,c as ve,d as Ee,e as ye}from"./Field-Blouj7yi.js";import{I as n}from"./Input-C4LcK073.js";import{f as Fe,g as xe,e as ke,d as Ie,c as g}from"./Select-36tuMolq.js";import{T as Ce}from"./Textarea-D8UoXVY5.js";import{N as qe}from"./NumberInput-BnP5nhOv.js";import{P as we}from"./PhoneInput-B9fk73le.js";import{O as Te,a as Ge,b as Ve}from"./OtpInput-B1quw549.js";import{a as Ae}from"./Switch-B_msw13Y.js";import{C as b}from"./Checkbox-DZaYh9i7.js";import{a as Re,R as E}from"./RadioGroup-66R_eAdl.js";import"./preload-helper-Dp1pzeXC.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./use-id-BpLVeQzg.js";import"./index-PSDHuchY.js";import"./index-Df4SqoBz.js";import"./index-BGvnaNgq.js";import"./index-BtJw9XcP.js";import"./index-DpMICyTS.js";import"./index-CNnu-d54.js";import"./index-BrxRfeP6.js";import"./index-qTS608xz.js";import"./Combination-oqio8wj7.js";import"./index-M2RG5F6j.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./index-gHuZECcj.js";import"./index-B6xCJ3On.js";import"./scale.generated-CBk-dfEc.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./Spinner-CMYmeqP6.js";import"./index-CI2-t_Le.js";const ze=["vertical","horizontal"],vr={title:"Molecules/Field",component:r,tags:["autodocs"],parameters:{docs:{description:{component:["The composed form unit: label, required / optional marker, ONE control, help text and","error, wired together (`htmlFor` / `id`, `aria-describedby`, `aria-invalid`,","`aria-required`, `disabled`). Use it for every control a person types into or chooses","from; a bare toolbar filter takes an `aria-label` instead.","","**Flat** — plain-string props, for a CMS blok: `<Field label help error required><Input /></Field>`.","**Compound** — `FieldLabel`, `FieldControl`, `FieldHelp`, `FieldError`, when parts need to move.","A Select is wired by wrapping its `SelectTrigger` in `FieldControl`.","","A **group** (checkbox list, radio group) is a `FieldSet` with a `legend`,",'`variant="choices"`, each option a `horizontal` Field. **Stacked fields** go in a',"`FieldSet` (24px apart); inside one Field the parts are 8px apart."].join(`
`)}}},argTypes:{label:{control:"text",description:"The visible label. Given, Field renders the flat form."},help:{control:"text",description:"Help text under the control, linked by `aria-describedby`."},error:{control:"text",description:"Error message. Sets `aria-invalid` on the control and is linked by `aria-describedby`."},required:{control:"boolean",table:{defaultValue:{summary:"false"}},description:'Draws `*` + visually hidden "(required)"; sets `aria-required`.'},optional:{control:"boolean",table:{defaultValue:{summary:"false"}},description:'Draws a quiet "Optional" after the label (a string replaces the word).'},disabled:{control:"boolean",table:{defaultValue:{summary:"false"}},description:"Forwarded to the control."},invalid:{control:"boolean",table:{defaultValue:{summary:"false"}},description:"Marks the control invalid without a message."},orientation:{control:"select",options:ze,table:{defaultValue:{summary:"vertical"}},description:"`horizontal` is for one checkbox / radio / switch: control, then label."},controlId:{control:"text",description:"The control's id and the label's `htmlFor`. Generated when omitted."}}},f=({children:t})=>e.createElement("div",{style:{display:"grid",gap:24,gridTemplateColumns:"repeat(auto-fill, minmax(min(300px, 100%), 1fr))",maxWidth:1040,alignItems:"start"}},t),a=({tag:t,children:v})=>e.createElement("div",{style:{display:"grid",gap:12,alignContent:"start"}},e.createElement("span",{style:{font:"600 12px/1 var(--font-family-sans)",color:"var(--content-secondary)"}},t),v),l=({children:t})=>e.createElement("p",{className:"mt-8 mb-4 font-sans type-eyebrow text-content-secondary"},t),m={args:{label:"SST roll number",help:"Printed on your admission letter, e.g. SST-2029-0416.",error:"",required:!0,optional:!1,disabled:!1,invalid:!1,orientation:"vertical"},render:t=>e.createElement("div",{style:{maxWidth:400}},e.createElement(r,{...t},t.orientation==="horizontal"?e.createElement(b,null):e.createElement(n,{defaultValue:"SST-2029-0416"})))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(f,null,e.createElement(a,{tag:"rest · label + control"},e.createElement(r,{label:"Full name"},e.createElement(n,{defaultValue:"Aarav Krishnan"}))),e.createElement(a,{tag:"with help text"},e.createElement(r,{label:"Scaler email",help:"We send cohort announcements and the weekly DSA digest here."},e.createElement(n,{type:"email",defaultValue:"aarav.k@sst.scaler.com"}))))},S={parameters:{controls:{disable:!0}},name:"Required vs optional",render:()=>e.createElement(f,null,e.createElement(a,{tag:"required"},e.createElement(r,{label:"SST roll number",required:!0,help:"Printed on your admission letter, e.g. SST-2029-0416."},e.createElement(n,{defaultValue:"SST-2029-0416",required:!0}))),e.createElement(a,{tag:"optional"},e.createElement(r,{label:"GitHub handle",optional:!0,help:"Linked on your capstone and GSoC submissions."},e.createElement(n,{placeholder:"aaravkrishnan"}))))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(f,null,e.createElement(a,{tag:"invalid · error linked by aria-describedby"},e.createElement(r,{label:"SST roll number",required:!0,error:"Roll numbers are 13 characters — check the four digits after the batch year."},e.createElement(n,{defaultValue:"SST-2029-41",required:!0}))),e.createElement(a,{tag:"disabled"},e.createElement(r,{label:"Cohort",disabled:!0,help:"Cohort is assigned by admissions ops and cannot be edited here."},e.createElement(n,{defaultValue:"Cohort 7 · Bengaluru"}))))},d={parameters:{controls:{disable:!0}},name:"Field around other controls",render:()=>e.createElement(f,null,e.createElement(a,{tag:"select"},e.createElement(r,{label:"Elective track",required:!0,help:"Locked once Year 2 registration closes on 14 Apr 2026."},e.createElement(Fe,{defaultValue:"ml"},e.createElement(Se,null,e.createElement(xe,null,e.createElement(ke,null))),e.createElement(Ie,null,e.createElement(g,{value:"ds"},"Distributed Systems"),e.createElement(g,{value:"ml"},"Applied Machine Learning"),e.createElement(g,{value:"pe"},"Product Engineering"),e.createElement(g,{value:"qf"},"Quantitative Finance"))))),e.createElement(a,{tag:"textarea"},e.createElement(r,{label:"Why this elective?",help:"150–300 words. Your mentor reads this before the allocation call."},e.createElement(Ce,{defaultValue:"I want to take the distributed systems path because my capstone is a multi-region job scheduler and I need the consistency material before the Week 6 design review."}))),e.createElement(a,{tag:"number input"},e.createElement(r,{label:"Quiz attempts",help:"Best of 5 attempts counts toward the module grade."},e.createElement(qe,{defaultValue:3,min:1,max:5}))),e.createElement(a,{tag:"phone input"},e.createElement(r,{label:"Guardian mobile",required:!0,help:"We call this number only for hostel emergencies."},e.createElement(we,{defaultValue:"9845021174"}))),e.createElement(a,{tag:"otp input · invalid"},e.createElement(r,{label:"Verification code",error:"That code has expired — request a new one."},e.createElement(Te,{maxLength:6},e.createElement(Ge,null,[0,1,2,3,4,5].map(t=>e.createElement(Ve,{key:t,index:t})))))),e.createElement(a,{tag:"switch · horizontal"},e.createElement(r,{label:"Email me the weekly DSA digest",orientation:"horizontal",help:"Sent every Sunday, 9:00 AM IST."},e.createElement(Ae,{defaultChecked:!0}))))},s={parameters:{controls:{disable:!0}},name:"Checkbox group · fieldset + legend",render:()=>e.createElement("div",{style:{maxWidth:560}},e.createElement(y,{variant:"choices",legend:"Which placement drives should we shortlist you for?",help:"Pick every track you would accept an offer in. You can change this until the drive opens."},e.createElement(r,{label:"Product engineering (SDE-1)",orientation:"horizontal"},e.createElement(b,{defaultChecked:!0})),e.createElement(r,{label:"Applied AI / ML engineering",orientation:"horizontal"},e.createElement(b,{defaultChecked:!0})),e.createElement(r,{label:"Data engineering",orientation:"horizontal"},e.createElement(b,null)),e.createElement(r,{label:"Founder's office (SSB only)",orientation:"horizontal",disabled:!0},e.createElement(b,null))))},c={parameters:{controls:{disable:!0}},name:"Radio group · group error",render:()=>e.createElement("div",{style:{maxWidth:560}},e.createElement(y,{variant:"choices",legend:"Preferred campus",required:!0,error:"Choose a campus to continue."},e.createElement(Re,{"aria-invalid":!0},e.createElement(r,{label:"Bengaluru",orientation:"horizontal"},e.createElement(E,{value:"blr"})),e.createElement(r,{label:"Pune",orientation:"horizontal"},e.createElement(E,{value:"pune"})),e.createElement(r,{label:"Hyderabad",orientation:"horizontal"},e.createElement(E,{value:"hyd"})))))},u={parameters:{controls:{disable:!0}},name:"Stacked fields",render:()=>e.createElement("div",{style:{maxWidth:560}},e.createElement(y,{legend:"Guardian contact",hideLegend:!0},e.createElement(r,{label:"Guardian name",required:!0},e.createElement(n,{defaultValue:"Sushmita Krishnan",required:!0})),e.createElement(r,{label:"Guardian mobile",required:!0},e.createElement(n,{type:"tel",defaultValue:"+91 98450 21174",required:!0}))))},p={parameters:{controls:{disable:!0}},render:()=>{const[t,v]=e.useState("SST-2029-41"),ge=t.length===13?null:"Roll numbers are 13 characters — check the four digits after the batch year.";return e.createElement("div",{style:{maxWidth:400}},e.createElement(r,{required:!0},e.createElement(ve,null,"SST roll number"),e.createElement(Se,null,e.createElement(n,{value:t,onChange:fe=>v(fe.target.value),required:!0})),e.createElement(Ee,null,"Type 13 characters to clear the error."),e.createElement(ye,null,ge)))}},h={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:1040}},e.createElement(l,null,"Anatomy"),o.render({},{}),e.createElement(l,null,"Required vs optional"),S.render({},{}),e.createElement(l,null,"States"),i.render({},{}),e.createElement(l,null,"Field around other controls"),d.render({},{}),e.createElement(l,null,"Checkbox group · fieldset + legend"),s.render({},{}),e.createElement(l,null,"Radio group · group error"),c.render({},{}),e.createElement(l,null,"Stacked fields"),u.render({},{}))},Er=["Playground","Anatomy","RequiredVsOptional","States","AroundOtherControls","CheckboxGroup","RadioGroupInFieldSet","StackedFields","Compound","Overview"];var F,x,k,I,C;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    label: 'SST roll number',
    help: 'Printed on your admission letter, e.g. SST-2029-0416.',
    error: '',
    required: true,
    optional: false,
    disabled: false,
    invalid: false,
    orientation: 'vertical'
  },
  render: args => <div style={{
    maxWidth: 400
  }}>
      <Field {...args}>{args.orientation === 'horizontal' ? <Checkbox /> : <Input defaultValue="SST-2029-0416" />}</Field>
    </div>
}`,...(k=(x=m.parameters)==null?void 0:x.docs)==null?void 0:k.source},description:{story:"Every public prop, live, around an Input (a Checkbox when `horizontal`).",...(C=(I=m.parameters)==null?void 0:I.docs)==null?void 0:C.description}}};var q,w,T,G,V;o.parameters={...o.parameters,docs:{...(q=o.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      <Spec tag="rest · label + control">
        <Field label="Full name">
          <Input defaultValue="Aarav Krishnan" />
        </Field>
      </Spec>
      <Spec tag="with help text">
        <Field label="Scaler email" help="We send cohort announcements and the weekly DSA digest here.">
          <Input type="email" defaultValue="aarav.k@sst.scaler.com" />
        </Field>
      </Spec>
    </Grid>
}`,...(T=(w=o.parameters)==null?void 0:w.docs)==null?void 0:T.source},description:{story:"Label + control, and with help text.",...(V=(G=o.parameters)==null?void 0:G.docs)==null?void 0:V.description}}};var A,R,z;S.parameters={...S.parameters,docs:{...(A=S.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Required vs optional',
  render: () => <Grid>
      <Spec tag="required">
        <Field label="SST roll number" required help="Printed on your admission letter, e.g. SST-2029-0416.">
          <Input defaultValue="SST-2029-0416" required />
        </Field>
      </Spec>
      <Spec tag="optional">
        <Field label="GitHub handle" optional help="Linked on your capstone and GSoC submissions.">
          <Input placeholder="aaravkrishnan" />
        </Field>
      </Spec>
    </Grid>
}`,...(z=(R=S.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};var O,W,P,B,L;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      <Spec tag="invalid · error linked by aria-describedby">
        <Field label="SST roll number" required error="Roll numbers are 13 characters — check the four digits after the batch year.">
          <Input defaultValue="SST-2029-41" required />
        </Field>
      </Spec>
      <Spec tag="disabled">
        <Field label="Cohort" disabled help="Cohort is assigned by admissions ops and cannot be edited here.">
          <Input defaultValue="Cohort 7 · Bengaluru" />
        </Field>
      </Spec>
    </Grid>
}`,...(P=(W=i.parameters)==null?void 0:W.docs)==null?void 0:P.source},description:{story:"Invalid (error linked by aria-describedby) and disabled.",...(L=(B=i.parameters)==null?void 0:B.docs)==null?void 0:L.description}}};var D,M,H,N,Y;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Field around other controls',
  render: () => <Grid>
      <Spec tag="select">
        <Field label="Elective track" required help="Locked once Year 2 registration closes on 14 Apr 2026.">
          <Select defaultValue="ml">
            <FieldControl>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
            </FieldControl>
            <SelectContent>
              <SelectItem value="ds">Distributed Systems</SelectItem>
              <SelectItem value="ml">Applied Machine Learning</SelectItem>
              <SelectItem value="pe">Product Engineering</SelectItem>
              <SelectItem value="qf">Quantitative Finance</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </Spec>
      <Spec tag="textarea">
        <Field label="Why this elective?" help="150–300 words. Your mentor reads this before the allocation call.">
          <Textarea defaultValue="I want to take the distributed systems path because my capstone is a multi-region job scheduler and I need the consistency material before the Week 6 design review." />
        </Field>
      </Spec>
      <Spec tag="number input">
        <Field label="Quiz attempts" help="Best of 5 attempts counts toward the module grade.">
          <NumberInput defaultValue={3} min={1} max={5} />
        </Field>
      </Spec>
      <Spec tag="phone input">
        <Field label="Guardian mobile" required help="We call this number only for hostel emergencies.">
          <PhoneInput defaultValue="9845021174" />
        </Field>
      </Spec>
      <Spec tag="otp input · invalid">
        <Field label="Verification code" error="That code has expired — request a new one.">
          <OtpInput maxLength={6}>
            <OtpInputGroup>
              {[0, 1, 2, 3, 4, 5].map(i => <OtpInputSlot key={i} index={i} />)}
            </OtpInputGroup>
          </OtpInput>
        </Field>
      </Spec>
      <Spec tag="switch · horizontal">
        <Field label="Email me the weekly DSA digest" orientation="horizontal" help="Sent every Sunday, 9:00 AM IST.">
          <Switch defaultChecked />
        </Field>
      </Spec>
    </Grid>
}`,...(H=(M=d.parameters)==null?void 0:M.docs)==null?void 0:H.source},description:{story:"Select (via FieldControl on the trigger), Textarea, NumberInput, PhoneInput, OtpInput.",...(Y=(N=d.parameters)==null?void 0:N.docs)==null?void 0:Y.description}}};var K,Q,j,_,U;s.parameters={...s.parameters,docs:{...(K=s.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Checkbox group · fieldset + legend',
  render: () => <div style={{
    maxWidth: 560
  }}>
      <FieldSet variant="choices" legend="Which placement drives should we shortlist you for?" help="Pick every track you would accept an offer in. You can change this until the drive opens.">
        <Field label="Product engineering (SDE-1)" orientation="horizontal">
          <Checkbox defaultChecked />
        </Field>
        <Field label="Applied AI / ML engineering" orientation="horizontal">
          <Checkbox defaultChecked />
        </Field>
        <Field label="Data engineering" orientation="horizontal">
          <Checkbox />
        </Field>
        <Field label="Founder's office (SSB only)" orientation="horizontal" disabled>
          <Checkbox />
        </Field>
      </FieldSet>
    </div>
}`,...(j=(Q=s.parameters)==null?void 0:Q.docs)==null?void 0:j.source},description:{story:"fieldset + legend, each option a horizontal Field.",...(U=(_=s.parameters)==null?void 0:_.docs)==null?void 0:U.description}}};var J,X,Z,$,ee;c.parameters={...c.parameters,docs:{...(J=c.parameters)==null?void 0:J.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Radio group · group error',
  render: () => <div style={{
    maxWidth: 560
  }}>
      <FieldSet variant="choices" legend="Preferred campus" required error="Choose a campus to continue.">
        <RadioGroup aria-invalid>
          <Field label="Bengaluru" orientation="horizontal">
            <RadioGroupItem value="blr" />
          </Field>
          <Field label="Pune" orientation="horizontal">
            <RadioGroupItem value="pune" />
          </Field>
          <Field label="Hyderabad" orientation="horizontal">
            <RadioGroupItem value="hyd" />
          </Field>
        </RadioGroup>
      </FieldSet>
    </div>
}`,...(Z=(X=c.parameters)==null?void 0:X.docs)==null?void 0:Z.source},description:{story:"A RadioGroup inside a choices FieldSet, with a group-level error.",...(ee=($=c.parameters)==null?void 0:$.docs)==null?void 0:ee.description}}};var re,te,ae,ne,le;u.parameters={...u.parameters,docs:{...(re=u.parameters)==null?void 0:re.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Stacked fields',
  render: () => <div style={{
    maxWidth: 560
  }}>
      <FieldSet legend="Guardian contact" hideLegend>
        <Field label="Guardian name" required>
          <Input defaultValue="Sushmita Krishnan" required />
        </Field>
        <Field label="Guardian mobile" required>
          <Input type="tel" defaultValue="+91 98450 21174" required />
        </Field>
      </FieldSet>
    </div>
}`,...(ae=(te=u.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:"Two fields in a form column: 24px apart; the legend is for AT only.",...(le=(ne=u.parameters)==null?void 0:ne.docs)==null?void 0:le.description}}};var oe,ie,de,se,ce;p.parameters={...p.parameters,docs:{...(oe=p.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [value, setValue] = React.useState('SST-2029-41');
    const error = value.length === 13 ? null : 'Roll numbers are 13 characters — check the four digits after the batch year.';
    return <div style={{
      maxWidth: 400
    }}>
        <Field required>
          <FieldLabel>SST roll number</FieldLabel>
          <FieldControl>
            <Input value={value} onChange={e => setValue(e.target.value)} required />
          </FieldControl>
          <FieldHelp>Type 13 characters to clear the error.</FieldHelp>
          <FieldError>{error}</FieldError>
        </Field>
      </div>;
  }
}`,...(de=(ie=p.parameters)==null?void 0:ie.docs)==null?void 0:de.source},description:{story:"The compound form: the same DOM, parts placed by hand.",...(ce=(se=p.parameters)==null?void 0:se.docs)==null?void 0:ce.description}}};var ue,me,pe,he,be;h.parameters={...h.parameters,docs:{...(ue=h.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 1040
  }}>
      <Subhead>Anatomy</Subhead>
      {Anatomy.render!({} as never, {} as never)}
      <Subhead>Required vs optional</Subhead>
      {RequiredVsOptional.render!({} as never, {} as never)}
      <Subhead>States</Subhead>
      {States.render!({} as never, {} as never)}
      <Subhead>Field around other controls</Subhead>
      {AroundOtherControls.render!({} as never, {} as never)}
      <Subhead>Checkbox group · fieldset + legend</Subhead>
      {CheckboxGroup.render!({} as never, {} as never)}
      <Subhead>Radio group · group error</Subhead>
      {RadioGroupInFieldSet.render!({} as never, {} as never)}
      <Subhead>Stacked fields</Subhead>
      {StackedFields.render!({} as never, {} as never)}
    </div>
}`,...(pe=(me=h.parameters)==null?void 0:me.docs)==null?void 0:pe.source},description:{story:"The whole preview section on one page, for four-way brand × theme review.",...(be=(he=h.parameters)==null?void 0:he.docs)==null?void 0:be.description}}};export{o as Anatomy,d as AroundOtherControls,s as CheckboxGroup,p as Compound,h as Overview,m as Playground,c as RadioGroupInFieldSet,S as RequiredVsOptional,u as StackedFields,i as States,Er as __namedExportsOrder,vr as default};
