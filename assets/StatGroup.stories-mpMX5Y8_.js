import{r}from"./iframe-DXbzFobU.js";import{S as t}from"./StatGroup-CATb-uO4.js";import{P as g,I as le,L as de,W as ce}from"./stats-CyXPo8iD.js";import{a as pe}from"./marketing-pdYE_-n-.js";import{L as ne}from"./index-HAugN19N.js";import{S as s}from"./StatCard-C4BNzPda.js";import{P as ie}from"./PhotoFrame-CYoRghHf.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./GlassPlate-BeGuYqlQ.js";import"./parts-CAda-Qsg.js";import"./avatar-variants-DBYMeDQ2.js";import"./Badge-P2GY3A_H.js";import"./Heading-x1iac-Ro.js";import"./Text-BF6xVqE8.js";import"./Figure-nsn4dEiM.js";import"./LogoTile-Cf3Xyh8W.js";const Ge={title:"Marketing/StatGroup",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["A row of `StatCard`s: two columns on a phone, `columns` (2, 3 or 4) from `sm`. `divided` draws a hairline","between the cells of a row (none between rows, so a row that wraps still reads). `plate` makes the group a",'`GlassPlate` (light, or `plateTone="dark"` for a pale photo): the type inside goes white. `as="ul"` makes','the cards list items; `as="dl"` makes each a term (`dt` label) and definition (`dd` figure).',"",'Markers: `data-slot="stat-group"`, `data-columns`, `data-divided`, `data-plate`. The cards are the cells.'].join(`
`)}}},args:{columns:4,divided:!1,plate:!1,plateTone:"light",as:"div"},argTypes:{columns:{control:"inline-radio",options:[2,3,4]},plateTone:{control:"inline-radio",options:["light","dark"]},as:{control:"inline-radio",options:["div","ul","dl","section"]}},render:a=>r.createElement(t,{...a},g.slice(0,a.columns??4).map(e=>r.createElement(s,{key:e.label,...e})))},n={},i={args:{divided:!0}},l={args:{columns:3,as:"ul"},render:a=>r.createElement(t,{...a},de.map(e=>r.createElement(s,{key:e.label,tone:"brand",size:"md",...e})))},d={args:{columns:3,as:"ul"},render:a=>r.createElement(t,{...a},le.map(e=>r.createElement(s,{key:e.label,variant:"boxed",...e})))},c={args:{columns:4,as:"ul"},render:a=>r.createElement(t,{...a},g.map(e=>r.createElement(s,{key:e.label,variant:"ruled",size:"lg",...e})))},p={args:{columns:4,as:"ul"},render:a=>r.createElement(t,{...a},g.map(e=>r.createElement(s,{key:e.label,variant:"boxed",...e})))},o={args:{columns:4,divided:!0,plate:!0,plateTone:"light",as:"dl"},render:a=>r.createElement(ie,{src:a.plateTone==="dark"?pe:ne,ratio:"fill",scrim:!1,style:{minHeight:"var(--size-panel-xs)",padding:"var(--space-4)"}},r.createElement(t,{...a},g.map(e=>r.createElement(s,{key:e.label,...e}))))},m={args:{columns:4,divided:!0,plate:!0,plateTone:"dark",as:"dl"},render:o.render},u={args:{columns:2,as:"ul"},render:a=>r.createElement(ie,{src:ne,ratio:"fill",scrim:!0,style:{padding:"var(--space-6)"}},r.createElement("div",{style:{maxWidth:560}},r.createElement(t,{...a},ce.map(e=>r.createElement(s,{key:e.value,variant:"ruled",size:"lg",...e})))))},Oe=["Default","Divided","LabStats","Internship","FigureStrip","FigureStripBoxed","PlacementsOnPhoto","PlacementsOnPalePhoto","WhyBreakerFigures"];var h,S,f,v,E;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(f=(S=n.parameters)==null?void 0:S.docs)==null?void 0:f.source},description:{story:"Four figures over their labels.",...(E=(v=n.parameters)==null?void 0:v.docs)==null?void 0:E.description}}};var y,P,b,k,T;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    divided: true
  }
}`,...(b=(P=i.parameters)==null?void 0:P.docs)==null?void 0:b.source},description:{story:"`divided`: a hairline between the cells of a row; on a phone, between the two of each row.",...(T=(k=i.parameters)==null?void 0:k.docs)==null?void 0:T.description}}};var w,x,L,C,G;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    columns: 3,
    as: 'ul'
  },
  render: args => <StatGroup {...args}>
      {LAB.map(s => <StatCard key={s.label} tone="brand" size="md" {...s} />)}
    </StatGroup>
}`,...(L=(x=l.parameters)==null?void 0:x.docs)==null?void 0:L.source},description:{story:"The Innovation Lab: three figures in the accent, a list.",...(G=(C=l.parameters)==null?void 0:C.docs)==null?void 0:G.description}}};var O,F,A,I,z;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    columns: 3,
    as: 'ul'
  },
  render: args => <StatGroup {...args}>
      {INTERNSHIP.map(s => <StatCard key={s.label} variant="boxed" {...s} />)}
    </StatGroup>
}`,...(A=(F=d.parameters)==null?void 0:F.docs)==null?void 0:A.source},description:{story:"The internship: three grey boxes, an eyebrow over each figure.",...(z=(I=d.parameters)==null?void 0:I.docs)==null?void 0:z.description}}};var H,N,W,_,B;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    columns: 4,
    as: 'ul'
  },
  render: args => <StatGroup {...args}>
      {PLACEMENTS.map(s => <StatCard key={s.label} variant="ruled" size="lg" {...s} />)}
    </StatGroup>
}`,...(W=(N=c.parameters)==null?void 0:N.docs)==null?void 0:W.source},description:{story:"Placements' figure strip: four over one-line captions, a hairline over each (Apple's spec row).",...(B=(_=c.parameters)==null?void 0:_.docs)==null?void 0:B.description}}};var M,R,D,J,V;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    columns: 4,
    as: 'ul'
  },
  render: args => <StatGroup {...args}>
      {PLACEMENTS.map(s => <StatCard key={s.label} variant="boxed" {...s} />)}
    </StatGroup>
}`,...(D=(R=p.parameters)==null?void 0:R.docs)==null?void 0:D.source},description:{story:"The strip, `boxed`: a step down (`md`), so a card's own figure above it leads.",...(V=(J=p.parameters)==null?void 0:J.docs)==null?void 0:V.description}}};var Y,j,q,K,Q;o.parameters={...o.parameters,docs:{...(Y=o.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    columns: 4,
    divided: true,
    plate: true,
    plateTone: 'light',
    as: 'dl'
  },
  render: args => <PhotoFrame
  // The light glass plate wants a dark scene behind it, the dark plate a pale one.
  src={args.plateTone === 'dark' ? PHOTO_PALE : LIVE_PROJECT} ratio="fill" scrim={false} style={{
    minHeight: 'var(--size-panel-xs)',
    padding: 'var(--space-4)'
  }}>
      <StatGroup {...args}>
        {PLACEMENTS.map(s => <StatCard key={s.label} {...s} />)}
      </StatGroup>
    </PhotoFrame>
}`,...(q=(j=o.parameters)==null?void 0:j.docs)==null?void 0:q.source},description:{story:"Placements on a photo: a `dl` of four on a light glass plate, divided, at\nthe foot of the scene. The plate inks everything white.",...(Q=(K=o.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var U,X,Z,$,ee;m.parameters={...m.parameters,docs:{...(U=m.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    columns: 4,
    divided: true,
    plate: true,
    plateTone: 'dark',
    as: 'dl'
  },
  render: PlacementsOnPhoto.render
}`,...(Z=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Z.source},description:{story:'The same on a pale photo: `plateTone="dark"`, the fixed dark plate (the same in both themes).',...(ee=($=m.parameters)==null?void 0:$.docs)==null?void 0:ee.description}}};var re,ae,te,se,oe;u.parameters={...u.parameters,docs:{...(re=u.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    columns: 2,
    as: 'ul'
  },
  render: args =>
  // A dark scene: the figures run from the frame's top, above where the scrim starts.
  <PhotoFrame src={LIVE_PROJECT} ratio="fill" scrim style={{
    padding: 'var(--space-6)'
  }}>
      <div style={{
      maxWidth: 560
    }}>
        <StatGroup {...args}>
          {WHY.map(s => <StatCard key={s.value} variant="ruled" size="lg" {...s} />)}
        </StatGroup>
      </div>
    </PhotoFrame>
}`,...(te=(ae=u.parameters)==null?void 0:ae.docs)==null?void 0:te.source},description:{story:"The Why breaker's two spec figures: ruled, `lg`, a line and a source each,\non a scrimmed scene (which declares on-image ink). The lines run to\ndifferent lengths; the figures and the logos still sit level.",...(oe=(se=u.parameters)==null?void 0:se.docs)==null?void 0:oe.description}}};export{n as Default,i as Divided,c as FigureStrip,p as FigureStripBoxed,d as Internship,l as LabStats,m as PlacementsOnPalePhoto,o as PlacementsOnPhoto,u as WhyBreakerFigures,Oe as __namedExportsOrder,Ge as default};
