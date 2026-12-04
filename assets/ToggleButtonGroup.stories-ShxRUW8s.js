import{r as e}from"./iframe-DXbzFobU.js";import{m as F,c as j,a as N}from"./TextAlignRight.es-C8quXSrn.js";import{T as t,a}from"./ToggleButtonGroup-Cn21U2F1.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-DRhsDqr5.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-hXZ0xJ5K.js";import"./index-DNOizJem.js";import"./index-CI2-t_Le.js";import"./index-Df4SqoBz.js";import"./index-BGvnaNgq.js";import"./index-M2RG5F6j.js";import"./index-qTS608xz.js";import"./index-BrxRfeP6.js";import"./index-gHuZECcj.js";import"./index-DpMICyTS.js";import"./index-p7OWzCq2.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-scroll-edges-BO6rCJXT.js";import"./Chip-CNXO2Nb_.js";import"./Button-lBOCrm8L.js";import"./Spinner-CMYmeqP6.js";import"./ToggleButton-CRht984f.js";import"./ButtonGroup-CLsvz7lz.js";const{useArgs:O}=__STORYBOOK_MODULE_PREVIEW_API__,me={title:"Molecules/ToggleButtonGroup",component:a,subcomponents:{ToggleButtonGroupItem:t},tags:["autodocs"],parameters:{docs:{description:{component:['Toggles that belong together. `type="multiple"` (default): each member independently on or off —','filters that narrow a list. `type="single"`: one pressed at a time; pressing it again releases it.',"Where exactly one must always win, use SegmentedControl.","","One Tab stop, arrow keys between members, Space / Enter toggles. `welded` is ButtonGroup's weld","around ToggleButton's look; `chips` is a wrapping row of Chips. Neither is a new style."].join(`
`)}}},args:{type:"multiple",variant:"welded",size:"sm",disabled:!1,loop:!0,"aria-label":"Filter coursework by type",value:["assignment","quiz"]},argTypes:{type:{control:"inline-radio",options:["single","multiple"]},variant:{control:"inline-radio",options:["welded","chips"]},size:{control:"select",options:["sm","md","lg","icon-sm","icon-md","icon-lg"]},disabled:{control:"boolean"},loop:{control:"boolean"},"aria-label":{control:"text"},value:{control:"check",options:["assignment","quiz","project","live"],description:"Pressed values. `string[]` for multiple; for single the first one is used (`string`)."},defaultValue:{control:!1},onValueChange:{control:!1}}},n=({label:l,children:c})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},l),c),r=e.createElement(e.Fragment,null,e.createElement(t,{value:"assignment"},"Assignment"),e.createElement(t,{value:"quiz"},"Quiz"),e.createElement(t,{value:"project"},"Project"),e.createElement(t,{value:"live"},"Live class")),o={render:function(c){const{type:q,value:m,...d}=c,[,v]=O();return q==="single"?e.createElement(a,{...d,type:"single",value:m[0]??"",onValueChange:s=>v({value:s?[s]:[]})},r):e.createElement(a,{...d,type:"multiple",value:m,onValueChange:s=>v({value:s})},r)}},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-col gap-6"},e.createElement(n,{label:"chips · 2 of 4 on (click to toggle)"},e.createElement(a,{variant:"chips","aria-label":"Filter coursework by type",defaultValue:["assignment","quiz"]},r)),e.createElement(n,{label:"welded group · same behaviour, denser surface"},e.createElement(a,{size:"sm","aria-label":"Filter coursework by type",defaultValue:["assignment","quiz"]},r)))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(n,{label:"type=single · welded"},e.createElement(a,{type:"single","aria-label":"Grade view",defaultValue:"letter"},e.createElement(t,{value:"percent"},"Percent"),e.createElement(t,{value:"letter"},"Letter grade"),e.createElement(t,{value:"percentile"},"Percentile"))),e.createElement(n,{label:"type=single · icon-only"},e.createElement(a,{type:"single",size:"icon-md","aria-label":"Text alignment",defaultValue:"left"},e.createElement(t,{value:"left","aria-label":"Align left"},e.createElement(F,null)),e.createElement(t,{value:"center","aria-label":"Align centre"},e.createElement(j,null)),e.createElement(t,{value:"right","aria-label":"Align right"},e.createElement(N,null)))),e.createElement(n,{label:"type=single · chips"},e.createElement(a,{type:"single",variant:"chips","aria-label":"Application stage",defaultValue:"all"},e.createElement(t,{value:"all"},"All applications"),e.createElement(t,{value:"review"},"In review"),e.createElement(t,{value:"interview"},"Interview scheduled"),e.createElement(t,{value:"offer"},"Offer sent"))))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-col gap-6"},["chips","welded"].map(l=>e.createElement("div",{key:l,className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(n,{label:`${l} · all off`},e.createElement(a,{variant:l,size:"sm","aria-label":"Filter coursework, nothing selected"},e.createElement(t,{value:"assignment"},"Assignment"),e.createElement(t,{value:"quiz"},"Quiz"),e.createElement(t,{value:"project"},"Project"))),e.createElement(n,{label:`${l} · all on`},e.createElement(a,{variant:l,size:"sm","aria-label":"Filter coursework, everything selected",defaultValue:["assignment","quiz","project"]},e.createElement(t,{value:"assignment"},"Assignment"),e.createElement(t,{value:"quiz"},"Quiz"),e.createElement(t,{value:"project"},"Project"))),e.createElement(n,{label:`${l} · one disabled`},e.createElement(a,{variant:l,size:"sm","aria-label":"Filter coursework, one option unavailable",defaultValue:["assignment"]},e.createElement(t,{value:"assignment"},"Assignment"),e.createElement(t,{value:"quiz"},"Quiz"),e.createElement(t,{value:"live",disabled:!0},"Live class · none this week"))))))},g={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},["sm","md","lg"].map(l=>e.createElement(a,{key:l,size:l,"aria-label":`Filters ${l}`,defaultValue:["quiz"]},r)),e.createElement(a,{variant:"chips","aria-label":"Filters chips",defaultValue:["quiz"]},r))},de=["Playground","MultiSelect","OnePressedAtATime","States","Matrix"];var T,f,b,B,G;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: function PlaygroundStory(args) {
    const {
      type,
      value,
      ...rest
    } = args as unknown as PlaygroundArgs;
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    return type === 'single' ? <ToggleButtonGroup {...rest} type="single" value={value[0] ?? ''} onValueChange={v => updateArgs({
      value: v ? [v] : []
    })}>
        {coursework}
      </ToggleButtonGroup> : <ToggleButtonGroup {...rest} type="multiple" value={value} onValueChange={v => updateArgs({
      value: v
    })}>
        {coursework}
      </ToggleButtonGroup>;
  }
}`,...(b=(f=o.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"Two-way: pressing members updates the `value` control, and the control drives the group.",...(G=(B=o.parameters)==null?void 0:B.docs)==null?void 0:G.description}}};var y,E,w;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6">
      <Spec label="chips · 2 of 4 on (click to toggle)">
        <ToggleButtonGroup variant="chips" aria-label="Filter coursework by type" defaultValue={['assignment', 'quiz']}>
          {coursework}
        </ToggleButtonGroup>
      </Spec>
      <Spec label="welded group · same behaviour, denser surface">
        <ToggleButtonGroup size="sm" aria-label="Filter coursework by type" defaultValue={['assignment', 'quiz']}>
          {coursework}
        </ToggleButtonGroup>
      </Spec>
    </div>
}`,...(w=(E=i.parameters)==null?void 0:E.docs)==null?void 0:w.source}}};var h,x,I;u.parameters={...u.parameters,docs:{...(h=u.parameters)==null?void 0:h.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="type=single · welded">
        <ToggleButtonGroup type="single" aria-label="Grade view" defaultValue="letter">
          <ToggleButtonGroupItem value="percent">Percent</ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="letter">Letter grade</ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="percentile">Percentile</ToggleButtonGroupItem>
        </ToggleButtonGroup>
      </Spec>
      <Spec label="type=single · icon-only">
        <ToggleButtonGroup type="single" size="icon-md" aria-label="Text alignment" defaultValue="left">
          <ToggleButtonGroupItem value="left" aria-label="Align left">
            <TextAlignLeft />
          </ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="center" aria-label="Align centre">
            <TextAlignCenter />
          </ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="right" aria-label="Align right">
            <TextAlignRight />
          </ToggleButtonGroupItem>
        </ToggleButtonGroup>
      </Spec>
      <Spec label="type=single · chips">
        <ToggleButtonGroup type="single" variant="chips" aria-label="Application stage" defaultValue="all">
          <ToggleButtonGroupItem value="all">All applications</ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="review">In review</ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="interview">Interview scheduled</ToggleButtonGroupItem>
          <ToggleButtonGroupItem value="offer">Offer sent</ToggleButtonGroupItem>
        </ToggleButtonGroup>
      </Spec>
    </div>
}`,...(I=(x=u.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var z,A,S;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col gap-6">
      {(['chips', 'welded'] as const).map(variant => <div key={variant} className="flex flex-wrap items-start gap-x-10 gap-y-6">
          <Spec label={\`\${variant} · all off\`}>
            <ToggleButtonGroup variant={variant} size="sm" aria-label="Filter coursework, nothing selected">
              <ToggleButtonGroupItem value="assignment">Assignment</ToggleButtonGroupItem>
              <ToggleButtonGroupItem value="quiz">Quiz</ToggleButtonGroupItem>
              <ToggleButtonGroupItem value="project">Project</ToggleButtonGroupItem>
            </ToggleButtonGroup>
          </Spec>
          <Spec label={\`\${variant} · all on\`}>
            <ToggleButtonGroup variant={variant} size="sm" aria-label="Filter coursework, everything selected" defaultValue={['assignment', 'quiz', 'project']}>
              <ToggleButtonGroupItem value="assignment">Assignment</ToggleButtonGroupItem>
              <ToggleButtonGroupItem value="quiz">Quiz</ToggleButtonGroupItem>
              <ToggleButtonGroupItem value="project">Project</ToggleButtonGroupItem>
            </ToggleButtonGroup>
          </Spec>
          <Spec label={\`\${variant} · one disabled\`}>
            <ToggleButtonGroup variant={variant} size="sm" aria-label="Filter coursework, one option unavailable" defaultValue={['assignment']}>
              <ToggleButtonGroupItem value="assignment">Assignment</ToggleButtonGroupItem>
              <ToggleButtonGroupItem value="quiz">Quiz</ToggleButtonGroupItem>
              <ToggleButtonGroupItem value="live" disabled>
                Live class · none this week
              </ToggleButtonGroupItem>
            </ToggleButtonGroup>
          </Spec>
        </div>)}
    </div>
}`,...(S=(A=p.parameters)==null?void 0:A.docs)==null?void 0:S.source}}};var k,V,P;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {(['sm', 'md', 'lg'] as const).map(size => <ToggleButtonGroup key={size} size={size} aria-label={\`Filters \${size}\`} defaultValue={['quiz']}>
          {coursework}
        </ToggleButtonGroup>)}
      <ToggleButtonGroup variant="chips" aria-label="Filters chips" defaultValue={['quiz']}>
        {coursework}
      </ToggleButtonGroup>
    </div>
}`,...(P=(V=g.parameters)==null?void 0:V.docs)==null?void 0:P.source}}};export{g as Matrix,i as MultiSelect,u as OnePressedAtATime,o as Playground,p as States,de as __namedExportsOrder,me as default};
