import{r as e}from"./iframe-DXbzFobU.js";import{I as a}from"./IconButton-BV-lyKSZ.js";import{R as c,S as r,a as O}from"./story-layout-Dyssaz6G.js";import{n as d}from"./DotsThree.es-B2oeg6UW.js";import{m as p}from"./ArrowClockwise.es-CUW3fRor.js";import{s as q}from"./Bell.es-ClOfDSy1.js";import{l as $}from"./DownloadSimple.es-C24B-i3G.js";import{f as H}from"./MagnifyingGlass.es-xyw48p0M.js";import{n as u}from"./Plus.es-DhJCzxqf.js";import{n as L}from"./Star.es-CJU-1lZ0.js";import{n as C}from"./Trash.es-C6ddd_Am.js";import{n as T}from"./X.es-h_HL9d_h.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./Spinner-CMYmeqP6.js";import"./IconBase.es-CGWPJQ8M.js";const ie={title:"Atoms/IconButton",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A Button whose whole label is an icon, for dense toolbars and row actions. It is `Button`","with a square size — same variants, states and loading — and `aria-label` is **required** by","its type. Use the bold weight at `sm`. Never for a destructive action a user meets for the","first time. A pressed toggle is ToggleButton, not this."].join(`
`)}}},args:{"aria-label":"Add student to Cohort 7",variant:"primary",size:"md",children:e.createElement(u,null)},argTypes:{variant:{control:"inline-radio",options:["primary","secondary","tertiary","danger","neutral"]},size:{control:"inline-radio",options:["sm","md","lg"]},children:{control:!1}}},l={},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(c,null,e.createElement(r,{label:"primary"},e.createElement(a,{variant:"primary","aria-label":"Add student to Cohort 7"},e.createElement(u,null))),e.createElement(r,{label:"secondary"},e.createElement(a,{variant:"secondary","aria-label":"Search students"},e.createElement(H,null))),e.createElement(r,{label:"tertiary"},e.createElement(a,{variant:"tertiary","aria-label":"Download transcript"},e.createElement($,null))),e.createElement(r,{label:"danger"},e.createElement(a,{variant:"danger","aria-label":"Delete submission"},e.createElement(C,null))),e.createElement(r,{label:"neutral"},e.createElement(a,{variant:"neutral","aria-label":"Dismiss"},e.createElement(T,null))))},N=[["primary",u,"Add module"],["secondary",q,"Notifications"],["tertiary",T,"Close panel"],["danger",C,"Delete submission"]],n={parameters:{controls:{disable:!0}},render:()=>e.createElement(c,null,N.map(([m,G,P])=>["sm","md","lg"].map(o=>e.createElement(r,{key:m+o,label:`${m} · ${o}`},e.createElement(a,{variant:m,size:o,"aria-label":P},e.createElement(G,{weight:o==="sm"?"bold":"regular"}))))))},t={parameters:{controls:{disable:!0}},render:()=>e.createElement(c,null,e.createElement(r,{label:"tertiary · overflow"},e.createElement(a,{variant:"tertiary","aria-label":"More actions for Aarav Krishnan"},e.createElement(d,null))),e.createElement(r,{label:"secondary · overflow"},e.createElement(a,{variant:"secondary","aria-label":"More actions for Aarav Krishnan"},e.createElement(d,null))),e.createElement(r,{label:"in a row, with context"},e.createElement("div",{style:{display:"inline-flex",gap:4}},e.createElement(a,{variant:"tertiary",size:"sm","aria-label":"Star Aarav Krishnan"},e.createElement(L,{weight:"bold"})),e.createElement(a,{variant:"tertiary",size:"sm","aria-label":"Download Aarav Krishnan's transcript"},e.createElement($,{weight:"bold"})),e.createElement(a,{variant:"tertiary",size:"sm","aria-label":"More actions for Aarav Krishnan"},e.createElement(d,{weight:"bold"})))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(O,null,e.createElement(c,null,e.createElement(r,{label:"rest"},e.createElement(a,{variant:"secondary","aria-label":"Refresh applicant list"},e.createElement(p,null))),e.createElement(r,{label:"loading"},e.createElement(a,{variant:"primary",loading:!0,"aria-label":"Refreshing applicant list"},e.createElement(p,null))),e.createElement(r,{label:"disabled"},e.createElement(a,{variant:"secondary",disabled:!0,"aria-label":"Refresh applicant list"},e.createElement(p,null)))))},se=["Playground","Variants","Sizes","Overflow","States"];var b,y,v;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(v=(y=l.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var E,g,h;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="primary">
        <IconButton variant="primary" aria-label="Add student to Cohort 7">
          <Plus />
        </IconButton>
      </Spec>
      <Spec label="secondary">
        <IconButton variant="secondary" aria-label="Search students">
          <MagnifyingGlass />
        </IconButton>
      </Spec>
      <Spec label="tertiary">
        <IconButton variant="tertiary" aria-label="Download transcript">
          <DownloadSimple />
        </IconButton>
      </Spec>
      <Spec label="danger">
        <IconButton variant="danger" aria-label="Delete submission">
          <Trash />
        </IconButton>
      </Spec>
      <Spec label="neutral">
        <IconButton variant="neutral" aria-label="Dismiss">
          <X />
        </IconButton>
      </Spec>
    </Row>
}`,...(h=(g=i.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var S,w,f,B,I;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {GLYPHS.map(([variant, G, label]) => (['sm', 'md', 'lg'] as const).map(size => <Spec key={variant + size} label={\`\${variant} · \${size}\`}>
            <IconButton variant={variant} size={size} aria-label={label}>
              <G weight={size === 'sm' ? 'bold' : 'regular'} />
            </IconButton>
          </Spec>))}
    </Row>
}`,...(f=(w=n.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"sm 32 / md 40 / lg 48 — bold glyph at sm.",...(I=(B=n.parameters)==null?void 0:B.docs)==null?void 0:I.description}}};var A,R,z,D,x;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="tertiary · overflow">
        <IconButton variant="tertiary" aria-label="More actions for Aarav Krishnan">
          <DotsThree />
        </IconButton>
      </Spec>
      <Spec label="secondary · overflow">
        <IconButton variant="secondary" aria-label="More actions for Aarav Krishnan">
          <DotsThree />
        </IconButton>
      </Spec>
      <Spec label="in a row, with context">
        <div style={{
        display: 'inline-flex',
        gap: 4
      }}>
          <IconButton variant="tertiary" size="sm" aria-label="Star Aarav Krishnan">
            <Star weight="bold" />
          </IconButton>
          <IconButton variant="tertiary" size="sm" aria-label="Download Aarav Krishnan's transcript">
            <DownloadSimple weight="bold" />
          </IconButton>
          <IconButton variant="tertiary" size="sm" aria-label="More actions for Aarav Krishnan">
            <DotsThree weight="bold" />
          </IconButton>
        </div>
      </Spec>
    </Row>
}`,...(z=(R=t.parameters)==null?void 0:R.docs)==null?void 0:z.source},description:{story:'The "More actions" affordance, and a row toolbar with context in every name.',...(x=(D=t.parameters)==null?void 0:D.docs)==null?void 0:x.description}}};var K,k,M;s.parameters={...s.parameters,docs:{...(K=s.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Row>
        <Spec label="rest">
          <IconButton variant="secondary" aria-label="Refresh applicant list">
            <ArrowClockwise />
          </IconButton>
        </Spec>
        <Spec label="loading">
          <IconButton variant="primary" loading aria-label="Refreshing applicant list">
            <ArrowClockwise />
          </IconButton>
        </Spec>
        <Spec label="disabled">
          <IconButton variant="secondary" disabled aria-label="Refresh applicant list">
            <ArrowClockwise />
          </IconButton>
        </Spec>
      </Row>
    </Stack>
}`,...(M=(k=s.parameters)==null?void 0:k.docs)==null?void 0:M.source}}};export{t as Overflow,l as Playground,n as Sizes,s as States,i as Variants,se as __namedExportsOrder,ie as default};
