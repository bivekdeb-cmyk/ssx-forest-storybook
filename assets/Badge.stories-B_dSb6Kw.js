import{r as e}from"./iframe-DXbzFobU.js";import{B as t}from"./Badge-P2GY3A_H.js";import{P as q}from"./marketing-pdYE_-n-.js";import{R as l,S as n,a as J}from"./story-layout-Dyssaz6G.js";import{P as K}from"./PhotoFrame-CYoRghHf.js";import{p as j}from"./GraduationCap.es-BqTVPNPY.js";import{n as L,s as M}from"./ClockCountdown.es-BPrflARM.js";import{c as Q}from"./Warning.es-BZoZiLGu.js";import{B as c}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-HAugN19N.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const b=[["default","Draft"],["brand","Batch of 2029"],["accent","GSoC 2026"],["highlight","New"],["yellowSubtle","Early bird"],["success","Placed"],["warning","Fee overdue"],["danger","Withdrawn"],["info","Interview scheduled"],["solid","Shortlisted"]],de={title:"Atoms/Badge",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["Passive metadata: a badge **reports** a fact and is never clickable (Chip is the interactive","one). `highlight` is the one badge allowed to shout, once per screen. Colour is not the","message: the word carries it. Icons are children, 16px, bold weight."].join(`
`)}}},args:{children:"Batch of 2029",tone:"brand",size:"md"},argTypes:{tone:{control:"select",options:[...b.map(([a])=>a),"glass","glassDark"]},size:{control:"inline-radio",options:["sm","md","lg"]},dot:{control:"boolean"}}},i={},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(l,null,b.map(([a,p])=>e.createElement(n,{key:a,label:a},e.createElement(t,{tone:a},p))))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(l,null,b.filter(([a])=>a!=="yellowSubtle").map(([a,p])=>e.createElement(n,{key:a,label:`${a} + dot`},e.createElement(t,{tone:a,dot:!0},p))))},g={parameters:{controls:{disable:!0}},render:()=>e.createElement(l,null,e.createElement(n,{label:"success + check · bold, because 16px"},e.createElement(t,{tone:"success"},e.createElement(L,{weight:"bold"}),"Submitted")),e.createElement(n,{label:"warning + warning"},e.createElement(t,{tone:"warning"},e.createElement(Q,{weight:"bold"}),"Attendance below 75%")),e.createElement(n,{label:"info + deadline"},e.createElement(t,{tone:"info"},e.createElement(M,{weight:"bold"}),"Due in 6 hours")),e.createElement(n,{label:"brand + programme"},e.createElement(t,{tone:"brand"},e.createElement(j,{weight:"bold"}),"SST")))},r={parameters:{controls:{disable:!0}},render:()=>e.createElement(J,null,e.createElement(l,null,e.createElement(n,{label:"sm"},e.createElement(t,{size:"sm"},"Draft")),e.createElement(n,{label:"md (default)"},e.createElement(t,null,"Draft")),e.createElement(n,{label:"lg"},e.createElement(t,{size:"lg"},"Draft")),e.createElement(n,{label:"sm · brand"},e.createElement(t,{size:"sm",tone:"brand"},"Batch of 2029")),e.createElement(n,{label:"lg · success, with a dot"},e.createElement(t,{size:"lg",tone:"success",dot:!0},"Placed")),e.createElement(n,{label:"lg · a card-header badge"},e.createElement(t,{size:"lg",tone:"accent"},"GSoC 2026"))),e.createElement(n,{label:"sm inside a sm toolbar — the size it exists for",wide:!0},e.createElement("div",{style:{display:"flex",gap:4,flexWrap:"wrap"}},e.createElement(c,{variant:"secondary",size:"sm"},"Batch of 2029 ",e.createElement(t,{size:"sm",tone:"brand"},"12,480")),e.createElement(c,{variant:"tertiary",size:"sm"},"Shortlisted ",e.createElement(t,{size:"sm",tone:"success"},"318")),e.createElement(c,{variant:"tertiary",size:"sm"},"Interview scheduled ",e.createElement(t,{size:"sm",tone:"info"},"64")),e.createElement(c,{variant:"tertiary",size:"sm"},"Withdrawn ",e.createElement(t,{size:"sm",tone:"danger"},"7")))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(l,{align:"start"},["glass","glassDark"].map(a=>e.createElement(n,{key:a,label:a},e.createElement("div",{style:{width:280}},e.createElement(K,{src:q,ratio:"4:3",scrim:!1},e.createElement(t,{tone:a,className:"absolute start-4 top-4"},a==="glass"?"Food & beverage":"Highlight"),e.createElement(t,{tone:a,size:"lg",className:"absolute start-4 bottom-4"},e.createElement(j,{weight:"bold"}),"Cohort 1"))))))},o={args:{tone:"yellowSubtle",size:"lg",children:"Early bird"}},me=["Playground","Tones","WithDot","WithIcon","Sizes","GlassOnAPhoto","FromCmsStrings"];var u,h,S;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(S=(h=i.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var B,E,w;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {TONES.map(([tone, label]) => <Spec key={tone} label={tone}>
          <Badge tone={tone}>{label}</Badge>
        </Spec>)}
    </Row>
}`,...(w=(E=d.parameters)==null?void 0:E.docs)==null?void 0:w.source}}};var f,y,z;m.parameters={...m.parameters,docs:{...(f=m.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {TONES.filter(([t]) => t !== 'yellowSubtle').map(([tone, label]) => <Spec key={tone} label={\`\${tone} + dot\`}>
          <Badge tone={tone} dot>
            {label}
          </Badge>
        </Spec>)}
    </Row>
}`,...(z=(y=m.parameters)==null?void 0:y.docs)==null?void 0:z.source}}};var v,k,x;g.parameters={...g.parameters,docs:{...(v=g.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="success + check · bold, because 16px">
        <Badge tone="success">
          <Check weight="bold" />
          Submitted
        </Badge>
      </Spec>
      <Spec label="warning + warning">
        <Badge tone="warning">
          <Warning weight="bold" />
          Attendance below 75%
        </Badge>
      </Spec>
      <Spec label="info + deadline">
        <Badge tone="info">
          <ClockCountdown weight="bold" />
          Due in 6 hours
        </Badge>
      </Spec>
      <Spec label="brand + programme">
        <Badge tone="brand">
          <GraduationCap weight="bold" />
          SST
        </Badge>
      </Spec>
    </Row>
}`,...(x=(k=g.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var P,D,C,R,O;r.parameters={...r.parameters,docs:{...(P=r.parameters)==null?void 0:P.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Row>
        <Spec label="sm">
          <Badge size="sm">Draft</Badge>
        </Spec>
        <Spec label="md (default)">
          <Badge>Draft</Badge>
        </Spec>
        <Spec label="lg">
          <Badge size="lg">Draft</Badge>
        </Spec>
        <Spec label="sm · brand">
          <Badge size="sm" tone="brand">
            Batch of 2029
          </Badge>
        </Spec>
        <Spec label="lg · success, with a dot">
          <Badge size="lg" tone="success" dot>
            Placed
          </Badge>
        </Spec>
        <Spec label="lg · a card-header badge">
          <Badge size="lg" tone="accent">
            GSoC 2026
          </Badge>
        </Spec>
      </Row>
      <Spec label="sm inside a sm toolbar — the size it exists for" wide>
        <div style={{
        display: 'flex',
        gap: 4,
        flexWrap: 'wrap'
      }}>
          <Button variant="secondary" size="sm">
            Batch of 2029 <Badge size="sm" tone="brand">12,480</Badge>
          </Button>
          <Button variant="tertiary" size="sm">
            Shortlisted <Badge size="sm" tone="success">318</Badge>
          </Button>
          <Button variant="tertiary" size="sm">
            Interview scheduled <Badge size="sm" tone="info">64</Badge>
          </Button>
          <Button variant="tertiary" size="sm">
            Withdrawn <Badge size="sm" tone="danger">7</Badge>
          </Button>
        </div>
      </Spec>
    </Stack>
}`,...(C=(D=r.parameters)==null?void 0:D.docs)==null?void 0:C.source},description:{story:"sm 18 / md 22 / lg 26.",...(O=(R=r.parameters)==null?void 0:R.docs)==null?void 0:O.description}}};var T,W,F,N,G;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row align="start">
      {(['glass', 'glassDark'] as const).map(tone => <Spec key={tone} label={tone}>
          <div style={{
        width: 280
      }}>
            <PhotoFrame src={PHOTO} ratio="4:3" scrim={false}>
              <Badge tone={tone} className="absolute start-4 top-4">
                {tone === 'glass' ? 'Food & beverage' : 'Highlight'}
              </Badge>
              <Badge tone={tone} size="lg" className="absolute start-4 bottom-4">
                <GraduationCap weight="bold" />
                Cohort 1
              </Badge>
            </PhotoFrame>
          </div>
        </Spec>)}
    </Row>
}`,...(F=(W=s.parameters)==null?void 0:W.docs)==null?void 0:F.source},description:{story:"A tag laid on a photo: `glass` the light frosted tag in the page's ink,\n`glassDark` the on-image glass with white type. Both frost what is behind\nthem, so they only read on a photo (a PhotoFrame's corner).",...(G=(N=s.parameters)==null?void 0:N.docs)==null?void 0:G.description}}};var A,I,H,_,$;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    tone: 'yellowSubtle' as const,
    size: 'lg' as const,
    children: 'Early bird'
  }
}`,...(H=(I=o.parameters)==null?void 0:I.docs)==null?void 0:H.source},description:{story:"Storyblok gives strings.",...($=(_=o.parameters)==null?void 0:_.docs)==null?void 0:$.description}}};export{o as FromCmsStrings,s as GlassOnAPhoto,i as Playground,r as Sizes,d as Tones,m as WithDot,g as WithIcon,me as __namedExportsOrder,de as default};
