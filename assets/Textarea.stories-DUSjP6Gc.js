import{r as e}from"./iframe-DXbzFobU.js";import{T as a}from"./Textarea-D8UoXVY5.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./Input-C4LcK073.js";const B="I started writing code in Class 9 because our school library's issue register kept losing entries, and the librarian in Nashik let me replace it with a small Python script that eventually tracked four thousand books. That project taught me more about edge cases than any exam has — returns dated before issues, two students with identical names, a power cut mid-write that corrupted the CSV. I want the four-year residential programme because I have hit the ceiling of what I can teach myself alone.",K={title:"Atoms/Textarea",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["Multi-line free text where the applicant genuinely needs room: a statement of purpose,","mentor feedback, an incident note. Do not use it for anything you intend to parse.","","It is the **Input recipe** (`inputVariants`) called as a recipe, so the border, fill,","focus ring, `aria-invalid`, disabled fill and dashed read-only are Input’s exactly. Only","the geometry differs: height from `rows` (or the content with `autoResize`), even padding.","",'"Over the limit" is an **invalid state** (`aria-invalid` + an error), not a `maxLength` that',"stops typing mid-sentence. The counter belongs to Field, opposite the label."].join(`
`)}}},args:{placeholder:"Tell us in your own words. 200–1500 characters.",rows:4,size:"md","aria-label":"Why Scaler School of Technology?"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},rows:{control:{type:"number",min:1,max:12}},autoResize:{control:"boolean"},disabled:{control:"boolean"},readOnly:{control:"boolean"},"aria-invalid":{control:"boolean",name:"aria-invalid"}}},G=({children:t})=>e.createElement("div",{style:{display:"grid",gap:24,gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",maxWidth:1200}},t),L={font:"var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)",color:"var(--content-primary)"},r=({tag:t,label:o,htmlFor:u,count:n,countDanger:m,children:p})=>e.createElement("div",{style:{display:"grid",gap:8,alignContent:"start"}},e.createElement("span",{style:{font:"600 11px/1 var(--font-family-mono)",color:"var(--content-secondary)",textTransform:"uppercase"}},t),e.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12}},e.createElement("label",{htmlFor:u,style:L},o),n?e.createElement("span",{id:`${u}-count`,className:`shrink-0 whitespace-nowrap text-sm tabular-nums ${m?"text-danger-content":"text-content-secondary"}`},n):null),p),h=({id:t,children:o})=>e.createElement("p",{id:t,className:"text-sm text-danger-content"},o),l={},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(G,null,e.createElement(r,{tag:"rest",label:"Why Scaler School of Technology?",htmlFor:"ta-rest"},e.createElement(a,{id:"ta-rest",placeholder:"Tell us in your own words. 200–1500 characters."})),e.createElement(r,{tag:"read-only · locked draft",label:"Why Scaler School of Technology?",htmlFor:"ta-ro"},e.createElement(a,{id:"ta-ro",readOnly:!0,defaultValue:"Draft autosaved 4 Mar 2026, 11:42 PM. Reopen the application from Admissions → My Application to keep editing."})),e.createElement(r,{tag:"filled · counter opposite the label",label:"Why Scaler School of Technology?",htmlFor:"ta-filled",count:"842 / 1500"},e.createElement(a,{id:"ta-filled",rows:7,defaultValue:B,"aria-describedby":"ta-filled-count"})),e.createElement(r,{tag:"disabled · after submission",label:"Why Scaler School of Technology?",htmlFor:"ta-dis"},e.createElement(a,{id:"ta-dis",rows:3,disabled:!0,defaultValue:"Submitted 4 Mar 2026, 11:42 PM. Applications cannot be edited after submission."})),e.createElement(r,{tag:"invalid · below the minimum",label:"Why Scaler School of Technology? *",htmlFor:"ta-inv",count:"148 / 1500",countDanger:!0},e.createElement(a,{id:"ta-inv",rows:3,"aria-invalid":!0,"aria-describedby":"ta-inv-err ta-inv-count",defaultValue:"I want to join because I like computers and I think this will be good for my career and I have always been interested in technology since childhood."}),e.createElement(h,{id:"ta-inv-err"},"At least 200 characters are required.")),e.createElement(r,{tag:"invalid · over the limit",label:"Mentor feedback — DSA Week 6 *",htmlFor:"ta-over",count:"1612 / 1500",countDanger:!0},e.createElement(a,{id:"ta-over",rows:3,"aria-invalid":!0,"aria-describedby":"ta-over-err ta-over-count",defaultValue:"Aarav's solution to the sliding-window problem is correct and his complexity analysis is sound, but the write-up spends four paragraphs restating the problem before it reaches the invariant."}),e.createElement(h,{id:"ta-over-err"},"112 characters over the 1500-character limit.")))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(G,null,["sm","md","lg"].map(t=>e.createElement(r,{key:t,tag:t,label:"Incident note",htmlFor:`ta-${t}`},e.createElement(a,{id:`ta-${t}`,size:t,rows:3,defaultValue:"Projector in Lab 2 failed at 10:05."}))))},c={args:{autoResize:!0,rows:2,defaultValue:B}},d={parameters:{controls:{disable:!0}},render:()=>{const t=()=>{const[o,u]=e.useState("Short answer."),n=120,m=o.length>n;return e.createElement("div",{style:{maxWidth:420}},e.createElement(r,{tag:"controlled · live counter",label:"Mentor feedback",htmlFor:"ta-ctl",count:`${o.length} / ${n}`,countDanger:m},e.createElement(a,{id:"ta-ctl",value:o,onChange:p=>u(p.target.value),"aria-invalid":m||void 0,"aria-describedby":"ta-ctl-count"})))};return e.createElement(t,null)}},Q=["Playground","States","Sizes","AutoResize","Controlled"];var b,g,y,f,v;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(y=(g=l.parameters)==null?void 0:g.docs)==null?void 0:y.source},description:{story:"Every prop, live.",...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.description}}};var S,w,x,E,T;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      <Spec tag="rest" label="Why Scaler School of Technology?" htmlFor="ta-rest">
        <Textarea id="ta-rest" placeholder="Tell us in your own words. 200–1500 characters." />
      </Spec>
      <Spec tag="read-only · locked draft" label="Why Scaler School of Technology?" htmlFor="ta-ro">
        <Textarea id="ta-ro" readOnly defaultValue="Draft autosaved 4 Mar 2026, 11:42 PM. Reopen the application from Admissions → My Application to keep editing." />
      </Spec>
      <Spec tag="filled · counter opposite the label" label="Why Scaler School of Technology?" htmlFor="ta-filled" count="842 / 1500">
        <Textarea id="ta-filled" rows={7} defaultValue={SOP} aria-describedby="ta-filled-count" />
      </Spec>
      <Spec tag="disabled · after submission" label="Why Scaler School of Technology?" htmlFor="ta-dis">
        <Textarea id="ta-dis" rows={3} disabled defaultValue="Submitted 4 Mar 2026, 11:42 PM. Applications cannot be edited after submission." />
      </Spec>
      <Spec tag="invalid · below the minimum" label="Why Scaler School of Technology? *" htmlFor="ta-inv" count="148 / 1500" countDanger>
        <Textarea id="ta-inv" rows={3} aria-invalid aria-describedby="ta-inv-err ta-inv-count" defaultValue="I want to join because I like computers and I think this will be good for my career and I have always been interested in technology since childhood." />
        <FieldError id="ta-inv-err">At least 200 characters are required.</FieldError>
      </Spec>
      <Spec tag="invalid · over the limit" label="Mentor feedback — DSA Week 6 *" htmlFor="ta-over" count="1612 / 1500" countDanger>
        <Textarea id="ta-over" rows={3} aria-invalid aria-describedby="ta-over-err ta-over-count" defaultValue="Aarav's solution to the sliding-window problem is correct and his complexity analysis is sound, but the write-up spends four paragraphs restating the problem before it reaches the invariant." />
        <FieldError id="ta-over-err">112 characters over the 1500-character limit.</FieldError>
      </Spec>
    </Grid>
}`,...(x=(w=i.parameters)==null?void 0:w.docs)==null?void 0:x.source},description:{story:"The preview's state row: rest, filled, read-only, disabled, and the two invalid cases.",...(T=(E=i.parameters)==null?void 0:E.docs)==null?void 0:T.description}}};var k,F,I,z,V;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      {(['sm', 'md', 'lg'] as const).map(size => <Spec key={size} tag={size} label="Incident note" htmlFor={\`ta-\${size}\`}>
          <Textarea id={\`ta-\${size}\`} size={size} rows={3} defaultValue="Projector in Lab 2 failed at 10:05." />
        </Spec>)}
    </Grid>
}`,...(I=(F=s.parameters)==null?void 0:F.docs)==null?void 0:I.source},description:{story:"Type size follows Input's scale so a text field and a text area in one form match.",...(V=(z=s.parameters)==null?void 0:z.docs)==null?void 0:V.description}}};var W,A,M,D,P;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    autoResize: true,
    rows: 2,
    defaultValue: SOP
  }
}`,...(M=(A=c.parameters)==null?void 0:A.docs)==null?void 0:M.source},description:{story:"`autoResize` grows with the content (`field-sizing: content`); elsewhere it keeps `rows`.",...(P=(D=c.parameters)==null?void 0:D.docs)==null?void 0:P.description}}};var C,R,$,O,j;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const Demo = () => {
      const [text, setText] = React.useState('Short answer.');
      const max = 120;
      const over = text.length > max;
      return <div style={{
        maxWidth: 420
      }}>
          <Spec tag="controlled · live counter" label="Mentor feedback" htmlFor="ta-ctl" count={\`\${text.length} / \${max}\`} countDanger={over}>
            <Textarea id="ta-ctl" value={text} onChange={e => setText(e.target.value)} aria-invalid={over || undefined} aria-describedby="ta-ctl-count" />
          </Spec>
        </div>;
    };
    return <Demo />;
  }
}`,...($=(R=d.parameters)==null?void 0:R.docs)==null?void 0:$.source},description:{story:`Controlled: the counter is the caller's, and "over" is aria-invalid rather than a wall.`,...(j=(O=d.parameters)==null?void 0:O.docs)==null?void 0:j.description}}};export{c as AutoResize,d as Controlled,l as Playground,s as Sizes,i as States,Q as __namedExportsOrder,K as default};
