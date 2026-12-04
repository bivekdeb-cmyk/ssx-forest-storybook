import{r as e}from"./iframe-DXbzFobU.js";import{A as d,a as i,b as s,c as l}from"./Accordion-OFi8ao5e.js";import{S as m,a as O}from"./story-layout-Dyssaz6G.js";import{C as P}from"./Code-Cdy01-zo.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-BGvnaNgq.js";import"./index-DNOizJem.js";import"./index-Df4SqoBz.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-CRgv3NI2.js";import"./index-DXKGQdte.js";import"./index-M2RG5F6j.js";import"./index-DpMICyTS.js";import"./cn-HysEarNk.js";const p=[{value:"fees",title:"What does the B.Sc CS & AI programme cost, and when is each instalment due?",content:"Tuition for the Batch of 2029 is ₹5,50,000 per year, billed in two instalments — ₹2,75,000 within 14 days of seat confirmation and ₹2,75,000 by 30 Nov. Hostel and mess are billed separately at ₹1,80,000 per year. Nothing is charged before you accept the seat."},{value:"deferred",title:"Is there an income-share or deferred-payment option?",content:"Yes. The deferred plan moves 60% of tuition to after you are placed, capped at 17% of CTC for 24 months and never starting below ₹8,00,000 annual CTC. Applications for it close two weeks after seat confirmation and are assessed by the financial aid committee, not by admissions."},{value:"nset",title:"What happens to my application if the NSET score is borderline?",content:"Borderline scripts go to a second reader, and you are invited to a 30-minute problem-solving interview instead of being rejected on the number alone. You may retake the NSET once in the same admission cycle; the higher of the two scores stands."},{value:"refund",title:"Can I withdraw after paying, and what is refunded?",content:"Withdraw before the cohort start date and the full first instalment less ₹25,000 in processing is refunded within 21 working days. After classes begin, refunds follow the UGC pro-rata schedule published in the admission letter. Hostel deposits are refunded in full either way."}],W=["multiple","single"],j=["h2","h3","h4","h5","h6"],ie={title:"Molecules/Accordion",component:d,tags:["autodocs"],parameters:{docs:{description:{component:["Stacked headers that each reveal a panel: FAQs and secondary detail. Do NOT hide anything a","person must read to finish the task. Each header is a real button inside a heading","(`headingLevel`); the chevron is aria-hidden. Arrow keys, Home and End move between headers.","",'`type="multiple"` (default, the HTML\'s behaviour) toggles each item on its own; `type="single"`',"keeps one open and is `collapsible` by default. The panel animates its real height and does","not animate under reduced motion. The flat `items` form maps onto a Storyblok FAQ blok."].join(`
`)}}},args:{type:"multiple",collapsible:!0,disabled:!1,headingLevel:"h3",defaultValue:"fees",items:p},argTypes:{type:{control:"select",options:W},collapsible:{control:"boolean",description:"`single` only."},disabled:{control:"boolean"},headingLevel:{control:"select",options:j},defaultValue:{control:"select",options:["",...p.map(t=>t.value)]},dir:{control:"select",options:["ltr","rtl"]},items:{control:"object"},className:{control:"text"}},render:t=>e.createElement("div",{style:{maxWidth:720}},e.createElement(d,{key:`${t.type}-${String(t.defaultValue)}`,...t}))},c={},n={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,{label:"admissions & fees FAQ · click a header to toggle",wide:!0},e.createElement(d,{defaultValue:["fees"]},p.map(t=>e.createElement(i,{key:t.value,value:t.value},e.createElement(s,{headingLevel:"h4"},t.title),e.createElement(l,null,e.createElement("p",null,t.content))))))},a={parameters:{controls:{disable:!0}},render:()=>e.createElement(O,null,e.createElement(m,{label:"collapsed and expanded, side by side",wide:!0},e.createElement(d,{defaultValue:["open"]},e.createElement(i,{value:"closed"},e.createElement(s,{headingLevel:"h4"},'Collapsed · aria-expanded="false"'),e.createElement(l,null,e.createElement("p",null,"Hidden until the header is activated."))),e.createElement(i,{value:"open"},e.createElement(s,{headingLevel:"h4"},'Expanded · aria-expanded="true", chevron rotated'),e.createElement(l,null,e.createElement("p",null,"The panel animates from 0 to its measured height (",e.createElement(P,null,"--radix-accordion-content-height"),"), so it opens to its real height without a hard-coded max-height."))),e.createElement(i,{value:"disabled",disabled:!0},e.createElement(s,{headingLevel:"h4"},"Disabled · intake closed for 2026"),e.createElement(l,null,e.createElement("p",null,"Never shown."))))),e.createElement(m,{label:"multi-paragraph panel · one gap token between paragraphs",wide:!0},e.createElement(d,{defaultValue:["p"]},e.createElement(i,{value:"p"},e.createElement(s,{headingLevel:"h4"},"How is the deferred plan assessed?"),e.createElement(l,null,e.createElement("p",null,"The financial aid committee reviews family income and the seat confirmation date."),e.createElement("p",null,"A decision is sent within 10 working days, and it does not affect your admission."))))))},o={args:{type:"single",defaultValue:"deferred"}},r={args:{items:p.map(({title:t,content:q})=>({title:t,content:q})),defaultValue:""}},se=["Playground","FourItemsFirstOpen","States","SingleCollapsible","FlatItemsForFaq"];var u,h,g;c.parameters={...c.parameters,docs:{...(u=c.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(g=(h=c.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var f,b,A,y,v;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label="admissions & fees FAQ · click a header to toggle" wide>
      <Accordion defaultValue={['fees']}>
        {FAQ.map(item => <AccordionItem key={item.value} value={item.value as string}>
            <AccordionTrigger headingLevel="h4">{item.title}</AccordionTrigger>
            <AccordionContent>
              <p>{item.content}</p>
            </AccordionContent>
          </AccordionItem>)}
      </Accordion>
    </Spec>
}`,...(A=(b=n.parameters)==null?void 0:b.docs)==null?void 0:A.source},description:{story:"The HTML's first specimen: four items, the first open by default. Compound API.",...(v=(y=n.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};var E,w,S,T,C;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="collapsed and expanded, side by side" wide>
        <Accordion defaultValue={['open']}>
          <AccordionItem value="closed">
            <AccordionTrigger headingLevel="h4">Collapsed · aria-expanded=&quot;false&quot;</AccordionTrigger>
            <AccordionContent>
              <p>Hidden until the header is activated.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="open">
            <AccordionTrigger headingLevel="h4">
              Expanded · aria-expanded=&quot;true&quot;, chevron rotated
            </AccordionTrigger>
            <AccordionContent>
              <p>
                The panel animates from 0 to its measured height (<Code>--radix-accordion-content-height</Code>),
                so it opens to its real height without a hard-coded max-height.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="disabled" disabled>
            <AccordionTrigger headingLevel="h4">Disabled · intake closed for 2026</AccordionTrigger>
            <AccordionContent>
              <p>Never shown.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Spec>
      <Spec label="multi-paragraph panel · one gap token between paragraphs" wide>
        <Accordion defaultValue={['p']}>
          <AccordionItem value="p">
            <AccordionTrigger headingLevel="h4">How is the deferred plan assessed?</AccordionTrigger>
            <AccordionContent>
              <p>The financial aid committee reviews family income and the seat confirmation date.</p>
              <p>A decision is sent within 10 working days, and it does not affect your admission.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Spec>
    </Stack>
}`,...(S=(w=a.parameters)==null?void 0:w.docs)==null?void 0:S.source},description:{story:"Collapsed and expanded side by side, plus a disabled item.",...(C=(T=a.parameters)==null?void 0:T.docs)==null?void 0:C.description}}};var k,x,I,F,L;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    type: 'single',
    defaultValue: 'deferred'
  }
}`,...(I=(x=o.parameters)==null?void 0:x.docs)==null?void 0:I.source},description:{story:'`type="single"`: opening one closes the other; collapsible by default.',...(L=(F=o.parameters)==null?void 0:F.docs)==null?void 0:L.description}}};var V,H,B,N,Q;r.parameters={...r.parameters,docs:{...(V=r.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    items: FAQ.map(({
      title,
      content
    }) => ({
      title,
      content
    })),
    defaultValue: ''
  }
}`,...(B=(H=r.parameters)==null?void 0:H.docs)==null?void 0:B.source},description:{story:"The flat form a Storyblok FAQ blok maps onto: `items={[{ title, content }]}`.",...(Q=(N=r.parameters)==null?void 0:N.docs)==null?void 0:Q.description}}};export{r as FlatItemsForFaq,n as FourItemsFirstOpen,c as Playground,o as SingleCollapsible,a as States,se as __namedExportsOrder,ie as default};
