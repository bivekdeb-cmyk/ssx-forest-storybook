import{r as e}from"./iframe-DXbzFobU.js";import{R as N,S as m,a as M}from"./story-layout-Dyssaz6G.js";import{A as n,e as r,a as o,c as l}from"./Avatar-DlQJZQDM.js";import{T as F}from"./Text-BF6xVqE8.js";import{B as I}from"./Badge-P2GY3A_H.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-BrxRfeP6.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";const u=[["Aarav Krishnan","AK"],["Diya Menon","DM"],["Kabir Sethi","KS"],["Ishita Rao","IR"],["Vivaan Joshi","VJ"]],D=[["Anshuman Singh","AS"],["Naman Bhalla","NB"],["Rishabh Poddar","RP"]];function b({people:a,max:t,size:T,overflowNoun:O}){const v=a.slice(0,t),d=a.length-v.length;return e.createElement(o,{size:T},v.map(([K,h])=>e.createElement(r,{key:h,"aria-label":K},e.createElement(l,null,h))),d>0?e.createElement(n,{role:"img","aria-hidden":!1,"aria-label":`${d} more ${O}`},"+",d):null)}const ae={title:"Molecules/AvatarGroup",component:o,subcomponents:{Avatar:r,AvatarGroupCount:n},tags:["autodocs"],parameters:{docs:{description:{component:['An overlapped stack standing for a set of people, with a "+N" when the set outruns the space.',"A summary, never the only way to reach a person. Shipped by the Avatar atom (`AvatarGroup`,","`AvatarGroupCount`): 10px overlap, each avatar cut out by a `surface` ring so the stack",'re-separates in dark. Name it once on the group (`aria-label` → `role="img"`), or name each',"avatar and the count, as the HTML does."].join(`
`)}}},args:{size:"sm","aria-label":"Aarav Krishnan, Diya Menon, Kabir Sethi and 7 more students in Cohort 7"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},"aria-label":{control:"text"}},render:a=>e.createElement(o,{...a},u.slice(0,3).map(([,t])=>e.createElement(r,{key:t},e.createElement(l,null,t))),e.createElement(n,null,"+7"))},i={},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(N,null,e.createElement(m,{label:"3 · mentors on a review panel"},e.createElement(b,{people:D,max:3,size:"sm",overflowNoun:"mentors"})),e.createElement(m,{label:"5 · capstone team"},e.createElement(b,{people:u,max:5,size:"sm",overflowNoun:"students"})),e.createElement(m,{label:"overflow · +7"},e.createElement(o,{size:"sm"},u.slice(0,3).map(([a,t])=>e.createElement(r,{key:t,"aria-label":a},e.createElement(l,null,t))),e.createElement(n,{role:"img","aria-hidden":!1,"aria-label":"7 more students in Cohort 7"},"+7"))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(N,null,[["sm","sm (28px)"],["md","md (40px)"],["lg","lg (48px)"]].map(([a,t])=>e.createElement(m,{key:a,label:t},e.createElement(o,{size:a,"aria-label":"Anshuman Singh, Naman Bhalla and 3 more mentors"},e.createElement(r,null,e.createElement(l,null,"AS")),e.createElement(r,null,e.createElement(l,null,"NB")),e.createElement(n,null,"+3")))))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(M,null,e.createElement(m,{label:"cohort row",wide:!0},e.createElement("div",{style:{display:"flex",alignItems:"center",gap:12,maxWidth:640}},e.createElement(o,{size:"sm","aria-label":"Aarav Krishnan, Diya Menon, Kabir Sethi, Ishita Rao and 7 more students"},u.slice(0,4).map(([,a])=>e.createElement(r,{key:a},e.createElement(l,null,a))),e.createElement(n,null,"+7")),e.createElement("div",{style:{flex:1,minWidth:0}},e.createElement(F,{size:"sm",tone:"secondary"},"Cohort 7 · Bengaluru · 11 students in the Distributed Systems elective")),e.createElement(I,{tone:"brand"},"Batch of 2029"))))},te=["Playground","Counts","Sizes","InContext"];var A,E,S;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:"{}",...(S=(E=i.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var g,x,y,f,k;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="3 · mentors on a review panel">
        <People people={MENTORS} max={3} size="sm" overflowNoun="mentors" />
      </Spec>
      <Spec label="5 · capstone team">
        <People people={COHORT} max={5} size="sm" overflowNoun="students" />
      </Spec>
      <Spec label="overflow · +7">
        <AvatarGroup size="sm">
          {COHORT.slice(0, 3).map(([name, initials]) => <Avatar key={initials} aria-label={name}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>)}
          <AvatarGroupCount role="img" aria-hidden={false} aria-label="7 more students in Cohort 7">
            +7
          </AvatarGroupCount>
        </AvatarGroup>
      </Spec>
    </Row>
}`,...(y=(x=s.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"The HTML's counts: 3, 5, and an overflow. Each avatar and the count are named.",...(k=(f=s.parameters)==null?void 0:f.docs)==null?void 0:k.description}}};var w,C,B;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {([['sm', 'sm (28px)'], ['md', 'md (40px)'], ['lg', 'lg (48px)']] as const).map(([size, label]) => <Spec key={size} label={label}>
          <AvatarGroup size={size} aria-label="Anshuman Singh, Naman Bhalla and 3 more mentors">
            <Avatar>
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>NB</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </Spec>)}
    </Row>
}`,...(B=(C=c.parameters)==null?void 0:C.docs)==null?void 0:B.source}}};var R,z,G;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="cohort row" wide>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        maxWidth: 640
      }}>
          <AvatarGroup size="sm" aria-label="Aarav Krishnan, Diya Menon, Kabir Sethi, Ishita Rao and 7 more students">
            {COHORT.slice(0, 4).map(([, initials]) => <Avatar key={initials}>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>)}
            <AvatarGroupCount>+7</AvatarGroupCount>
          </AvatarGroup>
          <div style={{
          flex: 1,
          minWidth: 0
        }}>
            <Text size="sm" tone="secondary">
              Cohort 7 · Bengaluru · 11 students in the Distributed Systems elective
            </Text>
          </div>
          <Badge tone="brand">Batch of 2029</Badge>
        </div>
      </Spec>
    </Stack>
}`,...(G=(z=p.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};export{s as Counts,p as InContext,i as Playground,c as Sizes,te as __namedExportsOrder,ae as default};
