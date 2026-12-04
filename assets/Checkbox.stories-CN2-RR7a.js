import{r as e}from"./iframe-DXbzFobU.js";import{C as t}from"./Checkbox-DZaYh9i7.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-Df4SqoBz.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./index-hXZ0xJ5K.js";import"./cn-HysEarNk.js";const te={title:"Atoms/Checkbox",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["A binary opt-in toggled independently of its siblings. Several may be chosen at once;","exactly-one is **RadioGroup**, and a setting that applies immediately is **Switch**.","","The atom is the box. The label is a `<label htmlFor>` with the text **inside** it, so the","whole row is a hit target; a description is referenced with `aria-describedby`.",'Invalid is `aria-invalid`. `checked="indeterminate"` announces as mixed.',"","Hover and pressed are live: point at and press the boxes below."].join(`
`)}}},args:{"aria-label":"Send me placement updates"}},a=({label:i,children:r})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},i),r),O=({children:i})=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},i);function n({id:i,children:r,disabled:l,...o}){return e.createElement("span",{className:"inline-flex items-start gap-2 text-base text-content"},e.createElement(t,{id:i,disabled:l,className:"mt-0.5",...o}),e.createElement("label",{htmlFor:i,className:l?"cursor-not-allowed text-content-disabled":"cursor-pointer"},r))}const m={argTypes:{name:{control:!1,description:"Only rendered (as a hidden native input) inside a <form> — invisible in this Playground."}}},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(O,null,e.createElement(a,{label:"unchecked"},e.createElement(n,{id:"cb-1"},"Send me placement updates")),e.createElement(a,{label:"checked"},e.createElement(n,{id:"cb-2",defaultChecked:!0},"I confirm my Class 12 marksheet is accurate")),e.createElement(a,{label:"indeterminate"},e.createElement(n,{id:"cb-3",checked:"indeterminate"},"All 12 modules selected")),e.createElement(a,{label:"disabled"},e.createElement(n,{id:"cb-4",disabled:!0},"Defer to the next intake")),e.createElement(a,{label:"disabled + checked"},e.createElement(n,{id:"cb-5",disabled:!0,defaultChecked:!0},"Bengaluru campus (locked by ops)")))},b={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid max-w-xl gap-2"},e.createElement(n,{id:"cb-inv","aria-invalid":!0,"aria-describedby":"cb-inv-err",required:!0},"I accept the Scaler School of Technology scholarship terms"," ",e.createElement("span",{className:"text-danger-content"},"*")),e.createElement("p",{id:"cb-inv-err",className:"m-0 text-sm text-danger-content"},"You must accept the terms before the 14 Mar 2026 deadline."))},h={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid max-w-2xl gap-2"},e.createElement(n,{id:"cb-desc",defaultChecked:!0,"aria-describedby":"cb-desc-help"},"Share my capstone repository with hiring partners"),e.createElement("p",{id:"cb-desc-help",className:"m-0 text-sm text-content-secondary"},"Recruiters taking part in the Batch of 2029 placement drive will see your capstone README, commit history and demo video. You can withdraw this at any time from Profile → Privacy."))},d={parameters:{controls:{disable:!0}},render:function(){const r=["DSA","System design","Web development"],[l,o]=e.useState(["DSA"]),q=l.length===r.length?!0:l.length?"indeterminate":!1;return e.createElement("div",{className:"grid gap-2"},e.createElement(n,{id:"cb-all",checked:q,onCheckedChange:c=>o(c===!0?r:[])},"All modules (",l.length," of ",r.length,")"),e.createElement("div",{className:"grid gap-2 pl-6"},r.map(c=>e.createElement(n,{key:c,id:`cb-${c}`,checked:l.includes(c),onCheckedChange:F=>o(u=>F===!0?[...u,c]:u.filter(_=>_!==c))},c))))}},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(O,null,e.createElement(a,{label:"rest"},e.createElement(t,{"aria-label":"rest"})),e.createElement(a,{label:"checked"},e.createElement(t,{"aria-label":"checked",defaultChecked:!0})),e.createElement(a,{label:"indeterminate"},e.createElement(t,{"aria-label":"indeterminate",checked:"indeterminate"})),e.createElement(a,{label:"invalid"},e.createElement(t,{"aria-label":"invalid","aria-invalid":!0})),e.createElement(a,{label:"invalid + checked"},e.createElement(t,{"aria-label":"invalid checked","aria-invalid":!0,defaultChecked:!0})),e.createElement(a,{label:"disabled"},e.createElement(t,{"aria-label":"disabled",disabled:!0})),e.createElement(a,{label:"disabled + checked"},e.createElement(t,{"aria-label":"disabled checked",disabled:!0,defaultChecked:!0})),e.createElement(a,{label:"disabled + indeterminate"},e.createElement(t,{"aria-label":"disabled indeterminate",disabled:!0,checked:"indeterminate"})))},ne=["Playground","States","Invalid","WithDescription","Controlled","Matrix"];var k,g,v;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  argTypes: {
    // Radix only renders the hidden "bubble" input that carries \`name\` when
    // the control sits inside a <form>. This Playground has none, so
    // changing \`name\` has nothing to attach to — it is correct, not broken.
    name: {
      control: false,
      description: 'Only rendered (as a hidden native input) inside a <form> — invisible in this Playground.'
    }
  }
}`,...(v=(g=m.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var S,x,f;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      <Spec label="unchecked">
        <Row id="cb-1">Send me placement updates</Row>
      </Spec>
      <Spec label="checked">
        <Row id="cb-2" defaultChecked>
          I confirm my Class 12 marksheet is accurate
        </Row>
      </Spec>
      <Spec label="indeterminate">
        <Row id="cb-3" checked="indeterminate">
          All 12 modules selected
        </Row>
      </Spec>
      <Spec label="disabled">
        <Row id="cb-4" disabled>
          Defer to the next intake
        </Row>
      </Spec>
      <Spec label="disabled + checked">
        <Row id="cb-5" disabled defaultChecked>
          Bengaluru campus (locked by ops)
        </Row>
      </Spec>
    </Grid>
}`,...(f=(x=p.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var E,y,w;b.parameters={...b.parameters,docs:{...(E=b.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-xl gap-2">
      <Row id="cb-inv" aria-invalid aria-describedby="cb-inv-err" required>
        I accept the Scaler School of Technology scholarship terms{' '}
        <span className="text-danger-content">*</span>
      </Row>
      <p id="cb-inv-err" className="m-0 text-sm text-danger-content">
        You must accept the terms before the 14 Mar 2026 deadline.
      </p>
    </div>
}`,...(w=(y=b.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var C,R,N;h.parameters={...h.parameters,docs:{...(C=h.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-2xl gap-2">
      <Row id="cb-desc" defaultChecked aria-describedby="cb-desc-help">
        Share my capstone repository with hiring partners
      </Row>
      <p id="cb-desc-help" className="m-0 text-sm text-content-secondary">
        Recruiters taking part in the Batch of 2029 placement drive will see your capstone README,
        commit history and demo video. You can withdraw this at any time from Profile → Privacy.
      </p>
    </div>
}`,...(N=(R=h.parameters)==null?void 0:R.docs)==null?void 0:N.source}}};var P,A,D,I,T;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function ControlledStory() {
    const modules = ['DSA', 'System design', 'Web development'];
    const [picked, setPicked] = React.useState<string[]>(['DSA']);
    const all = picked.length === modules.length ? true : picked.length ? 'indeterminate' : false;
    return <div className="grid gap-2">
        <Row id="cb-all" checked={all} onCheckedChange={v => setPicked(v === true ? modules : [])}>
          All modules ({picked.length} of {modules.length})
        </Row>
        <div className="grid gap-2 pl-6">
          {modules.map(m => <Row key={m} id={\`cb-\${m}\`} checked={picked.includes(m)} onCheckedChange={v => setPicked(p => v === true ? [...p, m] : p.filter(x => x !== m))}>
              {m}
            </Row>)}
        </div>
      </div>;
  }
}`,...(D=(A=d.parameters)==null?void 0:A.docs)==null?void 0:D.source},description:{story:'Controlled: the parent owns the value, including the tri-state "select all".',...(T=(I=d.parameters)==null?void 0:I.docs)==null?void 0:T.description}}};var G,M,B,W,Y;s.parameters={...s.parameters,docs:{...(G=s.parameters)==null?void 0:G.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      <Spec label="rest">
        <Checkbox aria-label="rest" />
      </Spec>
      <Spec label="checked">
        <Checkbox aria-label="checked" defaultChecked />
      </Spec>
      <Spec label="indeterminate">
        <Checkbox aria-label="indeterminate" checked="indeterminate" />
      </Spec>
      <Spec label="invalid">
        <Checkbox aria-label="invalid" aria-invalid />
      </Spec>
      <Spec label="invalid + checked">
        <Checkbox aria-label="invalid checked" aria-invalid defaultChecked />
      </Spec>
      <Spec label="disabled">
        <Checkbox aria-label="disabled" disabled />
      </Spec>
      <Spec label="disabled + checked">
        <Checkbox aria-label="disabled checked" disabled defaultChecked />
      </Spec>
      <Spec label="disabled + indeterminate">
        <Checkbox aria-label="disabled indeterminate" disabled checked="indeterminate" />
      </Spec>
    </Grid>
}`,...(B=(M=s.parameters)==null?void 0:M.docs)==null?void 0:B.source},description:{story:"Review artifact: flip brand and theme in the toolbar.",...(Y=(W=s.parameters)==null?void 0:W.docs)==null?void 0:Y.description}}};export{d as Controlled,b as Invalid,s as Matrix,m as Playground,p as States,h as WithDescription,ne as __namedExportsOrder,te as default};
