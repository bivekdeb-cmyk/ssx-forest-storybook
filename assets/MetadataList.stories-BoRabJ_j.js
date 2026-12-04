import{r as e}from"./iframe-DXbzFobU.js";import{c as h,a as z}from"./cn-HysEarNk.js";import{a as j,S as H}from"./story-layout-Dyssaz6G.js";import{S as U}from"./Skeleton-QsA6whmF.js";import{T as Y}from"./Timestamp-BNG3uWrL.js";import{B as K}from"./Badge-P2GY3A_H.js";import{e as G,c as J}from"./Avatar-DlQJZQDM.js";import{T as Q}from"./Text-BF6xVqE8.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-BrxRfeP6.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-DNOizJem.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";const M=z("group/meta @container/meta m-0 grid w-full gap-3 p-0 font-sans",{variants:{layout:{inline:"",stacked:""}},defaultVariants:{layout:"inline"}}),o=e.forwardRef(function({className:i,...n},r){return e.createElement("dt",{ref:r,"data-slot":"metadata-term",className:h("m-0 shrink-0 type-body-sm text-content-secondary","group-data-[layout=inline]/meta:@min-region-xs/meta:min-w-(--metadata-list-term-min-width)",i),...n})});o.displayName="MetadataTerm";const d=e.forwardRef(function({className:i,tone:n="default",...r},m){return e.createElement("dd",{ref:m,"data-slot":"metadata-description","data-tone":n,className:h("m-0 min-w-0 text-base leading-body break-words",n==="muted"?"text-content-secondary":"text-content",i),...r})});d.displayName="MetadataDescription";const a=e.forwardRef(function({className:i,term:n,value:r,valueTone:m="default",children:y,...v},g){const s=n!=null&&n!=="";return e.createElement("div",{ref:g,"data-slot":"metadata-item",className:h("flex min-w-0 flex-col gap-0.5","group-data-[layout=inline]/meta:@min-region-xs/meta:flex-row","group-data-[layout=inline]/meta:@min-region-xs/meta:items-baseline","group-data-[layout=inline]/meta:@min-region-xs/meta:gap-4",i),...v},s?e.createElement(e.Fragment,null,e.createElement(o,null,n),e.createElement(d,{tone:m},r!==void 0?r:y)):y)});a.displayName="MetadataItem";const l=e.forwardRef(function({className:i,layout:n="inline",items:r,emptyValue:m="—",children:y,...v},g){return e.createElement("dl",{ref:g,"data-slot":"metadata-list","data-layout":n,className:h(M({layout:n}),i),...v},r==null?void 0:r.map((s,F)=>{const L=s.value==null||s.value===""||s.value===!1;return e.createElement(a,{key:s.key??F,term:s.term,value:L?m:s.value,valueTone:L?"muted":s.tone??"default"})}),y)});l.displayName="MetadataList";try{M.displayName="metadataListVariants",M.__docgenInfo={description:"",displayName:"metadataListVariants",filePath:"/vercel/path0/src/components/MetadataList/MetadataList.tsx",methods:[],props:{layout:{defaultValue:{value:"inline"},declarations:[],description:"",name:"layout",required:!1,tags:{},type:{name:'"inline" | "stacked" | null'}},class:{defaultValue:null,declarations:[{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"}],description:"",name:"class",required:!1,tags:{},type:{name:"ClassValue"}},className:{defaultValue:null,declarations:[{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"},{fileName:"path0/node_modules/class-variance-authority/dist/types.d.ts",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"ClassValue"}}},tags:{}}}catch{}try{o.displayName="MetadataTerm",o.__docgenInfo={description:"The key: 13px secondary, a 140px minimum in the inline layout (a container 400px or wider).",displayName:"MetadataTerm",filePath:"/vercel/path0/src/components/MetadataList/MetadataList.tsx",methods:[],props:{},tags:{}}}catch{}try{d.displayName="MetadataDescription",d.__docgenInfo={description:"The value: 15px primary. Wraps; never truncates.",displayName:"MetadataDescription",filePath:"/vercel/path0/src/components/MetadataList/MetadataList.tsx",methods:[],props:{tone:{defaultValue:{value:"default"},declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:'`muted` for a not-yet-known value written out in words ("Assessment\npending", "—").',name:"tone",required:!1,tags:{default:"'default'"},type:{name:"enum",raw:"MetadataDescriptionTone",value:[{value:'"default"'},{value:'"muted"'}]}}},tags:{}}}catch{}try{a.displayName="MetadataItem",a.__docgenInfo={description:"One row. With `term`, its `value` (or `children`) becomes the description;\nwithout it, `children` are the `MetadataTerm` / `MetadataDescription` parts.",displayName:"MetadataItem",filePath:"/vercel/path0/src/components/MetadataList/MetadataList.tsx",methods:[],props:{term:{defaultValue:null,declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:"The key, as a flat field. Renders a `MetadataTerm`.",name:"term",required:!1,tags:{},type:{name:"ReactNode"}},value:{defaultValue:null,declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:"The value, as a flat field. Renders a `MetadataDescription`; `children`\nare used when it is unset.",name:"value",required:!1,tags:{},type:{name:"ReactNode"}},valueTone:{defaultValue:{value:"default"},declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:"The tone of the flat `value`'s description.",name:"valueTone",required:!1,tags:{default:"'default'"},type:{name:"enum",raw:"MetadataDescriptionTone",value:[{value:'"default"'},{value:'"muted"'}]}}},tags:{}}}catch{}try{l.displayName="MetadataList",l.__docgenInfo={description:"",displayName:"MetadataList",filePath:"/vercel/path0/src/components/MetadataList/MetadataList.tsx",methods:[],props:{layout:{defaultValue:{value:"inline"},declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:"`inline` term and value side by side (the HTML's `.meta`), stacking by\nitself in a container under 400px · `stacked` term above value, always.",name:"layout",required:!1,tags:{default:"'inline'"},type:{name:"enum",raw:'"inline" | "stacked"',value:[{value:'"inline"'},{value:'"stacked"'}]}},items:{defaultValue:null,declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:"Flat rows, rendered before any children.",name:"items",required:!1,tags:{},type:{name:"MetadataListEntry[]"}},emptyValue:{defaultValue:{value:"—"},declarations:[{fileName:"path0/src/components/MetadataList/MetadataList.tsx",name:"TypeLiteral"}],description:"What an empty flat `value` shows, muted. Never a blank cell.",name:"emptyValue",required:!1,tags:{default:"'—'"},type:{name:"ReactNode"}}},tags:{}}}catch{}const q=["inline","stacked"],O=[{term:"Application ID",value:"SST-2029-0416"},{term:"Programme",value:"B.Sc. (Research) in Computer Science & Artificial Intelligence — 4-year residential undergraduate programme, Scaler School of Technology, awarded with BITS Pilani WILP credits"},{term:"Cohort",value:"Batch of 2029 · Cohort 7"},{term:"Campus",value:"Bengaluru — Electronic City Phase 1 (residential, hostel allotted)"},{term:"Interview panel",value:""}],fe={title:"Molecules/MetadataList",component:l,subcomponents:{MetadataItem:a,MetadataTerm:o,MetadataDescription:d},tags:["autodocs"],parameters:{docs:{description:{component:["Key–value facts about one object, in a fixed order, read far more often than edited. A real `<dl>`.","Not for editable fields. `inline` (the HTML’s `.meta`) holds terms at a 140px minimum so every value","starts at the same x, and values wrap rather than truncate. `stacked` puts the term above the value","for a narrow column. An unknown value is written out, never a blank cell (`emptyValue`)."].join(`
`)}}},args:{layout:"inline",items:O,emptyValue:"Not assigned yet"},argTypes:{layout:{control:"select",options:q},items:{control:"object"},emptyValue:{control:"text"},className:{control:"text"}},render:t=>e.createElement("div",{style:{maxWidth:720}},e.createElement(l,{...t}))},f={},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:720}},e.createElement(l,{"aria-label":"Student record"},e.createElement(a,{term:"Application ID"},e.createElement("span",{className:"tabular-nums"},"SST-2029-0416")),e.createElement(a,{term:"Programme",value:"B.Sc. (Research) in Computer Science & Artificial Intelligence — 4-year residential undergraduate programme, Scaler School of Technology, awarded with BITS Pilani WILP credits"}),e.createElement(a,{term:"Cohort",value:"Batch of 2029 · Cohort 7"}),e.createElement(a,{term:"Campus",value:"Bengaluru — Electronic City Phase 1 (residential, hostel allotted)"}),e.createElement(a,{term:"Submitted"},e.createElement(Y,{date:"2026-03-04T23:42:00+05:30"})),e.createElement(a,{term:"Status"},e.createElement(K,{tone:"warning"},"In review")),e.createElement(a,null,e.createElement(o,null,"Assigned reviewer"),e.createElement(d,null,e.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--space-2)"}},e.createElement(G,{size:"sm","aria-hidden":"true"},e.createElement(J,null,"MS")),e.createElement("span",null,"Meera Subramaniam"," ",e.createElement(Q,{as:"span",size:"sm",tone:"secondary"},"· Admissions Ops")))))))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:720}},e.createElement(l,null,e.createElement(a,{term:"Interview panel",value:"Not assigned yet",valueTone:"muted"}),e.createElement(a,{term:"Scholarship",value:"Assessment pending",valueTone:"muted"}),e.createElement(a,{term:"Offer letter",value:"—",valueTone:"muted"}),e.createElement(a,{term:"Loading"},e.createElement(U,{style:{width:"100%",maxWidth:160}}),e.createElement("span",{className:"sr-only"},"Loading"))))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(j,null,q.map(t=>e.createElement(H,{key:t,label:t,wide:!0},e.createElement("div",{style:{maxWidth:t==="stacked"?320:720}},e.createElement(l,{layout:t,items:O,emptyValue:"Not assigned yet"})))))},he=["Playground","StudentRecord","EmptyAndPending","Layouts"];var T,x,E;f.parameters={...f.parameters,docs:{...(T=f.parameters)==null?void 0:T.docs,source:{originalSource:"{}",...(E=(x=f.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var S,N,w,_,I;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 720
  }}>
      <MetadataList aria-label="Student record">
        <MetadataItem term="Application ID">
          <span className="tabular-nums">SST-2029-0416</span>
        </MetadataItem>
        <MetadataItem term="Programme" value="B.Sc. (Research) in Computer Science & Artificial Intelligence — 4-year residential undergraduate programme, Scaler School of Technology, awarded with BITS Pilani WILP credits" />
        <MetadataItem term="Cohort" value="Batch of 2029 · Cohort 7" />
        <MetadataItem term="Campus" value="Bengaluru — Electronic City Phase 1 (residential, hostel allotted)" />
        <MetadataItem term="Submitted">
          <Timestamp date="2026-03-04T23:42:00+05:30" />
        </MetadataItem>
        <MetadataItem term="Status">
          <Badge tone="warning">In review</Badge>
        </MetadataItem>
        <MetadataItem>
          <MetadataTerm>Assigned reviewer</MetadataTerm>
          <MetadataDescription>
            <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)'
          }}>
              <Avatar size="sm" aria-hidden="true">
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
              <span>
                Meera Subramaniam{' '}
                <Text as="span" size="sm" tone="secondary">
                  · Admissions Ops
                </Text>
              </span>
            </span>
          </MetadataDescription>
        </MetadataItem>
      </MetadataList>
    </div>
}`,...(w=(N=c.parameters)==null?void 0:N.docs)==null?void 0:w.source},description:{story:"The HTML's `#metadata-list` student record.",...(I=(_=c.parameters)==null?void 0:_.docs)==null?void 0:I.description}}};var b,k,A,V,P;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 720
  }}>
      <MetadataList>
        <MetadataItem term="Interview panel" value="Not assigned yet" valueTone="muted" />
        <MetadataItem term="Scholarship" value="Assessment pending" valueTone="muted" />
        <MetadataItem term="Offer letter" value="—" valueTone="muted" />
        <MetadataItem term="Loading">
          <Skeleton style={{
          width: '100%',
          maxWidth: 160
        }} />
          <span className="sr-only">Loading</span>
        </MetadataItem>
      </MetadataList>
    </div>
}`,...(A=(k=u.parameters)==null?void 0:k.docs)==null?void 0:A.source},description:{story:"Not-yet-set values, never a blank cell.",...(P=(V=u.parameters)==null?void 0:V.docs)==null?void 0:P.description}}};var B,C,R,D,W;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      {LAYOUTS.map(layout => <Spec key={layout} label={layout} wide>
          <div style={{
        maxWidth: layout === 'stacked' ? 320 : 720
      }}>
            <MetadataList layout={layout} items={RECORD} emptyValue="Not assigned yet" />
          </div>
        </Spec>)}
    </Stack>
}`,...(R=(C=p.parameters)==null?void 0:C.docs)==null?void 0:R.source},description:{story:"Both layouts side by side, for the brand × theme review.",...(W=(D=p.parameters)==null?void 0:D.docs)==null?void 0:W.description}}};export{u as EmptyAndPending,p as Layouts,f as Playground,c as StudentRecord,he as __namedExportsOrder,fe as default};
