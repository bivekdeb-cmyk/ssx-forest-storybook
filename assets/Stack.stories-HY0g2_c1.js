import{r as e}from"./iframe-DXbzFobU.js";import{S as a}from"./Stack-CoRfRXVN.js";import{S as r}from"./story-layout-Dyssaz6G.js";import{T as n}from"./Text-BF6xVqE8.js";import{H as i}from"./Heading-x1iac-Ro.js";import{B as S}from"./Button-lBOCrm8L.js";import{C as g}from"./Chip-CNXO2Nb_.js";import{e as ae,c as te}from"./Avatar-DlQJZQDM.js";import{B as ne}from"./Badge-P2GY3A_H.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./Spinner-CMYmeqP6.js";import"./index-p7OWzCq2.js";import"./index-Df4SqoBz.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-BtJw9XcP.js";import"./index-BrxRfeP6.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";const De={title:"Layout/Stack",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["The one-dimensional spacing primitive: the parent owns the gap between its children, which is","why no child in this system carries a margin. A page is a Stack of Sections, a Section is a","Stack of groups, a group is a Stack of lines. **If you are typing a margin, you wanted a Stack.**","","Five gaps: `2` 8px · `4` 16px (default) · `6` 24px · `8` 32px · `12` 48px. A column stretches","its children; a row centres them. `as` picks a semantic element, `asChild` merges onto a child."].join(`
`)}}},args:{direction:"vertical",gap:"4",justify:"start",wrap:!1},argTypes:{direction:{control:"inline-radio",options:["vertical","horizontal"]},gap:{control:"inline-radio",options:["2","4","6","8","12"]},align:{control:"inline-radio",options:[void 0,"start","center","end","stretch","baseline"]},justify:{control:"inline-radio",options:["start","center","end","between"]}}},se=["Week 5 · Graphs","Week 6 · Shortest paths","Week 7 · Dynamic programming"],re=({items:t=se})=>e.createElement(e.Fragment,null,t.map(s=>e.createElement(ne,{key:s},s))),h={render:t=>e.createElement(a,{...t},e.createElement(re,null))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(a,{direction:"horizontal",wrap:!0,gap:"8",align:"start"},["2","4","6","8","12"].map(t=>e.createElement(r,{key:t,label:`gap="${t}"${t==="4"?" · default":""}`},e.createElement(a,{gap:t,align:"start"},e.createElement(re,null)))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(a,{gap:"8"},e.createElement(r,{label:'direction="horizontal" gap="2" · toolbar-tight',wide:!0},e.createElement(a,{direction:"horizontal",gap:"2",wrap:!0},e.createElement(g,{defaultSelected:!0},"DSA"),e.createElement(g,null,"System Design"),e.createElement(g,null,"Operating Systems"),e.createElement(g,null,"Capstone"))),e.createElement(r,{label:'direction="horizontal" · 16px · the common case',wide:!0},e.createElement(a,{direction:"horizontal"},e.createElement(ae,null,e.createElement(te,null,"AK")),e.createElement(a,{gap:"2",className:"flex-1"},e.createElement(n,null,"Aarav Krishnan"),e.createElement(n,{size:"sm",tone:"secondary"},"aarav.k@sst.scaler.com · Batch of 2029")),e.createElement(S,{variant:"secondary",size:"sm"},"View profile"))),e.createElement(r,{label:'direction="horizontal" gap="6" · separated actions',wide:!0},e.createElement(a,{direction:"horizontal",gap:"6",wrap:!0},e.createElement(S,null,"Publish module"),e.createElement(S,{variant:"tertiary"},"Save as draft"))))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(r,{label:'gap="8" > gap="2"',wide:!0},e.createElement(a,{gap:"8"},e.createElement(a,{gap:"2"},e.createElement(i,{as:"p",size:"eyebrow"},"Cohort 7 · Bengaluru"),e.createElement(i,{as:"h3",size:"3"},"Data Structures & Algorithms"),e.createElement(n,{size:"sm",tone:"secondary"},"14 modules · 62 graded problems · mentor Ritika Bansal")),e.createElement(a,{gap:"2"},e.createElement(i,{as:"p",size:"eyebrow"},"Cohort 7 · Bengaluru"),e.createElement(i,{as:"h3",size:"3"},"Advanced Data Structures & Algorithms — Segment Trees with Lazy Propagation, Week 11 makeup track"),e.createElement(n,{size:"sm",tone:"secondary"},"6 modules · 24 graded problems · mentor Devansh Rao"))))},ie=["Batch of 2029","Cohort 7 · Bengaluru","Merit scholarship applicants","Interview scheduled","Needs-based financial aid requested","Documents pending with the registrar","NSET score above 85"],p={parameters:{controls:{disable:!0}},render:()=>e.createElement(r,{label:'direction="horizontal" gap="2" wrap',wide:!0},e.createElement(a,{direction:"horizontal",gap:"2",wrap:!0},ie.map((t,s)=>e.createElement(g,{key:t,defaultSelected:s<2},t))))},d={parameters:{controls:{disable:!0}},render:()=>{const t=e.createElement(e.Fragment,null,e.createElement(ae,null,e.createElement(te,null,"AK")),e.createElement(a,{gap:"2"},e.createElement(n,null,"Aarav Krishnan"),e.createElement(n,{size:"sm",tone:"secondary"},"Resubmitted 6 Mar 2026, 01:15 AM after the academic-integrity review cleared the original submission with no finding against it")));return e.createElement(a,{gap:"8"},e.createElement(r,{label:'align="start"',wide:!0},e.createElement(a,{direction:"horizontal",align:"start"},t)),e.createElement(r,{label:"default (centred), for comparison",wide:!0},e.createElement(a,{direction:"horizontal"},t)),e.createElement(r,{label:'align="end" gap="2"',wide:!0},e.createElement(a,{direction:"horizontal",gap:"2",align:"end",wrap:!0},e.createElement(i,{as:"p",size:"1",className:"tabular-nums"},"₹19,50,000"),e.createElement(n,{size:"sm",tone:"secondary"},"median CTC, Batch of 2028"))))}},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(r,{label:'direction="horizontal" justify="between"',wide:!0},e.createElement(a,{direction:"horizontal",justify:"between",wrap:!0},e.createElement(a,{gap:"2"},e.createElement(i,{as:"p",size:"eyebrow"},"Week 6 · Data Structures & Algorithms"),e.createElement(n,{size:"sm",tone:"secondary"},"84 of 92 submissions graded")),e.createElement(S,{variant:"secondary",size:"sm"},"Publish grades")))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement(r,{label:'as="ol" gap="2"',wide:!0},e.createElement(a,{as:"ol",gap:"2","aria-label":"Admission steps"},["Submit the application form","Sit the NSET","Personal interview","Offer and fee payment"].map((t,s)=>e.createElement(n,{as:"li",key:t},s+1,". ",t))))},Pe=["Playground","VerticalGaps","Horizontal","Nesting","Wrap","CrossAxisAlignment","Between","AsList"];var b,k,w;h.parameters={...h.parameters,docs:{...(b=h.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <Stack {...args}>
      <Pills />
    </Stack>
}`,...(w=(k=h.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var E,f,y,z,x;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack direction="horizontal" wrap gap="8" align="start">
      {(['2', '4', '6', '8', '12'] as const).map(gap => <Spec key={gap} label={\`gap="\${gap}"\${gap === '4' ? ' · default' : ''}\`}>
          <Stack gap={gap} align="start">
            <Pills />
          </Stack>
        </Spec>)}
    </Stack>
}`,...(y=(f=o.parameters)==null?void 0:f.docs)==null?void 0:y.source},description:{story:"The vertical ladder. Each level of a page picks one rung and the spacing below it is decided.",...(x=(z=o.parameters)==null?void 0:z.docs)==null?void 0:x.description}}};var v,A,B,T,C;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap="8">
      <Spec label='direction="horizontal" gap="2" · toolbar-tight' wide>
        <Stack direction="horizontal" gap="2" wrap>
          <Chip defaultSelected>DSA</Chip>
          <Chip>System Design</Chip>
          <Chip>Operating Systems</Chip>
          <Chip>Capstone</Chip>
        </Stack>
      </Spec>
      <Spec label='direction="horizontal" · 16px · the common case' wide>
        <Stack direction="horizontal">
          <Avatar>
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
          <Stack gap="2" className="flex-1">
            <Text>Aarav Krishnan</Text>
            <Text size="sm" tone="secondary">
              aarav.k@sst.scaler.com · Batch of 2029
            </Text>
          </Stack>
          <Button variant="secondary" size="sm">
            View profile
          </Button>
        </Stack>
      </Spec>
      <Spec label='direction="horizontal" gap="6" · separated actions' wide>
        <Stack direction="horizontal" gap="6" wrap>
          <Button>Publish module</Button>
          <Button variant="tertiary">Save as draft</Button>
        </Stack>
      </Spec>
    </Stack>
}`,...(B=(A=c.parameters)==null?void 0:A.docs)==null?void 0:B.source},description:{story:"Rows centre their children on the cross axis: a toolbar, a person row, a pair of actions.",...(C=(T=c.parameters)==null?void 0:T.docs)==null?void 0:C.description}}};var H,D,P,N,F;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label='gap="8" > gap="2"' wide>
      <Stack gap="8">
        <Stack gap="2">
          <Heading as="p" size="eyebrow">
            Cohort 7 · Bengaluru
          </Heading>
          <Heading as="h3" size="3">
            Data Structures &amp; Algorithms
          </Heading>
          <Text size="sm" tone="secondary">
            14 modules · 62 graded problems · mentor Ritika Bansal
          </Text>
        </Stack>
        <Stack gap="2">
          <Heading as="p" size="eyebrow">
            Cohort 7 · Bengaluru
          </Heading>
          <Heading as="h3" size="3">
            Advanced Data Structures &amp; Algorithms — Segment Trees with Lazy Propagation, Week 11 makeup
            track
          </Heading>
          <Text size="sm" tone="secondary">
            6 modules · 24 graded problems · mentor Devansh Rao
          </Text>
        </Stack>
      </Stack>
    </Spec>
}`,...(P=(D=l.parameters)==null?void 0:D.docs)==null?void 0:P.source},description:{story:"Vertical rhythm is composed, not authored: the outer Stack separates groups, the inner one lines.",...(F=(N=l.parameters)==null?void 0:N.docs)==null?void 0:F.description}}};var W,j,K,R,L;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label='direction="horizontal" gap="2" wrap' wide>
      <Stack direction="horizontal" gap="2" wrap>
        {filters.map((f, i) => <Chip key={f} defaultSelected={i < 2}>
            {f}
          </Chip>)}
      </Stack>
    </Spec>
}`,...(K=(j=p.parameters)==null?void 0:j.docs)==null?void 0:K.source},description:{story:"`wrap` for a row whose length you do not control: a real applicant filter needs a second line.",...(L=(R=p.parameters)==null?void 0:R.docs)==null?void 0:L.description}}};var M,O,V,$,G;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const person = <>
        <Avatar>
          <AvatarFallback>AK</AvatarFallback>
        </Avatar>
        <Stack gap="2">
          <Text>Aarav Krishnan</Text>
          <Text size="sm" tone="secondary">
            Resubmitted 6 Mar 2026, 01:15 AM after the academic-integrity review cleared the original
            submission with no finding against it
          </Text>
        </Stack>
      </>;
    return <Stack gap="8">
        <Spec label='align="start"' wide>
          <Stack direction="horizontal" align="start">
            {person}
          </Stack>
        </Spec>
        <Spec label="default (centred), for comparison" wide>
          <Stack direction="horizontal">{person}</Stack>
        </Spec>
        <Spec label='align="end" gap="2"' wide>
          <Stack direction="horizontal" gap="2" align="end" wrap>
            <Heading as="p" size="1" className="tabular-nums">
              ₹19,50,000
            </Heading>
            <Text size="sm" tone="secondary">
              median CTC, Batch of 2028
            </Text>
          </Stack>
        </Spec>
      </Stack>;
  }
}`,...(V=(O=d.parameters)==null?void 0:O.docs)==null?void 0:V.source},description:{story:'`align="start"` puts the avatar with the FIRST line; `align="end"` sits a value and its unit on one edge.',...(G=($=d.parameters)==null?void 0:$.docs)==null?void 0:G.description}}};var I,_,q,J,Q;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label='direction="horizontal" justify="between"' wide>
      <Stack direction="horizontal" justify="between" wrap>
        <Stack gap="2">
          <Heading as="p" size="eyebrow">
            Week 6 · Data Structures &amp; Algorithms
          </Heading>
          <Text size="sm" tone="secondary">
            84 of 92 submissions graded
          </Text>
        </Stack>
        <Button variant="secondary" size="sm">
          Publish grades
        </Button>
      </Stack>
    </Spec>
}`,...(q=(_=m.parameters)==null?void 0:_.docs)==null?void 0:q.source},description:{story:'`justify="between"`: label left, action right, with no spacer element.',...(Q=(J=m.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var U,X,Y,Z,ee;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label='as="ol" gap="2"' wide>
      <Stack as="ol" gap="2" aria-label="Admission steps">
        {['Submit the application form', 'Sit the NSET', 'Personal interview', 'Offer and fee payment'].map((s, i) => <Text as="li" key={s}>
              {i + 1}. {s}
            </Text>)}
      </Stack>
    </Spec>
}`,...(Y=(X=u.parameters)==null?void 0:X.docs)==null?void 0:Y.source},description:{story:'`as="ul"` for a list that is spaced like a Stack. Each child is a real `<li>`.',...(ee=(Z=u.parameters)==null?void 0:Z.docs)==null?void 0:ee.description}}};export{u as AsList,m as Between,d as CrossAxisAlignment,c as Horizontal,l as Nesting,h as Playground,o as VerticalGaps,p as Wrap,Pe as __namedExportsOrder,De as default};
