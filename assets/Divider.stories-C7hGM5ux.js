import{r as e}from"./iframe-DXbzFobU.js";import{D as t}from"./Divider-Be0gdJGf.js";import{S as i,a as S}from"./story-layout-Dyssaz6G.js";import{T as n}from"./Text-BF6xVqE8.js";import{H as d}from"./Heading-x1iac-Ro.js";import{B as a}from"./Button-lBOCrm8L.js";import{n as B}from"./DotsThree.es-B2oeg6UW.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";import"./IconBase.es-CGWPJQ8M.js";const F={title:"Atoms/Divider",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["A line between two things that are already spatially separated — reach for spacing first.",'Decorative by default (`role="none"`); `decorative={false}` is a semantic `<hr>`. With','children it is the labelled form ("or continue with"), whose words are read. The vertical',"divider needs a stretching flex parent."].join(`
`)}}},args:{orientation:"horizontal",decorative:!0},argTypes:{orientation:{control:"inline-radio",options:["horizontal","vertical"]}}},o={render:r=>e.createElement("div",{style:{display:"flex",flexDirection:r.orientation==="vertical"?"row":"column",height:r.orientation==="vertical"?48:void 0,maxWidth:480}},e.createElement(n,null,"Before"),e.createElement(t,{...r}),e.createElement(n,null,"After"))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(i,{label:"between two content groups",wide:!0},e.createElement("div",{style:{maxWidth:560}},e.createElement(n,null,"Data Structures & Algorithms — Week 6"),e.createElement(n,{size:"sm",tone:"secondary"},"Segment trees, Fenwick trees, offline queries"),e.createElement(t,{decorative:!1}),e.createElement(n,null,"System Design — Week 6"),e.createElement(n,{size:"sm",tone:"secondary"},"Consistent hashing and request routing")))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(S,null,e.createElement(i,{label:"between two metrics"},e.createElement("div",{className:"flex flex-wrap gap-y-4 max-sm:gap-x-6"},[["Median CTC","₹19,50,000"],["Highest CTC","₹1,04,00,000"],["Placed in 90 days","94%"]].map(([r,T],z)=>e.createElement(e.Fragment,{key:r},z>0?e.createElement(t,{orientation:"vertical",className:"max-sm:hidden"}):null,e.createElement("div",null,e.createElement(d,{as:"p",size:"eyebrow"},r),e.createElement(d,{as:"p",size:"2",className:"tabular-nums"},T)))))),e.createElement(i,{label:"between two toolbar clusters"},e.createElement("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:4}},e.createElement(a,{variant:"tertiary",size:"sm"},"Shortlist"),e.createElement(a,{variant:"tertiary",size:"sm"},"Schedule interview"),e.createElement(t,{orientation:"vertical"}),e.createElement(a,{variant:"tertiary",size:"sm"},"Export CSV"),e.createElement(a,{variant:"tertiary",size:"icon-sm","aria-label":"More actions"},e.createElement(B,{weight:"bold"})))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(S,null,e.createElement(i,{label:"the admissions sign-in separator"},e.createElement("div",{style:{display:"grid",gap:16,maxWidth:480}},e.createElement(a,{className:"w-full"},"Continue with your Scaler ID"),e.createElement(t,null,"or continue with"),e.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},e.createElement(a,{variant:"secondary"},"Google"),e.createElement(a,{variant:"secondary"},"GitHub"),e.createElement(a,{variant:"secondary"},"Institute email")))),e.createElement(i,{label:"a date separator in the mentor chat"},e.createElement("div",{style:{display:"grid",gap:8,maxWidth:480}},e.createElement(n,{size:"sm",tone:"secondary"},"Kavya Menon · Could you push the segment-tree lab before the review?"),e.createElement(t,null,"Wed, 4 Mar 2026"),e.createElement(n,{size:"sm",tone:"secondary"},"Aarav Krishnan · Pushed at 11:42 PM — sorry, the offline-query part took longer than I expected."),e.createElement(t,null,"Today"),e.createElement(n,{size:"sm",tone:"secondary"},"Kavya Menon · Reviewed. Two comments on the lazy propagation, otherwise good."))),e.createElement(i,{label:"a long label — the rules shrink first"},e.createElement("div",{style:{maxWidth:480}},e.createElement(t,null,"or continue with your Scaler School of Business institute email"))))},G=["Playground","Horizontal","Vertical","WithLabel"];var m,p,u;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: args.orientation === 'vertical' ? 'row' : 'column',
    height: args.orientation === 'vertical' ? 48 : undefined,
    maxWidth: 480
  }}>
      <Text>Before</Text>
      <Divider {...args} />
      <Text>After</Text>
    </div>
}`,...(u=(p=o.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var h,v,y;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label="between two content groups" wide>
      <div style={{
      maxWidth: 560
    }}>
        <Text>Data Structures &amp; Algorithms — Week 6</Text>
        <Text size="sm" tone="secondary">
          Segment trees, Fenwick trees, offline queries
        </Text>
        <Divider decorative={false} />
        <Text>System Design — Week 6</Text>
        <Text size="sm" tone="secondary">
          Consistent hashing and request routing
        </Text>
      </div>
    </Spec>
}`,...(y=(v=s.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var g,x,f;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="between two metrics">
        {/* Side by side from sm; on a phone the metrics wrap and the rules,
            which only mean something between neighbours, step aside. */}
        <div className="flex flex-wrap gap-y-4 max-sm:gap-x-6">
          {([['Median CTC', '₹19,50,000'], ['Highest CTC', '₹1,04,00,000'], ['Placed in 90 days', '94%']] as const).map(([k, v], i) => <React.Fragment key={k}>
              {i > 0 ? <Divider orientation="vertical" className="max-sm:hidden" /> : null}
              <div>
                <Heading as="p" size="eyebrow">
                  {k}
                </Heading>
                <Heading as="p" size="2" className="tabular-nums">
                  {v}
                </Heading>
              </div>
            </React.Fragment>)}
        </div>
      </Spec>
      <Spec label="between two toolbar clusters">
        <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 4
      }}>
          <Button variant="tertiary" size="sm">
            Shortlist
          </Button>
          <Button variant="tertiary" size="sm">
            Schedule interview
          </Button>
          <Divider orientation="vertical" />
          <Button variant="tertiary" size="sm">
            Export CSV
          </Button>
          <Button variant="tertiary" size="icon-sm" aria-label="More actions">
            <DotsThree weight="bold" />
          </Button>
        </div>
      </Spec>
    </Stack>
}`,...(f=(x=l.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var w,b,E;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="the admissions sign-in separator">
        <div style={{
        display: 'grid',
        gap: 16,
        maxWidth: 480
      }}>
          <Button className="w-full">Continue with your Scaler ID</Button>
          <Divider>or continue with</Divider>
          <div style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap'
        }}>
            <Button variant="secondary">Google</Button>
            <Button variant="secondary">GitHub</Button>
            <Button variant="secondary">Institute email</Button>
          </div>
        </div>
      </Spec>
      <Spec label="a date separator in the mentor chat">
        <div style={{
        display: 'grid',
        gap: 8,
        maxWidth: 480
      }}>
          <Text size="sm" tone="secondary">
            Kavya Menon · Could you push the segment-tree lab before the review?
          </Text>
          <Divider>Wed, 4 Mar 2026</Divider>
          <Text size="sm" tone="secondary">
            Aarav Krishnan · Pushed at 11:42 PM — sorry, the offline-query part took longer than I expected.
          </Text>
          <Divider>Today</Divider>
          <Text size="sm" tone="secondary">
            Kavya Menon · Reviewed. Two comments on the lazy propagation, otherwise good.
          </Text>
        </div>
      </Spec>
      <Spec label="a long label — the rules shrink first">
        <div style={{
        maxWidth: 480
      }}>
          <Divider>or continue with your Scaler School of Business institute email</Divider>
        </div>
      </Spec>
    </Stack>
}`,...(E=(b=c.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};export{s as Horizontal,o as Playground,l as Vertical,c as WithLabel,G as __namedExportsOrder,F as default};
