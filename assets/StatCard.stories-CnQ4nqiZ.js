import{r as e}from"./iframe-DXbzFobU.js";import{S as a}from"./StatCard-C4BNzPda.js";import{I as oe,W as se,F as ne}from"./stats-CyXPo8iD.js";import{L as ie}from"./index-HAugN19N.js";import{S as p}from"./story-layout-Dyssaz6G.js";import{P as ee}from"./PhotoFrame-CYoRghHf.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./parts-CAda-Qsg.js";import"./avatar-variants-DBYMeDQ2.js";import"./Badge-P2GY3A_H.js";import"./Heading-x1iac-Ro.js";import"./Text-BF6xVqE8.js";import"./Figure-nsn4dEiM.js";import"./LogoTile-Cf3Xyh8W.js";const re=ie,u=["plain","ruled","boxed"],ae=["sm","md","lg"],m=({children:r,min:te=220})=>e.createElement("div",{style:{display:"grid",gap:"var(--space-6)",gridTemplateColumns:`repeat(auto-fill, minmax(min(${te}px, 100%), 1fr))`,alignItems:"stretch"}},r),xe={title:"Marketing/StatCard",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["One figure and what it counts: **eyebrow · figure · label · description · source**, top to bottom.","The figure is a `Figure` (`size` and `tone` go to it: units a step down, the accent in `brand`); the","label is `Text sm secondary`, so on a photo it takes the on-image ink by itself. `plain`, `ruled` (a","hairline over it) or `boxed` (the sunken surface, 20px in; no fill on a photo or a plate). Every optional","slot omitted is a variant. The source row sits at the cell's foot, so logos line up in a `StatGroup`.","",'Markers: `data-slot="stat-card[-eyebrow|-value|-label|-description|-source]"`, `data-part="eyebrow |','figure | subline | description | logos"`, and `data-variant`, `data-size`, `data-tone` on the root.'].join(`
`)}}},args:{value:"₹19L",label:"average CTC, founding cohort",variant:"plain",size:"md",tone:"default",as:"div"},argTypes:{variant:{control:"inline-radio",options:u},size:{control:"inline-radio",options:ae},tone:{control:"inline-radio",options:["default","brand"]},as:{control:"inline-radio",options:["div","li","article"]},sourceLogo:{control:!1},definition:{control:!1}},render:r=>e.createElement("div",{style:{maxWidth:280}},e.createElement(a,{...r}))},t={},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,null,u.map(r=>e.createElement(p,{key:r,label:r},e.createElement(a,{variant:r,value:"52%+",label:"In Product and Founder’s Office"}))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,null,ae.map(r=>e.createElement(p,{key:r,label:`size ${r}`},e.createElement(a,{size:r,value:"₹1.2Cr",label:"highest CTC"}))))},n={args:{tone:"brand",value:"$1B+",label:"Combined valuations"}},i={args:{variant:"boxed",...oe[0]}},l={args:{variant:"ruled",size:"lg",...se[0]},render:r=>e.createElement("div",{style:{maxWidth:360}},e.createElement(ee,{src:re,ratio:"fill",scrim:!0,style:{padding:"var(--space-6)"}},e.createElement(a,{...r})))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,null,e.createElement(p,{label:"source text + note"},e.createElement(a,{variant:"ruled",value:"60%",label:"of MBA students",source:"Forbes India",sourceNote:"2026"})),e.createElement(p,{label:"logo, a different source name"},e.createElement(a,{variant:"ruled",value:"60%",label:"of MBA students",source:"Forbes, 2026",sourceLogo:ne})))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(ee,{src:re,ratio:"fill",scrim:!0,style:{padding:"var(--space-6)"}},e.createElement(m,{min:160},u.map(r=>e.createElement(a,{key:r,variant:r,eyebrow:r,value:"3×",label:"average salary hike"}))))},we=["Default","Variants","Sizes","BrandTone","BoxedWithEyebrow","WithSourceOnPhoto","SourceWithoutLogo","OnPhoto"];var b,h,g,v,f;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(g=(h=t.parameters)==null?void 0:h.docs)==null?void 0:g.source},description:{story:"The figure over its label.",...(f=(v=t.parameters)==null?void 0:v.docs)==null?void 0:f.description}}};var S,y,E,C,x;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Cells>
      {VARIANTS.map(variant => <Spec key={variant} label={variant}>
          <StatCard variant={variant} value="52%+" label="In Product and Founder’s Office" />
        </Spec>)}
    </Cells>
}`,...(E=(y=o.parameters)==null?void 0:y.docs)==null?void 0:E.source},description:{story:"The three shapes on the same figure.",...(x=(C=o.parameters)==null?void 0:C.docs)==null?void 0:x.description}}};var w,T,I,k,B;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Cells>
      {SIZES.map(size => <Spec key={size} label={\`size \${size}\`}>
          <StatCard size={size} value="₹1.2Cr" label="highest CTC" />
        </Spec>)}
    </Cells>
}`,...(I=(T=s.parameters)==null?void 0:T.docs)==null?void 0:I.source},description:{story:"`sm` h2 · `md` h1 · `lg` billboard-sm; the units a step down each.",...(B=(k=s.parameters)==null?void 0:k.docs)==null?void 0:B.description}}};var F,P,A,z,W;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    tone: 'brand',
    value: '$1B+',
    label: 'Combined valuations'
  }
}`,...(A=(P=n.parameters)==null?void 0:P.docs)==null?void 0:A.source},description:{story:'`tone="brand"`: the Innovation Lab\'s figures in the accent, units included.',...(W=(z=n.parameters)==null?void 0:z.docs)==null?void 0:W.description}}};var N,O,R,L,D;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    variant: 'boxed',
    ...INTERNSHIP[0]!
  }
}`,...(R=(O=i.parameters)==null?void 0:O.docs)==null?void 0:R.source},description:{story:"`boxed` with an eyebrow: one of the internship's boxes.",...(D=(L=i.parameters)==null?void 0:L.docs)==null?void 0:D.description}}};var M,V,_,$,H;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    variant: 'ruled',
    size: 'lg',
    ...WHY[0]!
  },
  render: args => <div style={{
    maxWidth: 360
  }}>
      <PhotoFrame src={DARK_SCENE} ratio="fill" scrim style={{
      padding: 'var(--space-6)'
    }}>
        <StatCard {...args} />
      </PhotoFrame>
    </div>
}`,...(_=(V=l.parameters)==null?void 0:V.docs)==null?void 0:_.source},description:{story:"`ruled` at `lg` with a description and a source (logo and note): one of the\nWhy breaker's spec figures, on a scrimmed photo, where everything inks white.",...(H=($=l.parameters)==null?void 0:$.docs)==null?void 0:H.description}}};var K,Y,Z,j,G;c.parameters={...c.parameters,docs:{...(K=c.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Cells>
      <Spec label="source text + note">
        <StatCard variant="ruled" value="60%" label="of MBA students" source="Forbes India" sourceNote="2026" />
      </Spec>
      <Spec label="logo, a different source name">
        <StatCard variant="ruled" value="60%" label="of MBA students" source="Forbes, 2026" sourceLogo={FORBES} />
      </Spec>
    </Cells>
}`,...(Z=(Y=c.parameters)==null?void 0:Y.docs)==null?void 0:Z.source},description:{story:"A source as words, with no logo; then a note alone.",...(G=(j=c.parameters)==null?void 0:j.docs)==null?void 0:G.description}}};var J,q,Q,U,X;d.parameters={...d.parameters,docs:{...(J=d.parameters)==null?void 0:J.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <PhotoFrame src={DARK_SCENE} ratio="fill" scrim style={{
    padding: 'var(--space-6)'
  }}>
      <Cells min={160}>
        {VARIANTS.map(variant => <StatCard key={variant} variant={variant} eyebrow={variant} value="3×" label="average salary hike" />)}
      </Cells>
    </PhotoFrame>
}`,...(Q=(q=d.parameters)==null?void 0:q.docs)==null?void 0:Q.source},description:{story:"Every shape on a photo: `boxed` drops its fill there (the photo, or a plate, is the box).",...(X=(U=d.parameters)==null?void 0:U.docs)==null?void 0:X.description}}};export{i as BoxedWithEyebrow,n as BrandTone,t as Default,d as OnPhoto,s as Sizes,c as SourceWithoutLogo,o as Variants,l as WithSourceOnPhoto,we as __namedExportsOrder,xe as default};
