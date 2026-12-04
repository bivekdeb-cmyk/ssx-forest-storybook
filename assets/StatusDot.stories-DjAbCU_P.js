import{r as e}from"./iframe-DXbzFobU.js";import{S as p}from"./StatusDot-DIG72mJ0.js";import{a as P,R as u,S as a}from"./story-layout-Dyssaz6G.js";import{T as t}from"./Text-BF6xVqE8.js";import{B as A}from"./Badge-P2GY3A_H.js";import{H as m}from"./Heading-x1iac-Ro.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";const J={title:"Atoms/StatusDot",component:p,tags:["autodocs"],parameters:{docs:{description:{component:["An 8px presence marker that **always travels with a visible label** — it is `aria-hidden`,","so the words carry the meaning. A dot with no text is a Badge. `brand` is selection, not","health. `pulse` is for genuinely live state and stops under reduced motion."].join(`
`)}}},args:{tone:"success",size:"md",pulse:!1},argTypes:{tone:{control:"inline-radio",options:["neutral","success","warning","danger","info","brand"]},size:{control:"inline-radio",options:["md","lg"]}},render:n=>e.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:8}},e.createElement(p,{...n}),e.createElement(t,{as:"span"},"Submission open"))},s=({children:n,...r})=>e.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:8}},e.createElement(p,{...r}),n),o={},D=[["neutral","Application withdrawn"],["success","Submission open"],["warning","Closes in 2 hours"],["danger","Live now"],["info","Interview scheduled"],["brand","Cohort 7 · Bengaluru (active)"]],c={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,D.map(([n,r])=>e.createElement(a,{key:n,label:n},e.createElement(s,{tone:n},e.createElement(t,{as:"span"},r)))))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,e.createElement(a,{label:"md 8px — beside body text"},e.createElement(s,{tone:"success"},e.createElement(t,{as:"span",size:"sm"},"Submission open"))),e.createElement(a,{label:"lg 10px — beside a heading"},e.createElement(s,{tone:"success",size:"lg"},e.createElement(m,{as:"h3",size:"3"},"Submission open"))),e.createElement(a,{label:"brand · lg"},e.createElement(s,{tone:"brand",size:"lg"},e.createElement(m,{as:"h3",size:"3"},"Cohort 7 · Bengaluru"))))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,e.createElement(a,{label:"danger + pulse — a class in progress"},e.createElement(s,{tone:"danger",pulse:!0},e.createElement(t,{as:"span"},"Live now · System Design, Cohort 7"))),e.createElement(a,{label:"success + pulse"},e.createElement(s,{tone:"success",pulse:!0},e.createElement(t,{as:"span"},"Submission open"))),e.createElement(a,{label:"info + pulse"},e.createElement(s,{tone:"info",pulse:!0},e.createElement(t,{as:"span"},"Interview scheduled · panel joining"))),e.createElement(a,{label:"warning + pulse"},e.createElement(s,{tone:"warning",pulse:!0},e.createElement(t,{as:"span"},"Proctoring connection unstable"))))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(P,{gap:12},[["brand","Cohort 7 · Bengaluru","brand","Current"],["neutral","Cohort 6 · Bengaluru","default","Graduated"],["neutral","Cohort 8 · Bengaluru (Batch of 2030)","default","Not started"]].map(([n,r,R,H])=>e.createElement("div",{key:r,style:{display:"flex",alignItems:"center",gap:12,maxWidth:480}},e.createElement(p,{tone:n}),e.createElement(t,{as:"span",style:{flex:1}},r),e.createElement(A,{size:"sm",tone:R},H))))},K=["Playground","Tones","Sizes","Pulse","BrandInSitu"];var b,g,S;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(S=(g=o.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var x,E,h;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {TONES.map(([tone, label]) => <Spec key={tone} label={tone}>
          <Labelled tone={tone}>
            <Text as="span">{label}</Text>
          </Labelled>
        </Spec>)}
    </Row>
}`,...(h=(E=c.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var w,f,y;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="md 8px — beside body text">
        <Labelled tone="success">
          <Text as="span" size="sm">
            Submission open
          </Text>
        </Labelled>
      </Spec>
      <Spec label="lg 10px — beside a heading">
        <Labelled tone="success" size="lg">
          <Heading as="h3" size="3">
            Submission open
          </Heading>
        </Labelled>
      </Spec>
      <Spec label="brand · lg">
        <Labelled tone="brand" size="lg">
          <Heading as="h3" size="3">
            Cohort 7 · Bengaluru
          </Heading>
        </Labelled>
      </Spec>
    </Row>
}`,...(y=(f=i.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var B,T,L;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="danger + pulse — a class in progress">
        <Labelled tone="danger" pulse>
          <Text as="span">Live now · System Design, Cohort 7</Text>
        </Labelled>
      </Spec>
      <Spec label="success + pulse">
        <Labelled tone="success" pulse>
          <Text as="span">Submission open</Text>
        </Labelled>
      </Spec>
      <Spec label="info + pulse">
        <Labelled tone="info" pulse>
          <Text as="span">Interview scheduled · panel joining</Text>
        </Labelled>
      </Spec>
      <Spec label="warning + pulse">
        <Labelled tone="warning" pulse>
          <Text as="span">Proctoring connection unstable</Text>
        </Labelled>
      </Spec>
    </Row>
}`,...(L=(T=d.parameters)==null?void 0:T.docs)==null?void 0:L.source}}};var z,C,v,I,k;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={12}>
      {([['brand', 'Cohort 7 · Bengaluru', 'brand', 'Current'], ['neutral', 'Cohort 6 · Bengaluru', 'default', 'Graduated'], ['neutral', 'Cohort 8 · Bengaluru (Batch of 2030)', 'default', 'Not started']] as const).map(([dot, label, tone, status]) => <div key={label} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      maxWidth: 480
    }}>
          <StatusDot tone={dot} />
          <Text as="span" style={{
        flex: 1
      }}>
            {label}
          </Text>
          <Badge size="sm" tone={tone}>
            {status}
          </Badge>
        </div>)}
    </Stack>
}`,...(v=(C=l.parameters)==null?void 0:C.docs)==null?void 0:v.source},description:{story:"A cohort switcher, where no status colour would be honest.",...(k=(I=l.parameters)==null?void 0:I.docs)==null?void 0:k.description}}};export{l as BrandInSitu,o as Playground,d as Pulse,i as Sizes,c as Tones,K as __namedExportsOrder,J as default};
