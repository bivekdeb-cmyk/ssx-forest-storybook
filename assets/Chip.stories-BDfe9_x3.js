import{r as e}from"./iframe-DXbzFobU.js";import{m as r}from"./Buildings.es-D3IBjFS7.js";import{C as a}from"./Chip-CNXO2Nb_.js";import{B as Q}from"./Badge-P2GY3A_H.js";import{e as M,c as D}from"./Avatar-DlQJZQDM.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-p7OWzCq2.js";import"./index-Df4SqoBz.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./index-BtJw9XcP.js";import"./index-BrxRfeP6.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";const{useArgs:$}=__STORYBOOK_MODULE_PREVIEW_API__,pe={title:"Molecules/Chip",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A compact control the user **operates**: a filter, an applied value, a choice. Chip vs Badge:","a Chip is interactive, a Badge is a read-only label the system sets.","","**Selectable** (default): the whole chip is a `<button aria-pressed>`. **Removable** (`onRemove`):","a static `<span>` whose only control is the ✕, named after the value it removes. Never both.","","Rows of chips with a shared keyboard model (multi-select filters, one-of-N) are",'`ToggleButtonGroup variant="chips"`.'].join(`
`)}}},args:{children:"Scholarship applicants",selected:!1,disabled:!1,withIcon:!1,removable:!1,removeLabel:""},argTypes:{children:{control:"text",description:"The label."},selected:{control:"boolean"},defaultSelected:{control:"boolean"},disabled:{control:"boolean"},removeLabel:{control:"text"},icon:{control:!1},selectedIcon:{control:!1},avatar:{control:!1},onSelectedChange:{control:!1},onRemove:{control:!1},withIcon:{control:"boolean",description:"Story only: a leading campus glyph (regular → fill)."},removable:{control:"boolean",description:"Story only: pass `onRemove`."}}},t=({label:l,children:s})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},l),s),o={render:function(s){const{withIcon:c,removable:n,removeLabel:v,...g}=s,[,f]=$();return e.createElement(a,{...g,removeLabel:v||void 0,icon:c?e.createElement(r,null):void 0,selectedIcon:c?e.createElement(r,{weight:"fill"}):void 0,onSelectedChange:W=>f({selected:W}),onRemove:n?()=>f({children:"(removed — reset the control)"}):void 0})}},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap gap-2"},e.createElement(a,null,"Bengaluru"),e.createElement(a,{defaultSelected:!0},"Hyderabad"),e.createElement(a,null,"Remote cohort"),e.createElement(a,{defaultSelected:!0},"Scholarship applicants"))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(t,{label:"rest · regular cut"},e.createElement(a,{icon:e.createElement(r,null),selectedIcon:e.createElement(r,{weight:"fill"})},"Bengaluru")),e.createElement(t,{label:"selected · fill cut"},e.createElement(a,{icon:e.createElement(r,null),selectedIcon:e.createElement(r,{weight:"fill"}),defaultSelected:!0},"Bengaluru")),e.createElement(t,{label:"avatar"},e.createElement(a,{avatar:e.createElement(M,{size:"sm"},e.createElement(D,null,"IR"))},"Ishita Raghunathan")))},m={parameters:{controls:{disable:!0}},render:function(){const[s,c]=e.useState(["Cohort 7 · Bengaluru","Data Structures & Algorithms — Week 6","Bengaluru — Electronic City Phase II residential campus, Block C"]);return e.createElement("div",{className:"flex flex-col gap-6"},e.createElement("div",{className:"flex max-w-region-sm flex-wrap gap-2"},s.map(n=>e.createElement(a,{key:n,removeLabel:`Remove filter: ${n}`,onRemove:()=>c(v=>v.filter(g=>g!==n)),className:n.length>40?"max-w-[min(var(--size-panel-sm),100%)]":void 0},n)),s.length===0?e.createElement("span",{className:"text-sm text-content-secondary"},"All filters removed."):null),e.createElement("div",{className:"flex flex-wrap gap-6"},e.createElement(t,{label:"removable · selected"},e.createElement(a,{onRemove:()=>{},removeLabel:"Remove filter: Scholarship applicants",selected:!0},"Scholarship applicants")),e.createElement(t,{label:"removable · disabled"},e.createElement(a,{onRemove:()=>{},disabled:!0},"Hostel allotment"))))}},p={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(t,{label:"rest"},e.createElement(a,null,"Assignment")),e.createElement(t,{label:"selected"},e.createElement(a,{defaultSelected:!0},"Assignment")),e.createElement(t,{label:"disabled"},e.createElement(a,{disabled:!0},"Live class · none this week")),e.createElement(t,{label:"disabled · selected"},e.createElement(a,{disabled:!0,defaultSelected:!0},"Quiz")))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(t,{label:"chip · user-operated control"},e.createElement(a,{defaultSelected:!0},"Scholarship applicants")),e.createElement(t,{label:"badge · system-set label"},e.createElement(Q,{tone:"warning"},"In review")))},h={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},[!1,!0].map(l=>e.createElement("div",{key:String(l),className:"flex flex-wrap items-center gap-3"},e.createElement(a,{defaultSelected:l},"Hyderabad"),e.createElement(a,{defaultSelected:l,icon:e.createElement(r,null),selectedIcon:e.createElement(r,{weight:"fill"})},"Bengaluru"),e.createElement(a,{defaultSelected:l,disabled:!0},"Live class"),e.createElement(a,{onRemove:()=>{},selected:l},"Cohort 7"),e.createElement(a,{defaultSelected:l,avatar:e.createElement(M,{size:"sm"},e.createElement(D,null,"AK"))},"Aarav Krishnan"))))},ue=["Playground","Filters","LeadingIconAndAvatar","Removable","States","ChipVsBadge","Matrix"];var b,S,x,E,C;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: function PlaygroundStory(args) {
    const {
      withIcon,
      removable,
      removeLabel,
      ...rest
    } = args as PlaygroundArgs;
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    return <Chip {...rest} removeLabel={removeLabel || undefined} icon={withIcon ? <Buildings /> : undefined} selectedIcon={withIcon ? <Buildings weight="fill" /> : undefined} onSelectedChange={selected => updateArgs({
      selected
    })} onRemove={removable ? () => updateArgs({
      children: '(removed — reset the control)'
    }) : undefined} />;
  }
}`,...(x=(S=o.parameters)==null?void 0:S.docs)==null?void 0:x.source},description:{story:"Two-way: clicking the chip updates the `selected` control, and the control drives the chip.",...(C=(E=o.parameters)==null?void 0:E.docs)==null?void 0:C.description}}};var w,y,B;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-2">
      <Chip>Bengaluru</Chip>
      <Chip defaultSelected>Hyderabad</Chip>
      <Chip>Remote cohort</Chip>
      <Chip defaultSelected>Scholarship applicants</Chip>
    </div>
}`,...(B=(y=i.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};var A,R,I;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="rest · regular cut">
        <Chip icon={<Buildings />} selectedIcon={<Buildings weight="fill" />}>
          Bengaluru
        </Chip>
      </Spec>
      <Spec label="selected · fill cut">
        <Chip icon={<Buildings />} selectedIcon={<Buildings weight="fill" />} defaultSelected>
          Bengaluru
        </Chip>
      </Spec>
      <Spec label="avatar">
        <Chip avatar={<Avatar size="sm">
              <AvatarFallback>IR</AvatarFallback>
            </Avatar>}>
          Ishita Raghunathan
        </Chip>
      </Spec>
    </div>
}`,...(I=(R=d.parameters)==null?void 0:R.docs)==null?void 0:I.source}}};var N,L,k;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function RemovableStory() {
    const [values, setValues] = React.useState(['Cohort 7 · Bengaluru', 'Data Structures & Algorithms — Week 6', 'Bengaluru — Electronic City Phase II residential campus, Block C']);
    return <div className="flex flex-col gap-6">
        <div className="flex max-w-region-sm flex-wrap gap-2">
          {values.map(v => <Chip key={v} removeLabel={\`Remove filter: \${v}\`} onRemove={() => setValues(all => all.filter(x => x !== v))} className={v.length > 40 ? 'max-w-[min(var(--size-panel-sm),100%)]' : undefined}>
              {v}
            </Chip>)}
          {values.length === 0 ? <span className="text-sm text-content-secondary">All filters removed.</span> : null}
        </div>
        <div className="flex flex-wrap gap-6">
          <Spec label="removable · selected">
            <Chip onRemove={() => {}} removeLabel="Remove filter: Scholarship applicants" selected>
              Scholarship applicants
            </Chip>
          </Spec>
          <Spec label="removable · disabled">
            <Chip onRemove={() => {}} disabled>
              Hostel allotment
            </Chip>
          </Spec>
        </div>
      </div>;
  }
}`,...(k=(L=m.parameters)==null?void 0:L.docs)==null?void 0:k.source}}};var P,_,z;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="rest">
        <Chip>Assignment</Chip>
      </Spec>
      <Spec label="selected">
        <Chip defaultSelected>Assignment</Chip>
      </Spec>
      <Spec label="disabled">
        <Chip disabled>Live class · none this week</Chip>
      </Spec>
      <Spec label="disabled · selected">
        <Chip disabled defaultSelected>
          Quiz
        </Chip>
      </Spec>
    </div>
}`,...(z=(_=p.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var F,H,V;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="chip · user-operated control">
        <Chip defaultSelected>Scholarship applicants</Chip>
      </Spec>
      <Spec label="badge · system-set label">
        <Badge tone="warning">In review</Badge>
      </Spec>
    </div>
}`,...(V=(H=u.parameters)==null?void 0:H.docs)==null?void 0:V.source}}};var K,O,T;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {[false, true].map(sel => <div key={String(sel)} className="flex flex-wrap items-center gap-3">
          <Chip defaultSelected={sel}>Hyderabad</Chip>
          <Chip defaultSelected={sel} icon={<Buildings />} selectedIcon={<Buildings weight="fill" />}>
            Bengaluru
          </Chip>
          <Chip defaultSelected={sel} disabled>
            Live class
          </Chip>
          <Chip onRemove={() => {}} selected={sel}>
            Cohort 7
          </Chip>
          <Chip defaultSelected={sel} avatar={<Avatar size="sm">
                <AvatarFallback>AK</AvatarFallback>
              </Avatar>}>
            Aarav Krishnan
          </Chip>
        </div>)}
    </div>
}`,...(T=(O=h.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};export{u as ChipVsBadge,i as Filters,d as LeadingIconAndAvatar,h as Matrix,o as Playground,m as Removable,p as States,ue as __namedExportsOrder,pe as default};
