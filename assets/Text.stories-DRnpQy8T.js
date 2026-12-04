import{r as e}from"./iframe-DXbzFobU.js";import{T as t}from"./Text-BF6xVqE8.js";import{a as H,S as n,R}from"./story-layout-Dyssaz6G.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";const _={title:"Atoms/Text",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["Body copy and its colour roles. The tone is a **job**, not a shade — pick it by what the text",'is for. A heading is a `Heading`, not a bold `Text`. Tabular figures: `className="tabular-nums"`.'].join(`
`)}}},args:{children:"Every SST student ships a production capstone before graduating.",tone:"primary",size:"base"},argTypes:{tone:{control:"inline-radio",options:["primary","secondary","brand","disabled","link"]},size:{control:"inline-radio",options:["xs","sm","base","md","lg"]},as:{control:"inline-radio",options:["p","span","div","label","li"]}}},i={},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(H,{gap:20},e.createElement(n,{label:"primary — the thing itself"},e.createElement(t,{tone:"primary"},"Aarav Krishnan · SST-2029-0416")),e.createElement(n,{label:"secondary — supporting detail you still expect people to read"},e.createElement(t,{tone:"secondary"},"Submitted 4 Mar 2026, 11:42 PM · Cohort 7 · Bengaluru")),e.createElement(n,{label:"brand — a brand-weighted value inside running text"},e.createElement(t,{tone:"brand"},"Median CTC, Batch of 2028 — ₹19,50,000")),e.createElement(n,{label:"disabled — present but not currently actionable"},e.createElement(t,{tone:"disabled"},"Capstone review unlocks after Week 20")),e.createElement(n,{label:"link — link-coloured text that is NOT a link"},e.createElement(t,{tone:"link"},"₹19,50,000 median CTC")))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(H,{gap:20},[["xs","xs · caption 12px — fine print, legal, timestamps, counters (the floor)"],["sm","sm · body-sm 13px — dense UI, table cells, help text"],["base","base · body 16px — default body, the whole product"],["md","md · body 16px — long-form reading: handbook, policy"],["lg","lg · body-lg 16 → 18px at sm — marketing lede, directly under a hero"]].map(([o,c])=>e.createElement(n,{key:o,label:c},e.createElement(t,{size:o},"Every SST student ships a production capstone before graduating."))),e.createElement(n,{label:"in situ — a lede at lg dropping into body at base",wide:!0},e.createElement("div",{style:{display:"grid",gap:12,maxWidth:560}},e.createElement(t,{size:"lg",tone:"secondary"},"A four-year residential undergraduate degree in Computer Science and Artificial Intelligence, built with the engineers who run production systems at scale."),e.createElement(t,null,"Students join a Bengaluru cohort of roughly 120, live on campus, and ship real software from the first term. The Batch of 2029 opens for applications on 14 January 2026 and closes on 30 April 2026."))))},a={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gap:8,maxWidth:560}},e.createElement(t,null,"Total payable today: ₹25,000 (one-time admission fee)."),e.createElement(t,{size:"xs",tone:"secondary"},"The admission fee is non-refundable once the offer is accepted. Fees are inclusive of GST at 18%. Scholarship amounts are adjusted against the Year 1 tuition fee and are subject to the terms in the offer letter."))},Y=[["Tuition fee — Year 1","₹4,50,000"],["Hostel & mess — annual","₹1,20,000"],["One-time admission fee","₹25,000"],["Median CTC — Batch of 2028","₹19,50,000"],["Highest CTC — Batch of 2028","₹1,04,00,000"],["Applications received","12,480"]],r={argTypes:{as:{control:!1},children:{control:!1},htmlFor:{control:!1}},render:({tone:o,size:c})=>e.createElement(R,{align:"start"},[!0,!1].map(p=>e.createElement(n,{key:String(p),label:p?"with tabular-nums":"without — digits jitter"},e.createElement("ul",{style:{listStyle:"none",margin:0,padding:0,width:"100%",maxWidth:320,display:"grid",gap:8}},Y.map(([u,I])=>e.createElement(t,{as:"li",key:u,tone:o,size:c,style:{display:"flex",justifyContent:"space-between"}},e.createElement("span",null,u),e.createElement("span",{className:p?"tabular-nums":void 0},I)))))))},s={args:{tone:"secondary",size:"sm",children:"Last synced from the admissions console 6 minutes ago"}},q=["Playground","Tones","Sizes","FinePrint","TabularNumbers","FromCmsStrings"];var m,h,g;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(g=(h=i.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var b,y,f;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={20}>
      <Spec label="primary — the thing itself">
        <Text tone="primary">Aarav Krishnan · SST-2029-0416</Text>
      </Spec>
      <Spec label="secondary — supporting detail you still expect people to read">
        <Text tone="secondary">Submitted 4 Mar 2026, 11:42 PM · Cohort 7 · Bengaluru</Text>
      </Spec>
      <Spec label="brand — a brand-weighted value inside running text">
        <Text tone="brand">Median CTC, Batch of 2028 — ₹19,50,000</Text>
      </Spec>
      <Spec label="disabled — present but not currently actionable">
        <Text tone="disabled">Capstone review unlocks after Week 20</Text>
      </Spec>
      <Spec label="link — link-coloured text that is NOT a link">
        <Text tone="link">₹19,50,000 median CTC</Text>
      </Spec>
    </Stack>
}`,...(f=(y=l.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var x,T,S;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={20}>
      {([['xs', 'xs · caption 12px — fine print, legal, timestamps, counters (the floor)'], ['sm', 'sm · body-sm 13px — dense UI, table cells, help text'], ['base', 'base · body 16px — default body, the whole product'], ['md', 'md · body 16px — long-form reading: handbook, policy'], ['lg', 'lg · body-lg 16 → 18px at sm — marketing lede, directly under a hero']] as const).map(([size, label]) => <Spec key={size} label={label}>
          <Text size={size}>Every SST student ships a production capstone before graduating.</Text>
        </Spec>)}
      <Spec label="in situ — a lede at lg dropping into body at base" wide>
        <div style={{
        display: 'grid',
        gap: 12,
        maxWidth: 560
      }}>
          <Text size="lg" tone="secondary">
            A four-year residential undergraduate degree in Computer Science and Artificial Intelligence, built
            with the engineers who run production systems at scale.
          </Text>
          <Text>
            Students join a Bengaluru cohort of roughly 120, live on campus, and ship real software from the first
            term. The Batch of 2029 opens for applications on 14 January 2026 and closes on 30 April 2026.
          </Text>
        </div>
      </Spec>
    </Stack>
}`,...(S=(T=d.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var w,E,k,v,C;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 8,
    maxWidth: 560
  }}>
      <Text>Total payable today: ₹25,000 (one-time admission fee).</Text>
      <Text size="xs" tone="secondary">
        The admission fee is non-refundable once the offer is accepted. Fees are inclusive of GST at 18%. Scholarship
        amounts are adjusted against the Year 1 tuition fee and are subject to the terms in the offer letter.
      </Text>
    </div>
}`,...(k=(E=a.parameters)==null?void 0:E.docs)==null?void 0:k.source},description:{story:`Fine print — a disclaimer, a legal line, the T&C under a fee — is
\`size="xs"\`: the caption role, 12px. That is the floor. There is no 10px
size: under 12px, text on a phone held at arm's length stops being
reliably readable, and fine print is exactly the text a person is
accountable for having read. Make it quieter with \`tone="secondary"\`, never
smaller.`,...(C=(v=a.parameters)==null?void 0:v.docs)==null?void 0:C.description}}};var B,z,j,F,A;r.parameters={...r.parameters,docs:{...(B=r.parameters)==null?void 0:B.docs,source:{originalSource:`{
  argTypes: {
    // \`table.disable\` only hides a row from the Docs props table — the
    // Controls panel still showed a live \`as\` control that this render never
    // reads (it always renders \`as="li"\`). \`control: false\` is what actually
    // switches the control off; \`children\` and \`htmlFor\` are unused by this
    // render too.
    as: {
      control: false
    },
    children: {
      control: false
    },
    htmlFor: {
      control: false
    }
  },
  render: ({
    tone,
    size
  }) => <Row align="start">
      {[true, false].map(tabular => <Spec key={String(tabular)} label={tabular ? 'with tabular-nums' : 'without — digits jitter'}>
          <ul style={{
        listStyle: 'none',
        margin: 0,
        padding: 0,
        width: '100%',
        maxWidth: 320,
        display: 'grid',
        gap: 8
      }}>
            {FEES.map(([k, v]) => <Text as="li" key={k} tone={tone} size={size} style={{
          display: 'flex',
          justifyContent: 'space-between'
        }}>
                <span>{k}</span>
                <span className={tabular ? 'tabular-nums' : undefined}>{v}</span>
              </Text>)}
          </ul>
        </Spec>)}
    </Row>
}`,...(j=(z=r.parameters)==null?void 0:z.docs)==null?void 0:j.source},description:{story:"Tabular figures are not a polish item: a column of numbers gets\n`tabular-nums`, which sets `font-variant-numeric: tabular-nums` so every\ndigit sits in the same advance width and a column of them lines up.\n\n`tone` and `size` in the Controls panel are wired to BOTH columns here (the\ncomparison itself — tabular vs not — is the point of the story, so it stays\nfixed; `as` is forced to `li` by the list structure, so its control is\nswitched off rather than left to silently do nothing).",...(A=(F=r.parameters)==null?void 0:F.docs)==null?void 0:A.description}}};var M,W,N,P,O;s.parameters={...s.parameters,docs:{...(M=s.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    tone: 'secondary' as const,
    size: 'sm' as const,
    children: 'Last synced from the admissions console 6 minutes ago'
  }
}`,...(N=(W=s.parameters)==null?void 0:W.docs)==null?void 0:N.source},description:{story:"Storyblok gives strings: `tone` and `size` straight from the blok.",...(O=(P=s.parameters)==null?void 0:P.docs)==null?void 0:O.description}}};export{a as FinePrint,s as FromCmsStrings,i as Playground,d as Sizes,r as TabularNumbers,l as Tones,q as __namedExportsOrder,_ as default};
