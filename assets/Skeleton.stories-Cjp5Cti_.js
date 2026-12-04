import{r as e}from"./iframe-DXbzFobU.js";import{S as a}from"./Skeleton-QsA6whmF.js";import{R as A,S as n,a as z}from"./story-layout-Dyssaz6G.js";import{e as R,c as C}from"./Avatar-DlQJZQDM.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-BrxRfeP6.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-DNOizJem.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";const H={title:"Atoms/Skeleton",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["Skeleton when you know the **shape**, Spinner when you know only the wait. Every skeleton",'is `aria-hidden`; the container carries `aria-busy` and a visually hidden "Loading…". Width',"is `className`. Reduced motion: static."].join(`
`)}}},args:{shape:"text",size:"md"},argTypes:{shape:{control:"inline-radio",options:["text","title","circle","block"]},size:{control:"inline-radio",options:["sm","md","lg"],if:{arg:"shape",eq:"circle"}}},render:r=>e.createElement("div",{style:{maxWidth:480}},e.createElement(a,{...r,className:r.shape==="block"?"aspect-video w-full":void 0}))},s={},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(z,{gap:20},e.createElement(n,{label:"text — 12px, a body line",wide:!0},e.createElement(a,null)),e.createElement(n,{label:"title — 20px, a heading line",wide:!0},e.createElement(a,{shape:"title"})),["w-1/4","w-1/3","w-1/2","w-2/3","w-3/4","w-full"].map(r=>e.createElement(n,{key:r,label:`className="${r}"`,wide:!0},e.createElement(a,{className:r}))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(A,null,e.createElement(n,{label:"circle · sm 28 — Avatar sm"},e.createElement(a,{shape:"circle",size:"sm"})),e.createElement(n,{label:"circle · md 40 — Avatar md"},e.createElement(a,{shape:"circle"})),e.createElement(n,{label:"circle · lg 48 — Avatar lg"},e.createElement(a,{shape:"circle",size:"lg"})),e.createElement(n,{label:"beside the avatars they stand in for"},e.createElement("div",{style:{display:"flex",gap:8,alignItems:"center"}},["sm","md","lg"].map(r=>e.createElement(R,{key:r,size:r},e.createElement(C,null,"AK"))))))},t={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{"aria-busy":"true",style:{maxWidth:360,border:"1px solid var(--border-raised)",borderRadius:"var(--radius-lg)",overflow:"hidden",background:"var(--surface-raised)"}},e.createElement(a,{shape:"block",className:"aspect-video w-full rounded-none"}),e.createElement("div",{style:{padding:20,display:"grid",gap:10}},e.createElement(a,{className:"w-1/4"}),e.createElement(a,{shape:"title",className:"w-3/4"}),e.createElement(a,null),e.createElement(a,{className:"w-2/3"}),e.createElement(a,{className:"w-1/3"})),e.createElement("div",{style:{padding:"12px 20px",display:"flex",gap:12,alignItems:"center",borderTop:"1px solid var(--border-decorative)"}},e.createElement(a,{shape:"circle",size:"sm"}),e.createElement("div",{style:{flex:1}},e.createElement(a,{className:"w-1/2"}))),e.createElement("span",{className:"sr-only"},"Loading course card"))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("ul",{"aria-busy":"true",style:{listStyle:"none",margin:0,padding:0,display:"grid",gap:16,maxWidth:560}},["w-1/2","w-3/4","w-2/3"].map(r=>e.createElement("li",{key:r,style:{display:"flex",gap:12,alignItems:"center"}},e.createElement(a,{shape:"circle",size:"sm"}),e.createElement("div",{style:{flex:1}},e.createElement(a,{className:r})),e.createElement(a,{className:"w-1/4"}))))},J=["Playground","Lines","Circles","ComposedCard","ComposedRows"];var o,d,m;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(m=(d=s.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,u,g;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={20}>
      <Spec label="text — 12px, a body line" wide>
        <Skeleton />
      </Spec>
      <Spec label="title — 20px, a heading line" wide>
        <Skeleton shape="title" />
      </Spec>
      {(['w-1/4', 'w-1/3', 'w-1/2', 'w-2/3', 'w-3/4', 'w-full'] as const).map(w => <Spec key={w} label={\`className="\${w}"\`} wide>
          <Skeleton className={w} />
        </Spec>)}
    </Stack>
}`,...(g=(u=l.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var w,y,v;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="circle · sm 28 — Avatar sm">
        <Skeleton shape="circle" size="sm" />
      </Spec>
      <Spec label="circle · md 40 — Avatar md">
        <Skeleton shape="circle" />
      </Spec>
      <Spec label="circle · lg 48 — Avatar lg">
        <Skeleton shape="circle" size="lg" />
      </Spec>
      <Spec label="beside the avatars they stand in for">
        <div style={{
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }}>
          {(['sm', 'md', 'lg'] as const).map(s => <Avatar key={s} size={s}>
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>)}
        </div>
      </Spec>
    </Row>
}`,...(v=(y=c.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var b,S,h,k,E;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div aria-busy="true" style={{
    maxWidth: 360,
    border: '1px solid var(--border-raised)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    background: 'var(--surface-raised)'
  }}>
      <Skeleton shape="block" className="aspect-video w-full rounded-none" />
      <div style={{
      padding: 20,
      display: 'grid',
      gap: 10
    }}>
        <Skeleton className="w-1/4" />
        <Skeleton shape="title" className="w-3/4" />
        <Skeleton />
        <Skeleton className="w-2/3" />
        <Skeleton className="w-1/3" />
      </div>
      <div style={{
      padding: '12px 20px',
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      borderTop: '1px solid var(--border-decorative)'
    }}>
        <Skeleton shape="circle" size="sm" />
        <div style={{
        flex: 1
      }}>
          <Skeleton className="w-1/2" />
        </div>
      </div>
      <span className="sr-only">Loading course card</span>
    </div>
}`,...(h=(S=t.parameters)==null?void 0:S.docs)==null?void 0:h.source},description:{story:"A loading course card, shaped like the real one.",...(E=(k=t.parameters)==null?void 0:k.docs)==null?void 0:E.description}}};var x,f,N;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ul aria-busy="true" style={{
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'grid',
    gap: 16,
    maxWidth: 560
  }}>
      {['w-1/2', 'w-3/4', 'w-2/3'].map(w => <li key={w} style={{
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }}>
          <Skeleton shape="circle" size="sm" />
          <div style={{
        flex: 1
      }}>
            <Skeleton className={w} />
          </div>
          <Skeleton className="w-1/4" />
        </li>)}
    </ul>
}`,...(N=(f=i.parameters)==null?void 0:f.docs)==null?void 0:N.source}}};export{c as Circles,t as ComposedCard,i as ComposedRows,l as Lines,s as Playground,J as __namedExportsOrder,H as default};
