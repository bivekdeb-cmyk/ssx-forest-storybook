import{r as e}from"./iframe-DXbzFobU.js";import{m as V,c as j,a as W}from"./TextAlignRight.es-C8quXSrn.js";import{B as r}from"./ButtonGroup-CLsvz7lz.js";import{T as N}from"./ToggleButton-CRht984f.js";import{I as _}from"./IconButton-BV-lyKSZ.js";import{B as n}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./cn-HysEarNk.js";import"./index-p7OWzCq2.js";import"./index-Df4SqoBz.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const me={title:"Molecules/ButtonGroup",component:r,tags:["autodocs"],parameters:{docs:{description:{component:["Two to five related actions welded into one control, sharing a single border seam. Use it","when the actions operate on the same object. Never mix a destructive action with safe ones.","","Members are ordinary `Button` / `IconButton` / `ToggleButton` atoms (a pressed member is a",'`ToggleButton`). Always `role="group"`; give it an `aria-label` so it is announced','("Grade view, group") before its members. Members do not lift on hover inside the group.'].join(`
`)}}},argTypes:{"aria-label":{control:"text",description:"What the group is for, announced before its members."},role:{control:"select",options:["group","toolbar"],table:{defaultValue:{summary:"group"}},description:"`toolbar` only if you also give it toolbar arrow-key behaviour."},className:{control:"text"}}},O=["Roster","Attendance","Mentors","Hostel","Fees"],b=({children:t})=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:40,alignItems:"flex-start"}},t),s=({tag:t,children:i})=>e.createElement("div",{style:{display:"grid",gap:12,alignContent:"start",justifyItems:"start"}},e.createElement("span",{style:{font:"600 12px/1 var(--font-family-sans)",color:"var(--content-secondary)"}},t),i),d={args:{"aria-label":"Cohort roster actions",role:"group",count:3,size:"md",disabledIndex:-1},argTypes:{count:{control:{type:"range",min:2,max:5},description:"Story only: number of members."},size:{control:"select",options:["sm","md","lg"],description:"Story only: the members’ Button size."},disabledIndex:{control:{type:"range",min:-1,max:4},description:"Story only: which member is disabled (-1 for none)."}},render:({count:t=3,size:i="md",disabledIndex:o=-1,...a})=>e.createElement(r,{...a},O.slice(0,t).map((l,m)=>e.createElement(n,{key:l,variant:"secondary",size:i,disabled:m===o},l)))},u={parameters:{controls:{disable:!0}},name:"Sizes of group",render:()=>e.createElement(b,null,e.createElement(s,{tag:"2 buttons"},e.createElement(r,{"aria-label":"Submission actions"},e.createElement(n,{variant:"secondary"},"Preview"),e.createElement(n,{variant:"secondary"},"Download"))),e.createElement(s,{tag:"3 buttons"},e.createElement(r,{"aria-label":"Grade sheet actions"},e.createElement(n,{variant:"secondary"},"Export CSV"),e.createElement(n,{variant:"secondary"},"Publish"),e.createElement(n,{variant:"secondary"},"Archive"))),e.createElement(s,{tag:"5 buttons"},e.createElement(r,{"aria-label":"Cohort roster actions"},O.map(t=>e.createElement(n,{key:t,variant:"secondary"},t)))))},c={parameters:{controls:{disable:!0}},render:()=>{const[t,i]=e.useState("letter");return e.createElement(b,null,e.createElement(s,{tag:'one member pressed · aria-pressed="true"'},e.createElement(r,{"aria-label":"Grade view"},[["percent","Percent"],["letter","Letter grade"],["percentile","Percentile"]].map(([o,a])=>e.createElement(N,{key:o,pressed:t===o,onPressedChange:()=>i(o)},a)))),e.createElement(s,{tag:"disabled member"},e.createElement(r,{"aria-label":"Transcript actions"},e.createElement(n,{variant:"secondary"},"Preview"),e.createElement(n,{variant:"secondary",disabled:!0},"Publish"),e.createElement(n,{variant:"secondary"},"Export CSV"))),e.createElement(s,{tag:"loading member"},e.createElement(r,{"aria-label":"Attendance actions"},e.createElement(n,{variant:"secondary"},"Mark all"),e.createElement(n,{variant:"secondary",loading:!0},"Syncing"))))}},g={parameters:{controls:{disable:!0}},name:"Icon-only members",render:()=>{const[t,i]=e.useState("left"),o=[["left","Align left",e.createElement(V,{key:"l",className:"size-icon-sm"})],["center","Align centre",e.createElement(j,{key:"c",className:"size-icon-sm"})],["right","Align right",e.createElement(W,{key:"r",className:"size-icon-sm"})]];return e.createElement(b,null,e.createElement(s,{tag:"toggle set (one pressed)"},e.createElement(r,{"aria-label":"Text alignment"},o.map(([a,l,m])=>e.createElement(N,{key:a,size:"icon-md","aria-label":l,pressed:t===a,onPressedChange:()=>i(a)},m)))),e.createElement(s,{tag:"plain icon buttons"},e.createElement(r,{"aria-label":"Text alignment, actions"},o.map(([a,l,m])=>e.createElement(_,{key:a,variant:"secondary","aria-label":l},m)))))}},p={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gap:40}},e.createElement(F,null),e.createElement(H,null),e.createElement(U,null))};function F(){return u.render()}function H(){return c.render()}function U(){return g.render()}const de=["Playground","SizesOfGroup","States","IconOnlyMembers","Overview"];var y,B,v,E,S;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Cohort roster actions',
    role: 'group',
    count: 3,
    size: 'md',
    disabledIndex: -1
  },
  argTypes: {
    count: {
      control: {
        type: 'range',
        min: 2,
        max: 5
      },
      description: 'Story only: number of members.'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Story only: the members’ Button size.'
    },
    disabledIndex: {
      control: {
        type: 'range',
        min: -1,
        max: 4
      },
      description: 'Story only: which member is disabled (-1 for none).'
    }
  },
  render: ({
    count = 3,
    size = 'md',
    disabledIndex = -1,
    ...args
  }) => <ButtonGroup {...args}>
      {LABELS.slice(0, count).map((l, i) => <Button key={l} variant="secondary" size={size} disabled={i === disabledIndex}>
          {l}
        </Button>)}
    </ButtonGroup>
}`,...(v=(B=d.parameters)==null?void 0:B.docs)==null?void 0:v.source},description:{story:"The group's own props, plus story-only knobs for the members (count, size, a disabled member).",...(S=(E=d.parameters)==null?void 0:E.docs)==null?void 0:S.description}}};var f,h,w;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Sizes of group',
  render: () => <Row>
      <Spec tag="2 buttons">
        <ButtonGroup aria-label="Submission actions">
          <Button variant="secondary">Preview</Button>
          <Button variant="secondary">Download</Button>
        </ButtonGroup>
      </Spec>
      <Spec tag="3 buttons">
        <ButtonGroup aria-label="Grade sheet actions">
          <Button variant="secondary">Export CSV</Button>
          <Button variant="secondary">Publish</Button>
          <Button variant="secondary">Archive</Button>
        </ButtonGroup>
      </Spec>
      <Spec tag="5 buttons">
        <ButtonGroup aria-label="Cohort roster actions">
          {LABELS.map(l => <Button key={l} variant="secondary">
              {l}
            </Button>)}
        </ButtonGroup>
      </Spec>
    </Row>
}`,...(w=(h=u.parameters)==null?void 0:h.docs)==null?void 0:w.source}}};var x,G,z,T,A;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [view, setView] = React.useState('letter');
    return <Row>
        <Spec tag='one member pressed · aria-pressed="true"'>
          <ButtonGroup aria-label="Grade view">
            {[['percent', 'Percent'], ['letter', 'Letter grade'], ['percentile', 'Percentile']].map(([v, l]) => <ToggleButton key={v} pressed={view === v} onPressedChange={() => setView(v!)}>
                {l}
              </ToggleButton>)}
          </ButtonGroup>
        </Spec>
        <Spec tag="disabled member">
          <ButtonGroup aria-label="Transcript actions">
            <Button variant="secondary">Preview</Button>
            <Button variant="secondary" disabled>
              Publish
            </Button>
            <Button variant="secondary">Export CSV</Button>
          </ButtonGroup>
        </Spec>
        <Spec tag="loading member">
          <ButtonGroup aria-label="Attendance actions">
            <Button variant="secondary">Mark all</Button>
            <Button variant="secondary" loading>
              Syncing
            </Button>
          </ButtonGroup>
        </Spec>
      </Row>;
  }
}`,...(z=(G=c.parameters)==null?void 0:G.docs)==null?void 0:z.source},description:{story:"One member pressed (a ToggleButton set), a disabled member, a loading member.",...(A=(T=c.parameters)==null?void 0:T.docs)==null?void 0:A.description}}};var k,I,P;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Icon-only members',
  render: () => {
    const [align, setAlign] = React.useState('left');
    const items = [['left', 'Align left', <TextAlignLeft key="l" className="size-icon-sm" />], ['center', 'Align centre', <TextAlignCenter key="c" className="size-icon-sm" />], ['right', 'Align right', <TextAlignRight key="r" className="size-icon-sm" />]] as const;
    return <Row>
        <Spec tag="toggle set (one pressed)">
          <ButtonGroup aria-label="Text alignment">
            {items.map(([v, l, icon]) => <ToggleButton key={v} size="icon-md" aria-label={l} pressed={align === v} onPressedChange={() => setAlign(v)}>
                {icon}
              </ToggleButton>)}
          </ButtonGroup>
        </Spec>
        <Spec tag="plain icon buttons">
          <ButtonGroup aria-label="Text alignment, actions">
            {items.map(([v, l, icon]) => <IconButton key={v} variant="secondary" aria-label={l}>
                {icon}
              </IconButton>)}
          </ButtonGroup>
        </Spec>
      </Row>;
  }
}`,...(P=(I=g.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var C,R,D,L,M;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 40
  }}>
      <SizesDemo />
      <StatesDemo />
      <IconsDemo />
    </div>
}`,...(D=(R=p.parameters)==null?void 0:R.docs)==null?void 0:D.source},description:{story:"The whole preview section on one page, for four-way brand × theme review.",...(M=(L=p.parameters)==null?void 0:L.docs)==null?void 0:M.description}}};export{g as IconOnlyMembers,p as Overview,d as Playground,u as SizesOfGroup,c as States,de as __namedExportsOrder,me as default};
