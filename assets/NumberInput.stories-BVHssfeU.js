import{r as e}from"./iframe-DXbzFobU.js";import{N as t}from"./NumberInput-BnP5nhOv.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-id-BpLVeQzg.js";import"./Input-C4LcK073.js";const Z={title:"Atoms/NumberInput",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["A bounded numeric quantity: a fee, a credit count, an attendance percentage. Not for","identifiers that merely look numeric (applicant ID, phone number).","",'A native `type="number"` with the native spinners hidden and two real stepper buttons with',"accessible names. `value` / `onValueChange` carry `number | null`. Steps are clamped to","`min` / `max` and rounded to the step’s precision; the − / + button disables at its bound;","↑ ↓ step, PageUp / PageDown step ten, Home / End jump to the bounds; the wheel never changes","a focused value. A typed value is clamped on blur unless `clampOnBlur={false}`.","","`className` and `size` go on the group; `id`, `aria-*`, `name` and the ref on the <input>.","Units (₹ / %) are the InputGroup molecule’s job; Indian digit grouping goes in help text."].join(`
`)}}},args:{"aria-label":"Credits this semester",defaultValue:18,min:12,max:24,step:1,size:"md",stepper:!0,decrementLabel:"Decrease credits",incrementLabel:"Increase credits"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},disabled:{control:"boolean"},readOnly:{control:"boolean"},"aria-invalid":{control:"boolean",name:"aria-invalid"}}},d=({children:a})=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:32,alignItems:"flex-start"}},a),r=({tag:a,children:c})=>e.createElement("div",{style:{display:"grid",gap:8,justifyItems:"start",alignContent:"start",minWidth:160}},e.createElement("span",{style:{font:"600 11px/1 var(--font-family-mono)",color:"var(--content-secondary)",textTransform:"uppercase"}},a),c),n={},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,e.createElement(r,{tag:"stepper · credits"},e.createElement(t,{"aria-label":"Credits",defaultValue:18,min:12,max:24,decrementLabel:"Decrease credits",incrementLabel:"Increase credits"})),e.createElement(r,{tag:"at maximum"},e.createElement(t,{"aria-label":"Credits",defaultValue:24,min:12,max:24})),e.createElement(r,{tag:"at minimum"},e.createElement(t,{"aria-label":"Credits",defaultValue:12,min:12,max:24})),e.createElement(r,{tag:"four figures · step 10"},e.createElement(t,{"aria-label":"Seats offered, Batch of 2029",defaultValue:1080,min:0,max:2e3,step:10,decrementLabel:"Decrease seats",incrementLabel:"Increase seats"})))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,e.createElement(r,{tag:"rest · empty"},e.createElement(t,{"aria-label":"Attendance percentage",min:0,max:100,placeholder:"0"})),e.createElement(r,{tag:"disabled"},e.createElement(t,{"aria-label":"Credits, disabled",defaultValue:18,min:12,max:24,disabled:!0})),e.createElement(r,{tag:"read-only"},e.createElement(t,{"aria-label":"Credits already earned",defaultValue:24,readOnly:!0})),e.createElement(r,{tag:"invalid · above max"},e.createElement(t,{"aria-label":"Credits this semester",defaultValue:30,min:12,max:24,step:2,clampOnBlur:!1,"aria-invalid":!0,"aria-describedby":"ni-invalid-err"}),e.createElement("p",{id:"ni-invalid-err",className:"text-sm text-danger-content"},"Maximum is 24 credits without a dean’s exception.")))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,["sm","md","lg"].map(a=>e.createElement(r,{key:a,tag:a},e.createElement(t,{"aria-label":`Credits, ${a}`,size:a,defaultValue:18,min:12,max:24,step:2}))))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,["sm","md","lg"].map(a=>e.createElement(r,{key:a,tag:`bare · ${a}`},e.createElement(t,{"aria-label":`Credits, ${a}`,stepper:!1,size:a,defaultValue:18,min:12,max:24,step:2,className:"w-40"}))),e.createElement(r,{tag:"bare · invalid"},e.createElement(t,{"aria-label":"Credits",stepper:!1,defaultValue:30,max:24,clampOnBlur:!1,"aria-invalid":!0,className:"w-40"})))},o={parameters:{controls:{disable:!0}},render:()=>{const a=()=>{const[c,T]=e.useState(75);return e.createElement(d,null,e.createElement(r,{tag:`controlled · value = ${String(c)}`},e.createElement(t,{"aria-label":"Minimum attendance (%)",value:c,onValueChange:T,min:0,max:100,step:5})),e.createElement(r,{tag:"uncontrolled · defaultValue = 18"},e.createElement(t,{"aria-label":"Credits",defaultValue:18,min:12,max:24})))};return e.createElement(a,null)}},ee=["Playground","Stepper","States","Sizes","WithoutStepper","ControlledAndUncontrolled"];var p,u,b,g,f;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(b=(u=n.parameters)==null?void 0:u.docs)==null?void 0:b.source},description:{story:"Every prop, live.",...(f=(g=n.parameters)==null?void 0:g.docs)==null?void 0:f.description}}};var x,S,y,h,E;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec tag="stepper · credits">
        <NumberInput aria-label="Credits" defaultValue={18} min={12} max={24} decrementLabel="Decrease credits" incrementLabel="Increase credits" />
      </Spec>
      <Spec tag="at maximum">
        <NumberInput aria-label="Credits" defaultValue={24} min={12} max={24} />
      </Spec>
      <Spec tag="at minimum">
        <NumberInput aria-label="Credits" defaultValue={12} min={12} max={24} />
      </Spec>
      <Spec tag="four figures · step 10">
        <NumberInput aria-label="Seats offered, Batch of 2029" defaultValue={1080} min={0} max={2000} step={10} decrementLabel="Decrease seats" incrementLabel="Increase seats" />
      </Spec>
    </Row>
}`,...(y=(S=s.parameters)==null?void 0:S.docs)==null?void 0:y.source},description:{story:"The stepper, at rest, at maximum (+ disabled), at minimum (− disabled), and four figures at the same width.",...(E=(h=s.parameters)==null?void 0:h.docs)==null?void 0:E.description}}};var v,V,C,I,w;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec tag="rest · empty">
        <NumberInput aria-label="Attendance percentage" min={0} max={100} placeholder="0" />
      </Spec>
      <Spec tag="disabled">
        <NumberInput aria-label="Credits, disabled" defaultValue={18} min={12} max={24} disabled />
      </Spec>
      <Spec tag="read-only">
        <NumberInput aria-label="Credits already earned" defaultValue={24} readOnly />
      </Spec>
      <Spec tag="invalid · above max">
        <NumberInput aria-label="Credits this semester" defaultValue={30} min={12} max={24} step={2} clampOnBlur={false} aria-invalid aria-describedby="ni-invalid-err" />
        <p id="ni-invalid-err" className="text-sm text-danger-content">
          Maximum is 24 credits without a dean’s exception.
        </p>
      </Spec>
    </Row>
}`,...(C=(V=l.parameters)==null?void 0:V.docs)==null?void 0:C.source},description:{story:"Rest (empty), disabled, read-only, and invalid above max (clampOnBlur off, so the error can point at it).",...(w=(I=l.parameters)==null?void 0:I.docs)==null?void 0:w.description}}};var N,B,R,z,D;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {(['sm', 'md', 'lg'] as const).map(size => <Spec key={size} tag={size}>
          <NumberInput aria-label={\`Credits, \${size}\`} size={size} defaultValue={18} min={12} max={24} step={2} />
        </Spec>)}
    </Row>
}`,...(R=(B=i.parameters)==null?void 0:B.docs)==null?void 0:R.source},description:{story:"32 / 40 / 48px; the step buttons stay square at the field’s own height.",...(D=(z=i.parameters)==null?void 0:z.docs)==null?void 0:D.description}}};var L,O,A,$,k;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {(['sm', 'md', 'lg'] as const).map(size => <Spec key={size} tag={\`bare · \${size}\`}>
          <NumberInput aria-label={\`Credits, \${size}\`} stepper={false} size={size} defaultValue={18} min={12} max={24} step={2} className="w-40" />
        </Spec>)}
      <Spec tag="bare · invalid">
        <NumberInput aria-label="Credits" stepper={false} defaultValue={30} max={24} clampOnBlur={false} aria-invalid className="w-40" />
      </Spec>
    </Row>
}`,...(A=(O=m.parameters)==null?void 0:O.docs)==null?void 0:A.source},description:{story:"`stepper={false}`: a bare field in the Input recipe. Keyboard stepping and clamping still apply.",...(k=($=m.parameters)==null?void 0:$.docs)==null?void 0:k.description}}};var j,M,P,U,W;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const Demo = () => {
      const [value, setValue] = React.useState<number | null>(75);
      return <Row>
          <Spec tag={\`controlled · value = \${String(value)}\`}>
            <NumberInput aria-label="Minimum attendance (%)" value={value} onValueChange={setValue} min={0} max={100} step={5} />
          </Spec>
          <Spec tag="uncontrolled · defaultValue = 18">
            <NumberInput aria-label="Credits" defaultValue={18} min={12} max={24} />
          </Spec>
        </Row>;
    };
    return <Demo />;
  }
}`,...(P=(M=o.parameters)==null?void 0:M.docs)==null?void 0:P.source},description:{story:"Controlled (`value` / `onValueChange`) beside uncontrolled (`defaultValue`).",...(W=(U=o.parameters)==null?void 0:U.docs)==null?void 0:W.description}}};export{o as ControlledAndUncontrolled,n as Playground,i as Sizes,l as States,s as Stepper,m as WithoutStepper,ee as __namedExportsOrder,Z as default};
