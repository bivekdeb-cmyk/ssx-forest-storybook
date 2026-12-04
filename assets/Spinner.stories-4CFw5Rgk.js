import{r as e}from"./iframe-DXbzFobU.js";import{S as n}from"./Spinner-CMYmeqP6.js";import{a as I,R as t,S as r,L as m,C as d}from"./story-layout-Dyssaz6G.js";import{B as a}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-DNOizJem.js";const F={title:"Atoms/Spinner",component:n,tags:["autodocs"],parameters:{docs:{description:{component:["For a wait whose shape you do not know. Anything under about 300ms should show nothing;","if you know how much is left, use ProgressBar.","","**The rule: small sizes use the dots loader; bigger sizes use the monogram.** `sm` (16px)","is six dots in a 2 × 3 grid, lit clockwise round the outside (the same loader a pending Switch shows); `md` (24), `lg` (40) and `xl` (64) are the monogram","drawing itself. Below about 20px the traced mark is a smudge, so the small size does not","try. Both draw in `currentColor`, run forward only, and hold still under reduced motion.",'The `role="status"` / `label` contract is the same for both.'].join(`
`)}}},args:{size:"sm"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg","xl"]},kind:{control:"inline-radio",options:[void 0,"dots","monogram"],description:"Leave unset: the size decides. Exists for a md/lg Button."},label:{control:"text"}}},i={},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,null,e.createElement(r,{label:"sm — 16, the six-dot grid"},e.createElement(n,{size:"sm"})),e.createElement(r,{label:"md — 24, the monogram"},e.createElement(n,{size:"md"})),e.createElement(r,{label:"lg — 40"},e.createElement(n,{size:"lg"})),e.createElement(r,{label:"xl — 64"},e.createElement(n,{size:"xl"})))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(I,null,e.createElement(t,null,e.createElement(r,{label:"sm — dots"},e.createElement(a,{size:"sm",loading:!0},"Save draft")),e.createElement(r,{label:"icon-sm — dots"},e.createElement(a,{size:"icon-sm",loading:!0,"aria-label":"Refreshing applicant list"})),e.createElement(r,{label:"md — monogram"},e.createElement(a,{size:"md",loading:!0},"Apply now")),e.createElement(r,{label:"lg — monogram"},e.createElement(a,{size:"lg",loading:!0},"Submitting your application")),e.createElement(r,{label:"icon-md — monogram"},e.createElement(a,{size:"icon-md",loading:!0,"aria-label":"Refreshing applicant list"}))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:8}},e.createElement(n,{label:null}),e.createElement("span",{style:{fontSize:"var(--font-size-sm)",color:"var(--content-secondary)"}},"Syncing attendance from the Bengaluru campus…"))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{align:"start"},e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:8}},e.createElement(m,null,"normal surface"),e.createElement(d,null,e.createElement(t,null,e.createElement(n,null),e.createElement(n,{size:"md"})))),e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:8}},e.createElement(m,null,"brand fill"),e.createElement(d,{style:{background:"var(--surface-brand-solid)",color:"var(--content-on-brand-solid)"}},e.createElement(t,null,e.createElement(n,null),e.createElement(n,{size:"md"})))),e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:8}},e.createElement(m,null,"surface-inverse"),e.createElement(d,{style:{background:"var(--surface-inverse)",color:"var(--content-inverse)"}},e.createElement(t,null,e.createElement(n,null),e.createElement(n,{size:"md"})))))},N=["Playground","Sizes","InAButton","InlineWithText","OnSurfaces"];var p,u,g;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(g=(u=i.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var b,S,f,h,E;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="sm — 16, the six-dot grid">
        <Spinner size="sm" />
      </Spec>
      <Spec label="md — 24, the monogram">
        <Spinner size="md" />
      </Spec>
      <Spec label="lg — 40">
        <Spinner size="lg" />
      </Spec>
      <Spec label="xl — 64">
        <Spinner size="xl" />
      </Spec>
    </Row>
}`,...(f=(S=o.parameters)==null?void 0:S.docs)==null?void 0:f.source},description:{story:`Mirrors the HTML preview's "Sizes" row: the six-dot grid at sm, the monogram above.`,...(E=(h=o.parameters)==null?void 0:h.docs)==null?void 0:E.description}}};var y,z,x,w,v;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Row>
        <Spec label="sm — dots">
          <Button size="sm" loading>
            Save draft
          </Button>
        </Spec>
        <Spec label="icon-sm — dots">
          <Button size="icon-sm" loading aria-label="Refreshing applicant list" />
        </Spec>
        <Spec label="md — monogram">
          <Button size="md" loading>
            Apply now
          </Button>
        </Spec>
        <Spec label="lg — monogram">
          <Button size="lg" loading>
            Submitting your application
          </Button>
        </Spec>
        <Spec label="icon-md — monogram">
          <Button size="icon-md" loading aria-label="Refreshing applicant list" />
        </Spec>
      </Row>
    </Stack>
}`,...(x=(z=l.parameters)==null?void 0:z.docs)==null?void 0:x.source},description:{story:"`<Button loading>` follows the same rule: `sm` / `icon-sm` get the six-dot grid,\n`md` / `lg` / `icon-md` / `icon-lg` get the monogram (at 16px that is the\nsolid silhouette inking upward, as the HTML `.btn.is-loading` draws it).",...(v=(w=l.parameters)==null?void 0:w.docs)==null?void 0:v.description}}};var B,R,k;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  }}>
      <Spinner label={null} />
      <span style={{
      fontSize: 'var(--font-size-sm)',
      color: 'var(--content-secondary)'
    }}>
        Syncing attendance from the Bengaluru campus…
      </span>
    </span>
}`,...(k=(R=c.parameters)==null?void 0:R.docs)==null?void 0:k.source}}};var L,C,T,A,D;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row align="start">
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        <Label>normal surface</Label>
        <Card>
          <Row>
            <Spinner />
            <Spinner size="md" />
          </Row>
        </Card>
      </div>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        <Label>brand fill</Label>
        <Card style={{
        background: 'var(--surface-brand-solid)',
        color: 'var(--content-on-brand-solid)'
      }}>
          <Row>
            <Spinner />
            <Spinner size="md" />
          </Row>
        </Card>
      </div>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        <Label>surface-inverse</Label>
        <Card style={{
        background: 'var(--surface-inverse)',
        color: 'var(--content-inverse)'
      }}>
          <Row>
            <Spinner />
            <Spinner size="md" />
          </Row>
        </Card>
      </div>
    </Row>
}`,...(T=(C=s.parameters)==null?void 0:C.docs)==null?void 0:T.source},description:{story:"No colour modifier: both kinds draw in currentColor, so the surface decides.",...(D=(A=s.parameters)==null?void 0:A.docs)==null?void 0:D.description}}};export{l as InAButton,c as InlineWithText,s as OnSurfaces,i as Playground,o as Sizes,N as __namedExportsOrder,F as default};
