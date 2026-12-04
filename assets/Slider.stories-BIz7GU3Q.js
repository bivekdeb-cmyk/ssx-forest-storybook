import{r as e}from"./iframe-DXbzFobU.js";import{S as t}from"./Slider-Djjeqi2z.js";import"./preload-helper-Dp1pzeXC.js";import"./index-PSDHuchY.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-DpMICyTS.js";import"./index-DBs_2VGA.js";import"./index-hXZ0xJ5K.js";import"./index-BGvnaNgq.js";import"./cn-HysEarNk.js";const Y={title:"Atoms/Slider",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["An approximate value on a continuous range. A precise figure is a NumberInput.","",'Radix thumbs are `<span role="slider">`, so a `<label htmlFor>` cannot name them: use',"`aria-labelledby` (forwarded to every thumb), `aria-label` (single thumb), or","`thumbLabels` (one per thumb; required in spirit for a range). `getAriaValueText` gives","the spoken value; `tooltip` + `formatValue` the value bubble."].join(`
`)}}},args:{"aria-label":"Weekly study hours",max:60,defaultValue:[30]},decorators:[a=>e.createElement("div",{className:"max-w-2xl"},a())]},s=({label:a,children:l})=>e.createElement("div",{className:"grid gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},a),l);function m({id:a,label:l,initial:r,...n}){const[b,F]=e.useState([r]);return e.createElement("div",{className:"grid gap-2"},e.createElement("div",{className:"flex items-baseline justify-between gap-4"},e.createElement("span",{id:a,className:"text-sm font-semibold text-content"},l),e.createElement("span",{className:"text-sm text-content-secondary tabular-nums"},b[0]," / 60")),e.createElement(t,{"aria-labelledby":a,max:60,value:b,onValueChange:F,...n}))}const o={},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-6"},e.createElement(s,{label:"rest · minimum · empty track"},e.createElement(m,{id:"sl-min",label:"Weekly study hours",initial:0})),e.createElement(s,{label:"mid value · half-filled track"},e.createElement(m,{id:"sl-mid",label:"Weekly study hours",initial:30})),e.createElement(s,{label:"maximum · full track"},e.createElement(m,{id:"sl-max",label:"Weekly study hours",initial:60})),e.createElement(s,{label:"disabled"},e.createElement(m,{id:"sl-dis",label:"Weekly study hours (set by your mentor)",initial:22,disabled:!0})))},i={parameters:{controls:{disable:!0}},render:function(){const[l,r]=e.useState([24]);return e.createElement("div",{className:"grid gap-2"},e.createElement("span",{id:"sl-live",className:"text-sm font-semibold text-content"},"Weekly study hours you can commit to"),e.createElement(t,{"aria-labelledby":"sl-live","aria-describedby":"sl-live-help",max:60,value:l,onValueChange:r,getAriaValueText:n=>`${n} hours per week`}),e.createElement("p",{id:"sl-live-help",className:"m-0 text-sm text-content-secondary"},e.createElement("span",{className:"tabular-nums"},l[0])," hours per week — the Batch of 2029 median is"," ",e.createElement("span",{className:"tabular-nums"},"31"),"."))}},d={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-8"},e.createElement(s,{label:"tooltip held open (always)"},e.createElement(t,{"aria-label":"Weekly study hours",max:60,step:2,defaultValue:[16],tooltip:"always",formatValue:a=>`${a} h`,getAriaValueText:a=>`${a} hours`}),e.createElement("div",{className:"flex justify-between text-xs text-content-secondary tabular-nums"},e.createElement("span",null,"0"),e.createElement("span",null,"60"))),e.createElement(s,{label:"tooltip on hover, focus or drag (interaction)"},e.createElement(t,{"aria-label":"Weekly study hours",max:60,step:2,defaultValue:[44],tooltip:"interaction",formatValue:a=>`${a} h`,getAriaValueText:a=>`${a} hours`}),e.createElement("div",{className:"flex justify-between text-xs text-content-secondary tabular-nums"},e.createElement("span",null,"0"),e.createElement("span",null,"60"))))},c={parameters:{controls:{disable:!0}},render:function(){const[l,r]=e.useState([3,9]);return e.createElement("div",{className:"grid gap-8"},e.createElement("div",{className:"grid gap-2"},e.createElement("div",{className:"flex items-baseline justify-between"},e.createElement("span",{className:"text-sm font-semibold text-content"},"Annual fee range (₹ lakh)"),e.createElement("span",{className:"text-sm text-content-secondary tabular-nums"},"₹",l[0],"L – ₹",l[1],"L")),e.createElement(t,{thumbLabels:["Minimum annual fee, in lakh","Maximum annual fee, in lakh"],max:12,value:l,onValueChange:r,tooltip:"always",formatValue:n=>`₹${n}L`,getAriaValueText:n=>`₹${n} lakh`}),e.createElement("div",{className:"flex justify-between text-xs text-content-secondary tabular-nums"},e.createElement("span",null,"₹0"),e.createElement("span",null,"₹12L"))),e.createElement("div",{className:"grid gap-2"},e.createElement("div",{className:"flex items-baseline justify-between"},e.createElement("span",{className:"text-sm font-semibold text-content"},"Monthly stipend band (₹ thousand)")),e.createElement(t,{thumbLabels:["Minimum monthly stipend, in thousand rupees","Maximum monthly stipend, in thousand rupees"],max:120,defaultValue:[60,62],minStepsBetweenThumbs:1,tooltip:"always",formatValue:n=>`₹${n}k`}),e.createElement("div",{className:"flex justify-between text-xs text-content-secondary tabular-nums"},e.createElement("span",null,"₹0"),e.createElement("span",null,"₹120k"))))}},p={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-6"},e.createElement(t,{"aria-label":"empty",max:60,defaultValue:[0]}),e.createElement(t,{"aria-label":"half",max:60,defaultValue:[30]}),e.createElement(t,{"aria-label":"full",max:60,defaultValue:[60]}),e.createElement(t,{"aria-label":"disabled",max:60,defaultValue:[22],disabled:!0}),e.createElement(t,{thumbLabels:["Min","Max"],max:12,defaultValue:[3,9],tooltip:"always"}))},Z=["Playground","States","LiveReadout","ValueTooltip","Range","Matrix"];var x,y,f;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:"{}",...(f=(y=o.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var v,h,g;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-6">
      <Spec label="rest · minimum · empty track">
        <Field id="sl-min" label="Weekly study hours" initial={0} />
      </Spec>
      <Spec label="mid value · half-filled track">
        <Field id="sl-mid" label="Weekly study hours" initial={30} />
      </Spec>
      <Spec label="maximum · full track">
        <Field id="sl-max" label="Weekly study hours" initial={60} />
      </Spec>
      <Spec label="disabled">
        <Field id="sl-dis" label="Weekly study hours (set by your mentor)" initial={22} disabled />
      </Spec>
    </div>
}`,...(g=(h=u.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var E,N,V,S,k;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function LiveStory() {
    const [v, setV] = React.useState([24]);
    return <div className="grid gap-2">
        <span id="sl-live" className="text-sm font-semibold text-content">
          Weekly study hours you can commit to
        </span>
        <Slider aria-labelledby="sl-live" aria-describedby="sl-live-help" max={60} value={v} onValueChange={setV} getAriaValueText={n => \`\${n} hours per week\`} />
        <p id="sl-live-help" className="m-0 text-sm text-content-secondary">
          <span className="tabular-nums">{v[0]}</span> hours per week — the Batch of 2029 median is{' '}
          <span className="tabular-nums">31</span>.
        </p>
      </div>;
  }
}`,...(V=(N=i.parameters)==null?void 0:N.docs)==null?void 0:V.source},description:{story:"Live readout, and a description via aria-describedby.",...(k=(S=i.parameters)==null?void 0:S.docs)==null?void 0:k.description}}};var w,L,B;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-8">
      <Spec label="tooltip held open (always)">
        <Slider aria-label="Weekly study hours" max={60} step={2} defaultValue={[16]} tooltip="always" formatValue={v => \`\${v} h\`} getAriaValueText={v => \`\${v} hours\`} />
        <div className="flex justify-between text-xs text-content-secondary tabular-nums"><span>0</span><span>60</span></div>
      </Spec>
      <Spec label="tooltip on hover, focus or drag (interaction)">
        <Slider aria-label="Weekly study hours" max={60} step={2} defaultValue={[44]} tooltip="interaction" formatValue={v => \`\${v} h\`} getAriaValueText={v => \`\${v} hours\`} />
        <div className="flex justify-between text-xs text-content-secondary tabular-nums"><span>0</span><span>60</span></div>
      </Spec>
    </div>
}`,...(B=(L=d.parameters)==null?void 0:L.docs)==null?void 0:B.source}}};var M,$,W;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function RangeStory() {
    const [fee, setFee] = React.useState([3, 9]);
    return <div className="grid gap-8">
        <div className="grid gap-2">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-content">Annual fee range (₹ lakh)</span>
            <span className="text-sm text-content-secondary tabular-nums">₹{fee[0]}L – ₹{fee[1]}L</span>
          </div>
          <Slider thumbLabels={['Minimum annual fee, in lakh', 'Maximum annual fee, in lakh']} max={12} value={fee} onValueChange={setFee} tooltip="always" formatValue={v => \`₹\${v}L\`} getAriaValueText={v => \`₹\${v} lakh\`} />
          <div className="flex justify-between text-xs text-content-secondary tabular-nums"><span>₹0</span><span>₹12L</span></div>
        </div>
        <div className="grid gap-2">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-content">Monthly stipend band (₹ thousand)</span>
          </div>
          <Slider thumbLabels={['Minimum monthly stipend, in thousand rupees', 'Maximum monthly stipend, in thousand rupees']} max={120} defaultValue={[60, 62]} minStepsBetweenThumbs={1} tooltip="always" formatValue={v => \`₹\${v}k\`} />
          <div className="flex justify-between text-xs text-content-secondary tabular-nums"><span>₹0</span><span>₹120k</span></div>
        </div>
      </div>;
  }
}`,...(W=($=c.parameters)==null?void 0:$.docs)==null?void 0:W.source}}};var j,A,T;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-6">
      <Slider aria-label="empty" max={60} defaultValue={[0]} />
      <Slider aria-label="half" max={60} defaultValue={[30]} />
      <Slider aria-label="full" max={60} defaultValue={[60]} />
      <Slider aria-label="disabled" max={60} defaultValue={[22]} disabled />
      <Slider thumbLabels={['Min', 'Max']} max={12} defaultValue={[3, 9]} tooltip="always" />
    </div>
}`,...(T=(A=p.parameters)==null?void 0:A.docs)==null?void 0:T.source}}};export{i as LiveReadout,p as Matrix,o as Playground,c as Range,u as States,d as ValueTooltip,Z as __namedExportsOrder,Y as default};
