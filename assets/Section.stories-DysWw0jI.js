import{r as e}from"./iframe-DXbzFobU.js";import{S as t}from"./Section-Bz5BpTxg.js";import{L as P}from"./story-layout-Dyssaz6G.js";import{S as i}from"./Stack-CoRfRXVN.js";import{a as C}from"./Container-3Y0nVBx6.js";import{H as m}from"./Heading-x1iac-Ro.js";import{T as M}from"./Text-BF6xVqE8.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";const q={title:"Layout/Section",component:t,tags:["autodocs"],parameters:{pageLevel:!0,docs:{description:{component:["The vertical rhythm of a page: breathing room above and below one band, and nothing else.","A Section never sets width, background or horizontal padding: colour goes on a full-bleed","parent, the measure comes from a `Container` inside. The three densities ARE the per-surface","recipes: `roomy` 96px marketing · `default` 64px student LMS · `tight` 32px admissions ops and","admin. Below `sm` (672px) each drops a rung: 48 / 40 / 24px."].join(`
`)}}},args:{density:"default"},argTypes:{density:{control:"inline-radio",options:["tight","default","roomy"]}}},d=({eyebrow:a,title:c,children:l})=>e.createElement(C,null,e.createElement("div",{className:"rounded-lg border border-border-decorative bg-surface p-5"},e.createElement(i,{gap:"2"},e.createElement(m,{as:"p",size:"eyebrow"},a),e.createElement(m,{as:"h2",size:"2"},c),e.createElement(M,{size:"sm",tone:"secondary"},l)))),o={render:a=>e.createElement("div",{className:"bg-surface-sunken"},e.createElement(t,{...a},e.createElement(d,{eyebrow:"Product band",title:"Term 3 modules"},"Change the density and watch the sunken field above and below this band.")))},n={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"bg-surface-sunken"},e.createElement(t,null,e.createElement(d,{eyebrow:"Section one",title:"Why SST is a four-year residential degree"},"64px sits above this band and 64px below it. The two sections are adjacent, so the seam between them measures 128px: the rhythm reads as one gap, not two.")),e.createElement(t,null,e.createElement(d,{eyebrow:"Section two",title:"What the Batch of 2029 curriculum covers"},"Nothing here declares a margin. Move either band to a different page and it arrives with the same rhythm intact.")))},r={parameters:{controls:{disable:!0}},render:()=>e.createElement(i,{gap:"8",className:"py-6"},[["roomy","96px · marketing and landing","Marketing band","A four-year residential degree in CS & AI","One idea per band, and enough air around it that the eye has nowhere else to go."],["default","64px · the student LMS","Product band","Term 3 modules","Quiet chrome, content is the hero. Two thirds of the air of the marketing band."],["tight","32px · admissions ops and internal consoles","Admin band","Round 2 applications","An operator triaging 4,318 applications needs rows on screen, not air."]].map(([a,c,l,j,z])=>e.createElement(i,{key:a,gap:"2"},e.createElement("div",{className:"px-gutter"},e.createElement(P,null,`density="${a}" · ${c}`)),e.createElement("div",{className:"bg-surface-sunken"},e.createElement(t,{density:a},e.createElement(d,{eyebrow:l,title:j},z))))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{"aria-labelledby":"fees-heading"},e.createElement(C,{width:"narrow"},e.createElement(i,{gap:"4"},e.createElement(m,{as:"h2",size:"2",id:"fees-heading"},"Fee structure, Batch of 2029"),e.createElement(M,{tone:"secondary"},"Screen readers list this band as a region called “Fee structure, Batch of 2029”, so a student can jump straight to it from the landmarks menu."))))},G=["Playground","Stacked","Densities","LabelledRegion"];var p,h,u;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <div className="bg-surface-sunken">
      <Section {...args}>
        <Band eyebrow="Product band" title="Term 3 modules">
          Change the density and watch the sunken field above and below this band.
        </Band>
      </Section>
    </div>
}`,...(u=(h=o.parameters)==null?void 0:h.docs)==null?void 0:u.source}}};var g,b,y,f,w;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="bg-surface-sunken">
      <Section>
        <Band eyebrow="Section one" title="Why SST is a four-year residential degree">
          64px sits above this band and 64px below it. The two sections are adjacent, so the seam
          between them measures 128px: the rhythm reads as one gap, not two.
        </Band>
      </Section>
      <Section>
        <Band eyebrow="Section two" title="What the Batch of 2029 curriculum covers">
          Nothing here declares a margin. Move either band to a different page and it arrives with the
          same rhythm intact.
        </Band>
      </Section>
    </div>
}`,...(y=(b=n.parameters)==null?void 0:b.docs)==null?void 0:y.source},description:{story:"Two adjacent sections: 64px above and below each band, so the seam between them is 128px.",...(w=(f=n.parameters)==null?void 0:f.docs)==null?void 0:w.description}}};var S,x,k,v,E;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap="8" className="py-6">
      {([['roomy', '96px · marketing and landing', 'Marketing band', 'A four-year residential degree in CS & AI', 'One idea per band, and enough air around it that the eye has nowhere else to go.'], ['default', '64px · the student LMS', 'Product band', 'Term 3 modules', 'Quiet chrome, content is the hero. Two thirds of the air of the marketing band.'], ['tight', '32px · admissions ops and internal consoles', 'Admin band', 'Round 2 applications', 'An operator triaging 4,318 applications needs rows on screen, not air.']] as const).map(([density, label, eyebrow, title, body]) => <Stack key={density} gap="2">
          <div className="px-gutter">
            <Label>{\`density="\${density}" · \${label}\`}</Label>
          </div>
          <div className="bg-surface-sunken">
            <Section density={density}>
              <Band eyebrow={eyebrow} title={title}>
                {body}
              </Band>
            </Section>
          </div>
        </Stack>)}
    </Stack>
}`,...(k=(x=r.parameters)==null?void 0:x.docs)==null?void 0:k.source},description:{story:"The three density recipes, one per surface. Narrow the canvas under 672px to see each step down.",...(E=(v=r.parameters)==null?void 0:v.docs)==null?void 0:E.description}}};var B,T,N,A,L;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Section aria-labelledby="fees-heading">
      <Container width="narrow">
        <Stack gap="4">
          <Heading as="h2" size="2" id="fees-heading">
            Fee structure, Batch of 2029
          </Heading>
          <Text tone="secondary">
            Screen readers list this band as a region called “Fee structure, Batch of 2029”, so a
            student can jump straight to it from the landmarks menu.
          </Text>
        </Stack>
      </Container>
    </Section>
}`,...(N=(T=s.parameters)==null?void 0:T.docs)==null?void 0:N.source},description:{story:"A named region: `aria-labelledby` pointing at the section's heading makes it a landmark.",...(L=(A=s.parameters)==null?void 0:A.docs)==null?void 0:L.description}}};export{r as Densities,s as LabelledRegion,o as Playground,n as Stacked,G as __namedExportsOrder,q as default};
