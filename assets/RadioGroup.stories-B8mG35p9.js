import{r as e}from"./iframe-DXbzFobU.js";import{R as l,a as r}from"./RadioGroup-66R_eAdl.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-hXZ0xJ5K.js";import"./index-CI2-t_Le.js";import"./index-BGvnaNgq.js";import"./index-M2RG5F6j.js";import"./index-qTS608xz.js";import"./index-BrxRfeP6.js";import"./index-gHuZECcj.js";import"./index-DpMICyTS.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./cn-HysEarNk.js";const ce={title:"Atoms/RadioGroup",component:r,subcomponents:{RadioGroupItem:l},tags:["autodocs"],parameters:{docs:{description:{component:["Exactly one choice from a small, mutually exclusive set. Past about seven options use","**Select**. There is no lone radio: a single radio cannot be unselected.","","Name the group with `aria-label`, `aria-labelledby` or a `fieldset`/`legend`. Arrow keys","move and select inside the group; Tab leaves it. Invalid on the group restyles every item."].join(`
`)}}}},n=({label:a,children:s})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},a),s);function t({id:a,value:s,disabled:i,children:_,...j}){return e.createElement("span",{className:"inline-flex items-start gap-2 text-base text-content"},e.createElement(l,{id:a,value:s,disabled:i,className:"mt-0.5",...j}),e.createElement("label",{htmlFor:a,className:i?"cursor-not-allowed text-content-disabled":"cursor-pointer"},_))}const f=a=>e.createElement(r,{...a},e.createElement(t,{id:`${a.id}-blr`,value:"bengaluru"},"Bengaluru — Electronic City residential campus"),e.createElement(t,{id:`${a.id}-pune`,value:"pune"},"Pune"),e.createElement(t,{id:`${a.id}-online`,value:"online",disabled:!0},"Online-only (not offered for the 4-year UG programme)")),d={args:{"aria-label":"Preferred campus",defaultValue:"bengaluru",id:"rg-play"},argTypes:{name:{control:!1,description:"Only rendered (as a hidden native input) inside a <form> — invisible in this Playground."}},render:a=>e.createElement(f,{key:a.defaultValue,...a})},o={parameters:{controls:{disable:!0}},render:()=>e.createElement("fieldset",{className:"m-0 grid gap-4 border-0 p-0"},e.createElement("legend",{className:"mb-4 p-0 text-md font-semibold text-content"},"Preferred campus"),e.createElement(f,{id:"rg-group",defaultValue:"bengaluru"}))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(n,{label:"unselected"},e.createElement(r,{"aria-label":"unselected"},e.createElement(t,{id:"rs-1",value:"pune"},"Pune"))),e.createElement(n,{label:"selected"},e.createElement(r,{"aria-label":"selected",defaultValue:"blr"},e.createElement(t,{id:"rs-2",value:"blr"},"Bengaluru"))),e.createElement(n,{label:"disabled"},e.createElement(r,{"aria-label":"disabled"},e.createElement(t,{id:"rs-3",value:"online",disabled:!0},"Online"))),e.createElement(n,{label:"disabled + selected"},e.createElement(r,{"aria-label":"disabled selected",defaultValue:"blr",disabled:!0},e.createElement(t,{id:"rs-4",value:"blr",disabled:!0},"Bengaluru"))))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-2"},e.createElement(r,{"aria-label":"Fee plan","aria-invalid":!0,"aria-describedby":"rg-err"},e.createElement(t,{id:"rg-isa",value:"isa"},"Income Share Agreement"),e.createElement(t,{id:"rg-upfront",value:"upfront"},"Pay upfront")),e.createElement("p",{id:"rg-err",className:"m-0 text-sm text-danger-content"},"Choose a fee plan to continue."))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(r,{"aria-label":"Fee plan",defaultValue:"isa",className:"max-w-2xl"},e.createElement("div",{className:"grid gap-2"},e.createElement(t,{id:"rg-d-isa",value:"isa","aria-describedby":"rg-d-help"},"Income Share Agreement"),e.createElement("p",{id:"rg-d-help",className:"m-0 text-sm text-content-secondary"},"Pay ₹0 upfront. 15% of monthly CTC for 36 months, capped at ₹19,50,000, starting only once you earn above ₹8,00,000 per annum.")))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(f,{id:"rg-h","aria-label":"Preferred campus",orientation:"horizontal",defaultValue:"pune"})},b={parameters:{controls:{disable:!0}},render:function(){const[s,i]=e.useState("pune");return e.createElement("div",{className:"grid gap-3"},e.createElement(f,{id:"rg-c","aria-label":"Preferred campus",value:s,onValueChange:i}),e.createElement("p",{className:"m-0 text-sm text-content-secondary"},"Selected: ",e.createElement("strong",{className:"text-content"},s)))}},g={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(n,{label:"rest"},e.createElement(r,{"aria-label":"rest"},e.createElement(l,{value:"a","aria-label":"rest"}))),e.createElement(n,{label:"selected"},e.createElement(r,{"aria-label":"selected",defaultValue:"a"},e.createElement(l,{value:"a","aria-label":"selected"}))),e.createElement(n,{label:"invalid"},e.createElement(r,{"aria-label":"invalid","aria-invalid":!0},e.createElement(l,{value:"a","aria-label":"invalid"}))),e.createElement(n,{label:"disabled"},e.createElement(r,{"aria-label":"disabled"},e.createElement(l,{value:"a","aria-label":"disabled",disabled:!0}))),e.createElement(n,{label:"disabled + selected"},e.createElement(r,{"aria-label":"disabled selected",defaultValue:"a",disabled:!0},e.createElement(l,{value:"a","aria-label":"disabled selected"}))))},ue=["Playground","Group","States","Invalid","WithDescription","Horizontal","Controlled","Matrix"];var v,E,x;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Preferred campus',
    defaultValue: 'bengaluru',
    id: 'rg-play'
  },
  argTypes: {
    // Radix only renders the hidden "bubble" input that carries \`name\` when
    // the group sits inside a <form>. This Playground has none, so changing
    // \`name\` has nothing to attach to — it is correct, not broken.
    name: {
      control: false,
      description: 'Only rendered (as a hidden native input) inside a <form> — invisible in this Playground.'
    }
  },
  // \`defaultValue\` seeds Radix's uncontrolled state only at mount, so
  // Controls changing it after the fact does nothing without a remount.
  render: args => <Campus key={args.defaultValue} {...args} />
}`,...(x=(E=d.parameters)==null?void 0:E.docs)==null?void 0:x.source}}};var h,y,S,R,G;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <fieldset className="m-0 grid gap-4 border-0 p-0">
      <legend className="mb-4 p-0 text-md font-semibold text-content">Preferred campus</legend>
      <Campus id="rg-group" defaultValue="bengaluru" />
    </fieldset>
}`,...(S=(y=o.parameters)==null?void 0:y.docs)==null?void 0:S.source},description:{story:"The HTML's group: fieldset + legend gives the group its name.",...(G=(R=o.parameters)==null?void 0:R.docs)==null?void 0:G.description}}};var N,V,O;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="unselected">
        <RadioGroup aria-label="unselected">
          <Option id="rs-1" value="pune">Pune</Option>
        </RadioGroup>
      </Spec>
      <Spec label="selected">
        <RadioGroup aria-label="selected" defaultValue="blr">
          <Option id="rs-2" value="blr">Bengaluru</Option>
        </RadioGroup>
      </Spec>
      <Spec label="disabled">
        <RadioGroup aria-label="disabled">
          <Option id="rs-3" value="online" disabled>Online</Option>
        </RadioGroup>
      </Spec>
      <Spec label="disabled + selected">
        <RadioGroup aria-label="disabled selected" defaultValue="blr" disabled>
          <Option id="rs-4" value="blr" disabled>Bengaluru</Option>
        </RadioGroup>
      </Spec>
    </div>
}`,...(O=(V=c.parameters)==null?void 0:V.docs)==null?void 0:O.source}}};var P,C,I;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-2">
      <RadioGroup aria-label="Fee plan" aria-invalid aria-describedby="rg-err">
        <Option id="rg-isa" value="isa">Income Share Agreement</Option>
        <Option id="rg-upfront" value="upfront">Pay upfront</Option>
      </RadioGroup>
      <p id="rg-err" className="m-0 text-sm text-danger-content">
        Choose a fee plan to continue.
      </p>
    </div>
}`,...(I=(C=u.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var w,T,B;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <RadioGroup aria-label="Fee plan" defaultValue="isa" className="max-w-2xl">
      <div className="grid gap-2">
        <Option id="rg-d-isa" value="isa" aria-describedby="rg-d-help">
          Income Share Agreement
        </Option>
        <p id="rg-d-help" className="m-0 text-sm text-content-secondary">
          Pay ₹0 upfront. 15% of monthly CTC for 36 months, capped at ₹19,50,000, starting only once
          you earn above ₹8,00,000 per annum.
        </p>
      </div>
    </RadioGroup>
}`,...(B=(T=m.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var A,F,k;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Campus id="rg-h" aria-label="Preferred campus" orientation="horizontal" defaultValue="pune" />
}`,...(k=(F=p.parameters)==null?void 0:F.docs)==null?void 0:k.source}}};var z,H,M;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function ControlledStory() {
    const [value, setValue] = React.useState('pune');
    return <div className="grid gap-3">
        <Campus id="rg-c" aria-label="Preferred campus" value={value} onValueChange={setValue} />
        <p className="m-0 text-sm text-content-secondary">
          Selected: <strong className="text-content">{value}</strong>
        </p>
      </div>;
  }
}`,...(M=(H=b.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};var $,D,W;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="rest">
        <RadioGroup aria-label="rest"><RadioGroupItem value="a" aria-label="rest" /></RadioGroup>
      </Spec>
      <Spec label="selected">
        <RadioGroup aria-label="selected" defaultValue="a"><RadioGroupItem value="a" aria-label="selected" /></RadioGroup>
      </Spec>
      <Spec label="invalid">
        <RadioGroup aria-label="invalid" aria-invalid><RadioGroupItem value="a" aria-label="invalid" /></RadioGroup>
      </Spec>
      <Spec label="disabled">
        <RadioGroup aria-label="disabled"><RadioGroupItem value="a" aria-label="disabled" disabled /></RadioGroup>
      </Spec>
      <Spec label="disabled + selected">
        <RadioGroup aria-label="disabled selected" defaultValue="a" disabled><RadioGroupItem value="a" aria-label="disabled selected" /></RadioGroup>
      </Spec>
    </div>
}`,...(W=(D=g.parameters)==null?void 0:D.docs)==null?void 0:W.source}}};export{b as Controlled,o as Group,p as Horizontal,u as Invalid,g as Matrix,d as Playground,c as States,m as WithDescription,ue as __namedExportsOrder,ce as default};
