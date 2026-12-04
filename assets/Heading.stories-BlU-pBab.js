import{r as e}from"./iframe-DXbzFobU.js";import{H as n}from"./Heading-x1iac-Ro.js";import{C as F,a as d,S as a}from"./story-layout-Dyssaz6G.js";import{T as c}from"./Text-BF6xVqE8.js";import{B as p}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const N={title:"Atoms/Heading",component:n,tags:["autodocs"],parameters:{docs:{description:{component:["Four sizes plus an eyebrow. **Level is not size**: `as` (h1–h6, required) is the outline;","`size` is the look. Never skip a level to get a smaller font. `display` is once per page.","There is no size 4 — below 18px a heading reads as bold body copy."].join(`
`)}}},args:{as:"h2",children:"Batch of 2029 · Admissions"},argTypes:{as:{control:"inline-radio",options:["h1","h2","h3","h4","h5","h6","p"]},size:{control:"inline-radio",options:["eyebrow","display","1","2","3"]}}},t={},s={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32}},e.createElement(d,{gap:12},e.createElement(c,{size:"sm",tone:"secondary"},"Same size ('2'), level changes — look does not"),e.createElement(n,{as:"h1",size:"2"},"Admissions"),e.createElement(n,{as:"h2",size:"2"},"Admissions"),e.createElement(n,{as:"h3",size:"2"},"Admissions")),e.createElement(d,{gap:12},e.createElement(c,{size:"sm",tone:"secondary"},"Same level (h2), size changes — outline does not"),e.createElement(n,{as:"h2",size:"1"},"Admissions"),e.createElement(n,{as:"h2",size:"2"},"Admissions"),e.createElement(n,{as:"h2",size:"3"},"Admissions")))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,{gap:20},e.createElement(a,{label:"eyebrow — 12px, caps, tracked"},e.createElement(n,{as:"p",size:"eyebrow"},"Scaler School of Technology")),e.createElement(a,{label:"display — one per page, hero only"},e.createElement(n,{as:"h1",size:"display"},"Four years. One production engineer.")),e.createElement(a,{label:"1 — page title"},e.createElement(n,{as:"h2",size:"1"},"Batch of 2029 · Admissions")),e.createElement(a,{label:"2 — section"},e.createElement(n,{as:"h3",size:"2"},"Data Structures & Algorithms — Week 6")),e.createElement(a,{label:"3 — card and panel titles"},e.createElement(n,{as:"h4",size:"3"},"Segment trees: range queries in logarithmic time")))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(F,{style:{maxWidth:720}},e.createElement(n,{as:"p",size:"eyebrow"},"Undergraduate · CS & AI · Bengaluru"),e.createElement(n,{as:"h2",size:"display"},"Four years. One production engineer."),e.createElement(c,{tone:"secondary"},"A residential four-year programme in Computer Science and Artificial Intelligence, taught by engineers who have shipped at scale. Applications for the Batch of 2029 close on 30 Apr 2026."),e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:8}},e.createElement(p,null,"Apply now"),e.createElement(p,{variant:"tertiary"},"Download transcript")))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gap:4,maxWidth:720}},e.createElement(n,{as:"p",size:"eyebrow"},"Admissions ops console"),e.createElement(n,{as:"h1",size:"1"},"Interview scheduling — Cohort 7, Bengaluru — pending panel confirmation for 42 applicants"),e.createElement(c,{tone:"secondary"},"Last updated 4 Mar 2026, 11:42 PM"))},r={args:{as:"h2",size:"3",children:"Where the last cohort went"}},R=["Playground","LevelVsSize","Scale","HeroInSitu","PageHeaderLongTitle","FromCmsStrings"];var m,g,h;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(h=(g=t.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var u,y,z,S,H;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 32
  }}>
      <Stack gap={12}>
        <Text size="sm" tone="secondary">
          Same size (&apos;2&apos;), level changes — look does not
        </Text>
        <Heading as="h1" size="2">
          Admissions
        </Heading>
        <Heading as="h2" size="2">
          Admissions
        </Heading>
        <Heading as="h3" size="2">
          Admissions
        </Heading>
      </Stack>
      <Stack gap={12}>
        <Text size="sm" tone="secondary">
          Same level (h2), size changes — outline does not
        </Text>
        <Heading as="h2" size="1">
          Admissions
        </Heading>
        <Heading as="h2" size="2">
          Admissions
        </Heading>
        <Heading as="h2" size="3">
          Admissions
        </Heading>
      </Stack>
    </div>
}`,...(z=(y=s.parameters)==null?void 0:y.docs)==null?void 0:z.source},description:{story:"The two axes are independent. Left column: `as` changes (the outline\nlevel, invisible on the page) while `size` stays `'2'` — the text looks\nidentical, only the rendered tag changes (check devtools). Right column:\n`as` stays `h2` while `size` changes — the look changes, the outline does\nnot.",...(H=(S=s.parameters)==null?void 0:S.docs)==null?void 0:H.description}}};var b,E,f;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={20}>
      <Spec label="eyebrow — 12px, caps, tracked">
        <Heading as="p" size="eyebrow">
          Scaler School of Technology
        </Heading>
      </Spec>
      <Spec label="display — one per page, hero only">
        <Heading as="h1" size="display">
          Four years. One production engineer.
        </Heading>
      </Spec>
      <Spec label="1 — page title">
        <Heading as="h2" size="1">
          Batch of 2029 · Admissions
        </Heading>
      </Spec>
      <Spec label="2 — section">
        <Heading as="h3" size="2">
          Data Structures &amp; Algorithms — Week 6
        </Heading>
      </Spec>
      <Spec label="3 — card and panel titles">
        <Heading as="h4" size="3">
          Segment trees: range queries in logarithmic time
        </Heading>
      </Spec>
    </Stack>
}`,...(f=(E=i.parameters)==null?void 0:E.docs)==null?void 0:f.source}}};var A,v,x;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Card style={{
    maxWidth: 720
  }}>
      <Heading as="p" size="eyebrow">
        Undergraduate · CS &amp; AI · Bengaluru
      </Heading>
      <Heading as="h2" size="display">
        Four years. One production engineer.
      </Heading>
      <Text tone="secondary">
        A residential four-year programme in Computer Science and Artificial Intelligence, taught by engineers who
        have shipped at scale. Applications for the Batch of 2029 close on 30 Apr 2026.
      </Text>
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }}>
        <Button>Apply now</Button>
        <Button variant="tertiary">Download transcript</Button>
      </div>
    </Card>
}`,...(x=(v=o.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var w,k,T;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 4,
    maxWidth: 720
  }}>
      <Heading as="p" size="eyebrow">
        Admissions ops console
      </Heading>
      <Heading as="h1" size="1">
        Interview scheduling — Cohort 7, Bengaluru — pending panel confirmation for 42 applicants
      </Heading>
      <Text tone="secondary">Last updated 4 Mar 2026, 11:42 PM</Text>
    </div>
}`,...(T=(k=l.parameters)==null?void 0:k.docs)==null?void 0:T.source}}};var B,C,W,I,L;r.parameters={...r.parameters,docs:{...(B=r.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    as: 'h2' as const,
    size: '3' as const,
    children: 'Where the last cohort went'
  }
}`,...(W=(C=r.parameters)==null?void 0:C.docs)==null?void 0:W.source},description:{story:"Storyblok gives strings: level and size are two separate single-option fields.",...(L=(I=r.parameters)==null?void 0:I.docs)==null?void 0:L.description}}};export{r as FromCmsStrings,o as HeroInSitu,s as LevelVsSize,l as PageHeaderLongTitle,t as Playground,i as Scale,R as __namedExportsOrder,N as default};
