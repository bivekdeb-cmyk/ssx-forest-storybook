import{r as e}from"./iframe-DXbzFobU.js";import{E as k,a as N,b as x,c,d as n}from"./EmptyState-DTE54fTi.js";import{S as i,a as W}from"./story-layout-Dyssaz6G.js";import{m as p}from"./WarningCircle.es-BaB4D3ZE.js";import{m as q}from"./ArrowClockwise.es-CUW3fRor.js";import{f as B}from"./MagnifyingGlass.es-xyw48p0M.js";import{n as O}from"./Plus.es-DhJCzxqf.js";import{n as m}from"./UsersThree.es-BPa0B7ZJ.js";import{B as o}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./Text-BF6xVqE8.js";import"./Heading-x1iac-Ro.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const R=["brand","neutral","info","success","warning","danger","solid"],_=["primary","secondary","tertiary"],d={cohort:e.createElement(m,null),search:e.createElement(B,null),error:e.createElement(p,null),none:void 0},l=({children:t})=>e.createElement("div",{style:{border:"1px solid var(--border-decorative)",borderRadius:"var(--radius-lg)",background:"var(--surface-default)",maxWidth:720}},t),X={title:"Molecules/EmptyState",component:n,subcomponents:{EmptyStateArt:c,EmptyStateTitle:x,EmptyStateDescription:N,EmptyStateActions:k},tags:["autodocs"],parameters:{docs:{description:{component:["What fills a region that has nothing in it. Three different reasons — nothing created yet, nothing",'matched, something broke — each with its own words and action. One generic "No data" for all',"three is the most common way this goes wrong.","","Delight is allowed on an empty state; never on an error. An error says what failed, what survived,",'gives a way forward and a reference to quote, and sets `artTone="danger"` so the glyph agrees with',"the state."].join(`
`)}}},args:{icon:"cohort",artTone:"brand",title:"No cohorts yet",titleAs:"h3",description:"Cohorts group students by intake, campus and programme. Create your first one and applications will start landing here.",actionLabel:"Create a cohort",actionHref:"#empty-state",actionVariant:"primary"},argTypes:{icon:{control:"select",options:Object.keys(d),mapping:d,description:"The art glyph (your svg)."},artTone:{control:"select",options:R},title:{control:"text"},titleAs:{control:"select",options:["h2","h3","h4","h5","h6"]},description:{control:"text"},actionLabel:{control:"text"},actionHref:{control:"text"},actionVariant:{control:"select",options:_},className:{control:"text"},actions:{control:!1}},render:t=>e.createElement(l,null,e.createElement(n,{...t}))},s={},r={parameters:{controls:{disable:!0}},render:()=>e.createElement(W,null,e.createElement(i,{label:"first run · invitational",wide:!0},e.createElement(l,null,e.createElement(n,{icon:e.createElement(m,null),title:"No cohorts yet",description:"Cohorts group students by intake, campus and programme. Create your first one and applications will start landing here.",actions:e.createElement(o,null,e.createElement(O,{weight:"bold"}),"Create a cohort")}))),e.createElement(i,{label:"no results · neutral, offers a way back",wide:!0},e.createElement(l,null,e.createElement(n,{icon:e.createElement(B,null),title:"No students match that search",description:"Nothing matched “quantitative finance elective — Hyderabad campus, Batch of 2029”. Try a shorter query, or clear the campus and cohort filters and search across all 412 students.",actions:e.createElement(o,{variant:"secondary"},"Clear all filters")}))),e.createElement(i,{label:"error · plain, no jokes, offers a retry",wide:!0},e.createElement(l,null,e.createElement(n,null,e.createElement(c,{tone:"danger"},e.createElement(p,null)),e.createElement(x,null,"We couldn’t load the placement report"),e.createElement(N,null,"The placements service didn’t respond. Nothing has been lost — your filters are still applied. Try again, and if it keeps failing quote reference ",e.createElement("span",{className:"tabular-nums"},"PLC-5502")," to support."),e.createElement(k,null,e.createElement(o,null,e.createElement(q,{weight:"bold"}),"Try again"),e.createElement(o,{variant:"tertiary"},"Contact support"))))))},a={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:24}},R.map(t=>e.createElement(i,{key:t,label:t},e.createElement(c,{tone:t},t==="danger"?e.createElement(p,null):e.createElement(m,null)))))},Y=["Playground","ThreeReasons","ArtTones"];var u,h,y;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(y=(h=s.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var g,f,E,S,b;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="first run · invitational" wide>
        <Region>
          <EmptyState icon={<UsersThree />} title="No cohorts yet" description="Cohorts group students by intake, campus and programme. Create your first one and applications will start landing here." actions={<Button>
                <Plus weight="bold" />
                Create a cohort
              </Button>} />
        </Region>
      </Spec>
      <Spec label="no results · neutral, offers a way back" wide>
        <Region>
          <EmptyState icon={<MagnifyingGlass />} title="No students match that search" description="Nothing matched “quantitative finance elective — Hyderabad campus, Batch of 2029”. Try a shorter query, or clear the campus and cohort filters and search across all 412 students." actions={<Button variant="secondary">Clear all filters</Button>} />
        </Region>
      </Spec>
      <Spec label="error · plain, no jokes, offers a retry" wide>
        <Region>
          <EmptyState>
            <EmptyStateArt tone="danger">
              <WarningCircle />
            </EmptyStateArt>
            <EmptyStateTitle>We couldn’t load the placement report</EmptyStateTitle>
            <EmptyStateDescription>
              The placements service didn’t respond. Nothing has been lost — your filters are still applied. Try
              again, and if it keeps failing quote reference <span className="tabular-nums">PLC-5502</span> to support.
            </EmptyStateDescription>
            <EmptyStateActions>
              <Button>
                <ArrowClockwise weight="bold" />
                Try again
              </Button>
              <Button variant="tertiary">Contact support</Button>
            </EmptyStateActions>
          </EmptyState>
        </Region>
      </Spec>
    </Stack>
}`,...(E=(f=r.parameters)==null?void 0:f.docs)==null?void 0:E.source},description:{story:"The HTML's `#empty-state` section: the three reasons for emptiness.",...(b=(S=r.parameters)==null?void 0:S.docs)==null?void 0:b.description}}};var T,w,v,C,A;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24
  }}>
      {ART_TONES.map(tone => <Spec key={tone} label={tone}>
          <EmptyStateArt tone={tone}>{tone === 'danger' ? <WarningCircle /> : <UsersThree />}</EmptyStateArt>
        </Spec>)}
    </div>
}`,...(v=(w=a.parameters)==null?void 0:w.docs)==null?void 0:v.source},description:{story:"The `.empty__art--*` family.",...(A=(C=a.parameters)==null?void 0:C.docs)==null?void 0:A.description}}};export{a as ArtTones,s as Playground,r as ThreeReasons,Y as __namedExportsOrder,X as default};
