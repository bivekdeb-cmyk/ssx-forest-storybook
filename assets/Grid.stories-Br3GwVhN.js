import{r as e}from"./iframe-DXbzFobU.js";import{a as m,G as s}from"./Grid-ptAGl_nH.js";import{S as p}from"./story-layout-Dyssaz6G.js";import{C as t,a as h}from"./Card-CqkBbPll.js";import{S as b}from"./Stack-CoRfRXVN.js";import{H as u}from"./Heading-x1iac-Ro.js";import{T as V}from"./Text-BF6xVqE8.js";import{B as W}from"./Badge-P2GY3A_H.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";const le={title:"Layout/Grid",component:s,subcomponents:{GridItem:m},tags:["autodocs"],parameters:{docs:{description:{component:["Two-dimensional layout in four fixed recipes: `auto` fills itself (tracks of at least 220px),","`2` / `3` / `4` are equal columns from `md` (1056px). **Every recipe is one column on a small","screen**; the multi-column arrangement is the enhancement a wide viewport earns. Gutters are the","three surface densities: `tight` 8px (ops) · `default` 16px (LMS) · `roomy` 32px (marketing).","A span lives on the child, `GridItem`, and collapses to full width below `md` with the columns."].join(`
`)}}},args:{columns:"auto",gap:"default"},argTypes:{columns:{control:"inline-radio",options:["auto","2","3","4"]},gap:{control:"inline-radio",options:["tight","default","roomy"]}}},J=[["Module 01","Arrays & Hashing","18 problems"],["Module 02","Two Pointers","12 problems"],["Module 03","Binary Search","15 problems"],["Module 04","Graphs & Traversals","21 problems"],["Module 05","Dynamic Programming","27 problems"],["Module 06","Segment Trees","9 problems"]],K=()=>e.createElement(e.Fragment,null,J.map(([r,a,n])=>e.createElement(t,{key:r,eyebrow:r,title:a,description:n}))),f={render:r=>e.createElement(s,{...r},e.createElement(K,null))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(p,{label:"auto-fill · minmax(220px, 1fr)",wide:!0},e.createElement(s,null,e.createElement(K,null)))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(b,{gap:"8"},e.createElement(p,{label:'columns="2" · side-by-side comparison',wide:!0},e.createElement(s,{columns:"2"},e.createElement(t,{eyebrow:"SST · Batch of 2029",title:"4-year residential UG in CS & AI",description:"Bengaluru campus · 1,100 hours of instruction · median CTC ₹19,50,000"}),e.createElement(t,{eyebrow:"SSB · Cohort 4",title:"AI-first business programme",description:"Case studies, GTM strategy, financial analysis · founder's office placements"}))),e.createElement(p,{label:'columns="3" · the marketing default',wide:!0},e.createElement(s,{columns:"3"},[["1,142","Students across SST cohorts 5, 6 and 7"],["₹19,50,000","Median CTC, Batch of 2028 placement drive"],["41","GSoC 2026 selections from SST and SSB combined"]].map(([r,a])=>e.createElement(t,{key:r},e.createElement(h,null,e.createElement(u,{as:"p",size:"2",className:"tabular-nums"},r),e.createElement(V,{size:"sm",tone:"secondary"},a)))))),e.createElement(p,{label:'columns="4" · dense admin metrics',wide:!0},e.createElement(s,{columns:"4"},[["Applications","4,318","info","Open"],["Screened","2,907","success","On track"],["Interviews","861","warning","Behind"],["Offers","214","brand","Rolling"]].map(([r,a,n,Q])=>e.createElement(t,{key:r},e.createElement(h,null,e.createElement(u,{as:"p",size:"eyebrow"},r),e.createElement(u,{as:"p",size:"3",className:"tabular-nums"},a),e.createElement(W,{tone:n,className:"self-start"},Q)))))))},g=({label:r,value:a})=>e.createElement("div",{className:"rounded-lg border border-border-decorative bg-surface p-4"},e.createElement(b,{gap:"2"},e.createElement(u,{as:"p",size:"eyebrow"},r),e.createElement(u,{as:"p",size:"3",className:"tabular-nums"},a))),l={parameters:{controls:{disable:!0}},render:()=>e.createElement(b,{gap:"8"},[["tight","8px · the admissions ops density"],["default","16px · the student LMS density"],["roomy","32px · the marketing density"]].map(([r,a])=>e.createElement(p,{key:r,label:`columns="3" gap="${r}" · ${a}`,wide:!0},e.createElement(s,{columns:"3",gap:r},e.createElement(g,{label:"Applications",value:"4,318"}),e.createElement(g,{label:"Screened",value:"2,907"}),e.createElement(g,{label:"Offers",value:"214"})))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(s,{columns:"4"},e.createElement(m,{span:"2",asChild:!0},e.createElement(t,{eyebrow:"Google Summer of Code 2026",title:"14 SST students selected from 15,000+ global applicants",titleAs:"h3",description:"This tile takes two of the four tracks. Nothing about the card knows that: the span lives on the grid child."})),e.createElement(t,{eyebrow:"Hiring partners",title:"1,200+"}),e.createElement(t,{eyebrow:"Highest CTC",title:"₹1.24 Cr"}),e.createElement(m,{span:"3",asChild:!0},e.createElement(t,{eyebrow:"Industry immersion",description:'Three tracks wide: span="3".'})),e.createElement(t,{eyebrow:"GSoC",title:"41"}),e.createElement(m,{span:"full",asChild:!0},e.createElement(t,{eyebrow:"Placement report",description:'Edge to edge across every track, whatever the track count: span="full" is grid-column 1 / -1.'})))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(s,{as:"ul",columns:"3","aria-label":"Term 3 modules"},J.map(([r,a,n])=>e.createElement(m,{as:"li",key:r,className:"flex"},e.createElement(t,{eyebrow:r,title:a,description:n,className:"flex-1"}))))},ce=["Playground","Auto","FixedColumns","Gutters","Spans","AsList"];var y,S,C;f.parameters={...f.parameters,docs:{...(y=f.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: args => <Grid {...args}>
      <ModuleCards />
    </Grid>
}`,...(C=(S=f.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};var w,E,G,x,B;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label="auto-fill · minmax(220px, 1fr)" wide>
      <Grid>
        <ModuleCards />
      </Grid>
    </Spec>
}`,...(G=(E=o.parameters)==null?void 0:E.docs)==null?void 0:G.source},description:{story:'`columns="auto"`: the count is derived from the width, not declared. Resize the canvas.',...(B=(x=o.parameters)==null?void 0:x.docs)==null?void 0:B.description}}};var k,T,v,I,A;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap="8">
      <Spec label='columns="2" · side-by-side comparison' wide>
        <Grid columns="2">
          <Card eyebrow="SST · Batch of 2029" title="4-year residential UG in CS & AI" description="Bengaluru campus · 1,100 hours of instruction · median CTC ₹19,50,000" />
          <Card eyebrow="SSB · Cohort 4" title="AI-first business programme" description="Case studies, GTM strategy, financial analysis · founder's office placements" />
        </Grid>
      </Spec>
      <Spec label='columns="3" · the marketing default' wide>
        <Grid columns="3">
          {([['1,142', 'Students across SST cohorts 5, 6 and 7'], ['₹19,50,000', 'Median CTC, Batch of 2028 placement drive'], ['41', 'GSoC 2026 selections from SST and SSB combined']] as const).map(([v, d]) => <Card key={v}>
              <CardBody>
                <Heading as="p" size="2" className="tabular-nums">
                  {v}
                </Heading>
                <Text size="sm" tone="secondary">
                  {d}
                </Text>
              </CardBody>
            </Card>)}
        </Grid>
      </Spec>
      <Spec label='columns="4" · dense admin metrics' wide>
        <Grid columns="4">
          {([['Applications', '4,318', 'info', 'Open'], ['Screened', '2,907', 'success', 'On track'], ['Interviews', '861', 'warning', 'Behind'], ['Offers', '214', 'brand', 'Rolling']] as const).map(([k, v, tone, status]) => <Card key={k}>
              <CardBody>
                <Heading as="p" size="eyebrow">
                  {k}
                </Heading>
                <Heading as="p" size="3" className="tabular-nums">
                  {v}
                </Heading>
                <Badge tone={tone} className="self-start">
                  {status}
                </Badge>
              </CardBody>
            </Card>)}
        </Grid>
      </Spec>
    </Stack>
}`,...(v=(T=i.parameters)==null?void 0:T.docs)==null?void 0:v.source},description:{story:"Two, three and four equal columns from `md`; a single column below it.",...(A=(I=i.parameters)==null?void 0:I.docs)==null?void 0:A.description}}};var M,N,H,z,O;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap="8">
      {([['tight', '8px · the admissions ops density'], ['default', '16px · the student LMS density'], ['roomy', '32px · the marketing density']] as const).map(([gap, label]) => <Spec key={gap} label={\`columns="3" gap="\${gap}" · \${label}\`} wide>
          <Grid columns="3" gap={gap}>
            <Stat label="Applications" value="4,318" />
            <Stat label="Screened" value="2,907" />
            <Stat label="Offers" value="214" />
          </Grid>
        </Spec>)}
    </Stack>
}`,...(H=(N=l.parameters)==null?void 0:N.docs)==null?void 0:H.source},description:{story:"The three gutters are the three surface densities.",...(O=(z=l.parameters)==null?void 0:z.docs)==null?void 0:O.description}}};var L,P,$,F,R;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid columns="4">
      <GridItem span="2" asChild>
        <Card eyebrow="Google Summer of Code 2026" title="14 SST students selected from 15,000+ global applicants" titleAs="h3" description="This tile takes two of the four tracks. Nothing about the card knows that: the span lives on the grid child." />
      </GridItem>
      <Card eyebrow="Hiring partners" title="1,200+" />
      <Card eyebrow="Highest CTC" title="₹1.24 Cr" />
      <GridItem span="3" asChild>
        <Card eyebrow="Industry immersion" description='Three tracks wide: span="3".' />
      </GridItem>
      <Card eyebrow="GSoC" title="41" />
      <GridItem span="full" asChild>
        <Card eyebrow="Placement report" description='Edge to edge across every track, whatever the track count: span="full" is grid-column 1 / -1.' />
      </GridItem>
    </Grid>
}`,...($=(P=c.parameters)==null?void 0:P.docs)==null?void 0:$.source},description:{story:'A bento: a `span="2"` hero tile, a `span="3"` band and a `span="full"` footer across a four-column grid.',...(R=(F=c.parameters)==null?void 0:F.docs)==null?void 0:R.description}}};var q,U,_,j,D;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid as="ul" columns="3" aria-label="Term 3 modules">
      {modules.map(([eyebrow, title, description]) => <GridItem as="li" key={eyebrow} className="flex">
          <Card eyebrow={eyebrow} title={title} description={description} className="flex-1" />
        </GridItem>)}
    </Grid>
}`,...(_=(U=d.parameters)==null?void 0:U.docs)==null?void 0:_.source},description:{story:'`as="ul"` with `GridItem as="li"`: a grid of cards that is announced as a list of six.',...(D=(j=d.parameters)==null?void 0:j.docs)==null?void 0:D.description}}};export{d as AsList,o as Auto,i as FixedColumns,l as Gutters,f as Playground,c as Spans,ce as __namedExportsOrder,le as default};
