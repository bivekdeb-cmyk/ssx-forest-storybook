import{r as e}from"./iframe-DXbzFobU.js";import{C as F,a as n}from"./Container-3Y0nVBx6.js";import{L as l}from"./story-layout-Dyssaz6G.js";import{S as t}from"./Stack-CoRfRXVN.js";import{T as a}from"./Text-BF6xVqE8.js";import{a as j,A as W}from"./AspectRatio-cCLuw2dd.js";import{B as D}from"./Badge-P2GY3A_H.js";import{H as c}from"./Heading-x1iac-Ro.js";import{S as G}from"./Section-Bz5BpTxg.js";import{B as p}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./Spinner-CMYmeqP6.js";const te={title:"Layout/Container",component:n,subcomponents:{ContainerBleed:F},tags:["autodocs"],parameters:{pageLevel:!0,docs:{description:{component:["The horizontal counterpart to Section: it caps the measure, centres it, and holds the page","gutter (`px-gutter`: 16px on a phone, 24px from `sm`). No vertical padding (pair it with","Section) and it **never paints**: colour the full-bleed parent and put the Container inside.","Widths: `narrow` 72ch prose · `default` 1280px · `wide` 1584px dashboards. `ContainerBleed` is","one child that escapes to the viewport width; it is for centred marketing pages, not app shells."].join(`
`)}}},args:{width:"default"},argTypes:{width:{control:"inline-radio",options:["narrow","default","wide"]}}},d={render:P=>e.createElement("div",{className:"bg-surface-sunken py-6"},e.createElement(n,{...P},e.createElement("div",{className:"rounded-lg bg-surface-brand-subtle p-5"},e.createElement(a,{size:"sm",tone:"secondary"},"The tinted block is the Container's content box. The sunken strip either side is the gutter, and past the max width, the centring margin."))))},r={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"bg-surface-sunken py-6"},e.createElement(n,null,e.createElement("div",{className:"bg-surface-brand-subtle p-5"},e.createElement(t,{gap:"2"},e.createElement(c,{as:"p",size:"eyebrow"},"Container content"),e.createElement(a,{size:"sm",tone:"secondary"},"The coloured band stops 16px short of the parent on a phone and 24px from 672px. That strip is the only reason body copy is readable on a 320px screen.")))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"bg-surface-brand-subtle"},e.createElement(G,null,e.createElement(n,null,e.createElement(t,{gap:"6"},e.createElement(t,{gap:"2"},e.createElement(c,{as:"p",size:"eyebrow"},"Admissions · Batch of 2029"),e.createElement(c,{as:"h1",size:"1"},"Applications close 28 Feb 2026"),e.createElement(a,{tone:"secondary"},"The tinted band runs edge to edge. The heading does not: it stops where the container stops. Separating those two jobs is the point of Container being its own primitive.")),e.createElement(t,{direction:"horizontal",wrap:!0},e.createElement(p,null,"Start application"),e.createElement(p,{variant:"tertiary"},"Download brochure"))))))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{gap:"8",className:"py-6"},e.createElement(t,{gap:"2"},e.createElement("div",{className:"px-gutter"},e.createElement(l,null,'width="narrow" · 72ch · the prose measure')),e.createElement("div",{className:"bg-surface-sunken py-4"},e.createElement(n,{width:"narrow"},e.createElement("div",{className:"bg-surface p-5"},e.createElement(t,{gap:"2"},e.createElement(c,{as:"p",size:"eyebrow"},"SSB case study · Term 2"),e.createElement(a,{tone:"secondary"},"Sixty-eight characters is not a taste call. It is roughly the line length at which the eye can find the start of the next line without the head moving, and long-form admissions copy (fee structures, scholarship criteria, the academic-integrity policy) gets read start to finish or it gets misread.")))))),e.createElement(t,{gap:"2"},e.createElement("div",{className:"px-gutter"},e.createElement(l,null,'width="default" · 1280px')),e.createElement("div",{className:"bg-surface-sunken py-4"},e.createElement(n,null,e.createElement("div",{className:"bg-surface-brand-subtle p-5"},e.createElement(a,{size:"sm",tone:"secondary"},"The system default: marketing pages and the student LMS."))))),e.createElement(t,{gap:"2"},e.createElement("div",{className:"px-gutter"},e.createElement(l,null,'width="wide" · 1584px · dashboards and wide tables')),e.createElement("div",{className:"bg-surface-sunken py-4"},e.createElement(n,{width:"wide"},e.createElement("div",{className:"bg-surface-brand-subtle p-5"},e.createElement(t,{gap:"2"},e.createElement(c,{as:"p",size:"eyebrow"},"Admissions ops console"),e.createElement(a,{size:"sm",tone:"secondary"},"A nine-column applicant table has no reading measure to protect. Capping it at 1280px on a 1584px monitor throws away three columns of usable width.")))))))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"overflow-x-clip bg-surface-sunken py-6"},e.createElement(n,{width:"narrow"},e.createElement(t,null,e.createElement(a,{tone:"secondary"},"This paragraph is held at the 72ch measure by its container."),e.createElement(F,{asChild:!0},e.createElement(j,{ratio:"21:9",className:"rounded-none bg-surface-brand-subtle"},e.createElement(W,{className:"gap-2 p-5"},e.createElement(D,null,"ContainerBleed"),e.createElement(a,{size:"sm",tone:"secondary",className:"text-center"},"A campus panorama runs edge to edge, without the container losing its grip on the text above and below.")))),e.createElement(a,{tone:"secondary"},"And this one is back on the measure, because the bleed is a property of the one child that needs it, not of the container."))))},ae=["Playground","Gutter","PageRecipe","Widths","Bleed"];var m,h,u;d.parameters={...d.parameters,docs:{...(m=d.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <div className="bg-surface-sunken py-6">
      <Container {...args}>
        <div className="rounded-lg bg-surface-brand-subtle p-5">
          <Text size="sm" tone="secondary">
            The tinted block is the Container&apos;s content box. The sunken strip either side is the gutter,
            and past the max width, the centring margin.
          </Text>
        </div>
      </Container>
    </div>
}`,...(u=(h=d.parameters)==null?void 0:h.docs)==null?void 0:u.source}}};var g,b,y,f,w;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="bg-surface-sunken py-6">
      <Container>
        <div className="bg-surface-brand-subtle p-5">
          <Stack gap="2">
            <Heading as="p" size="eyebrow">
              Container content
            </Heading>
            <Text size="sm" tone="secondary">
              The coloured band stops 16px short of the parent on a phone and 24px from 672px. That strip
              is the only reason body copy is readable on a 320px screen.
            </Text>
          </Stack>
        </div>
      </Container>
    </div>
}`,...(y=(b=r.parameters)==null?void 0:b.docs)==null?void 0:y.source},description:{story:"The gutter: the band stops short of the full-bleed parent on both sides. That strip is `px-gutter`.",...(w=(f=r.parameters)==null?void 0:f.docs)==null?void 0:w.description}}};var x,v,E,S,k;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="bg-surface-brand-subtle">
      <Section>
        <Container>
          <Stack gap="6">
            <Stack gap="2">
              <Heading as="p" size="eyebrow">
                Admissions · Batch of 2029
              </Heading>
              <Heading as="h1" size="1">
                Applications close 28 Feb 2026
              </Heading>
              <Text tone="secondary">
                The tinted band runs edge to edge. The heading does not: it stops where the container
                stops. Separating those two jobs is the point of Container being its own primitive.
              </Text>
            </Stack>
            <Stack direction="horizontal" wrap>
              <Button>Start application</Button>
              <Button variant="tertiary">Download brochure</Button>
            </Stack>
          </Stack>
        </Container>
      </Section>
    </div>
}`,...(E=(v=s.parameters)==null?void 0:v.docs)==null?void 0:E.source},description:{story:"The canonical page recipe: full-bleed background › Section (rhythm) › Container (measure).",...(k=(S=s.parameters)==null?void 0:S.docs)==null?void 0:k.description}}};var T,N,C,B,z;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap="8" className="py-6">
      <Stack gap="2">
        <div className="px-gutter">
          <Label>width=&quot;narrow&quot; · 72ch · the prose measure</Label>
        </div>
        <div className="bg-surface-sunken py-4">
          <Container width="narrow">
            <div className="bg-surface p-5">
              <Stack gap="2">
                <Heading as="p" size="eyebrow">
                  SSB case study · Term 2
                </Heading>
                <Text tone="secondary">
                  Sixty-eight characters is not a taste call. It is roughly the line length at which the eye
                  can find the start of the next line without the head moving, and long-form admissions copy
                  (fee structures, scholarship criteria, the academic-integrity policy) gets read start to
                  finish or it gets misread.
                </Text>
              </Stack>
            </div>
          </Container>
        </div>
      </Stack>
      <Stack gap="2">
        <div className="px-gutter">
          <Label>width=&quot;default&quot; · 1280px</Label>
        </div>
        <div className="bg-surface-sunken py-4">
          <Container>
            <div className="bg-surface-brand-subtle p-5">
              <Text size="sm" tone="secondary">
                The system default: marketing pages and the student LMS.
              </Text>
            </div>
          </Container>
        </div>
      </Stack>
      <Stack gap="2">
        <div className="px-gutter">
          <Label>width=&quot;wide&quot; · 1584px · dashboards and wide tables</Label>
        </div>
        <div className="bg-surface-sunken py-4">
          <Container width="wide">
            <div className="bg-surface-brand-subtle p-5">
              <Stack gap="2">
                <Heading as="p" size="eyebrow">
                  Admissions ops console
                </Heading>
                <Text size="sm" tone="secondary">
                  A nine-column applicant table has no reading measure to protect. Capping it at 1280px on
                  a 1584px monitor throws away three columns of usable width.
                </Text>
              </Stack>
            </div>
          </Container>
        </div>
      </Stack>
    </Stack>
}`,...(C=(N=o.parameters)==null?void 0:N.docs)==null?void 0:C.source},description:{story:"`narrow` holds prose at 72ch; `wide` gives a dashboard the 1584px a nine-column table needs.",...(z=(B=o.parameters)==null?void 0:B.docs)==null?void 0:z.description}}};var A,H,L,R,q;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () =>
  // The page root clips x-overflow, as a real page should: \`vw\` counts a
  // classic scrollbar, so the bleed can be that much wider than the page.
  <div className="overflow-x-clip bg-surface-sunken py-6">
      <Container width="narrow">
        <Stack>
          <Text tone="secondary">This paragraph is held at the 72ch measure by its container.</Text>
          <ContainerBleed asChild>
            <AspectRatio ratio="21:9" className="rounded-none bg-surface-brand-subtle">
              <AspectRatioFill className="gap-2 p-5">
                <Badge>ContainerBleed</Badge>
                <Text size="sm" tone="secondary" className="text-center">
                  A campus panorama runs edge to edge, without the container losing its grip on the text
                  above and below.
                </Text>
              </AspectRatioFill>
            </AspectRatio>
          </ContainerBleed>
          <Text tone="secondary">
            And this one is back on the measure, because the bleed is a property of the one child that
            needs it, not of the container.
          </Text>
        </Stack>
      </Container>
    </div>
}`,...(L=(H=i.parameters)==null?void 0:H.docs)==null?void 0:L.source},description:{story:"`ContainerBleed`: one child escapes to the viewport width; its siblings stay on the measure.",...(q=(R=i.parameters)==null?void 0:R.docs)==null?void 0:q.description}}};export{i as Bleed,r as Gutter,s as PageRecipe,d as Playground,o as Widths,ae as __namedExportsOrder,te as default};
