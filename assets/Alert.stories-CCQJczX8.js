import{r as e}from"./iframe-DXbzFobU.js";import{a as P,b as C,c as I,A as t}from"./Alert-CZn6s9bo.js";import{a as o,S as r}from"./story-layout-Dyssaz6G.js";import{L as m}from"./Link-C5hg4LH2.js";import{B as H}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./status-glyphs-Bi4kjvXA.js";import"./IconButton-BV-lyKSZ.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const B=["info","success","warning","danger"];function R({children:n}){const[d,N]=e.useState(0);return e.createElement(o,{gap:12},n(d),e.createElement("div",null,e.createElement(H,{size:"sm",variant:"tertiary",onClick:()=>N(j=>j+1)},"Reset story")))}const K={title:"Molecules/Alert",component:t,subcomponents:{AlertTitle:I,AlertDescription:C,AlertActions:P},tags:["autodocs"],parameters:{docs:{description:{component:["An inline, scoped message that belongs to the region it sits in — the form it blocks, the card it","annotates. Do NOT stack three at the top of a page: that is a `Banner`, or a page doing too much.","",'`danger` is `role="alert"` (interrupts); every other tone is `role="status"` (announced at the next',"pause); `role` overrides. Status is never colour alone: each tone has its own glyph shape and a title","that names the state. The dismiss control is Button `neutral`, pinned to the corner.","","Flat fields (`title`, `description`, `actionLabel` + `actionHref`, `dismissible`) map onto a","Storyblok blok; `AlertTitle` / `AlertDescription` / `AlertActions` compose the same DOM."].join(`
`)}}},args:{tone:"info",title:"Week 6 design review moves to Thursday",description:"Your slot is now 12 Mar 2026, 6:30 PM IST. Calendar invites have been resent to everyone in Cohort 7.",icon:void 0,actionLabel:"",actionHref:"",dismissible:!1,dismissLabel:"Dismiss"},argTypes:{tone:{control:"select",options:B,description:"Status tone; also picks the glyph and role."},title:{control:"text"},description:{control:"text"},icon:{control:"select",options:["default","none"],mapping:{default:void 0,none:!1},description:"The tone glyph (default), your own svg, or `false`."},actionLabel:{control:"text"},actionHref:{control:"text"},dismissible:{control:"boolean"},dismissLabel:{control:"text"},role:{control:"select",options:[void 0,"status","alert","note"]},className:{control:"text"},action:{control:!1},onAction:{control:!1},onDismiss:{control:!1}},render:n=>e.createElement("div",{style:{maxWidth:640}},e.createElement(R,null,d=>e.createElement(t,{key:d,...n})))},i={},a={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:720}},e.createElement(o,null,e.createElement(r,{label:"info",wide:!0},e.createElement(t,{tone:"info",title:"Week 6 design review moves to Thursday",description:"Your slot is now 12 Mar 2026, 6:30 PM IST. Calendar invites have been resent to everyone in Cohort 7."})),e.createElement(r,{label:"success",wide:!0},e.createElement(t,{tone:"success",title:"Seat confirmed · SST-2029-0416",description:"Your place in the Batch of 2029 is held. Hostel preference opens on 2 May 2026."})),e.createElement(r,{label:"warning",wide:!0},e.createElement(t,{tone:"warning",title:"Second fee instalment due in 6 days",description:"₹2,75,000 is payable by 30 Nov 2026. Seats are released back to the waitlist 72 hours after the deadline, and re-allocation cannot be reversed once the next candidate accepts."})),e.createElement(r,{label:"danger",wide:!0},e.createElement(t,{tone:"danger",title:"Document rejected · Class XII marksheet",description:"The scan is cropped and the board seal is not visible. Re-upload a full-page scan before 18 Mar 2026."}))))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:720}},e.createElement(o,null,e.createElement(r,{label:"danger · text only",wide:!0},e.createElement(t,{tone:"danger",icon:!1,title:"Document rejected · Class XII marksheet",description:"The scan is cropped and the board seal is not visible."})),e.createElement(r,{label:"info · single line, no title",wide:!0},e.createElement(t,{tone:"info",icon:!1,description:"Grades for Week 5 are provisional until the moderation meeting on 9 Mar."}))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:720}},e.createElement(R,null,n=>e.createElement(o,{key:n},e.createElement(r,{label:"dismissible",wide:!0},e.createElement(t,{tone:"info",title:"New: recordings now keep chapter markers",description:"Jump straight to the segment you missed from any live class after 1 Mar 2026.",dismissible:!0,dismissLabel:"Dismiss this message about recordings"})),e.createElement(r,{label:"inline action link",wide:!0},e.createElement(t,{tone:"warning"},e.createElement(I,null,"Second fee instalment due 30 Nov 2026"),e.createElement(C,null,"₹2,75,000 outstanding. ",e.createElement(m,{href:"#alert"},"Pay now")," or"," ",e.createElement(m,{href:"#alert"},"request the deferred plan"),"."))),e.createElement(r,{label:"action button + dismiss",wide:!0},e.createElement(t,{tone:"danger",title:"Document rejected · Class XII marksheet",description:"Re-upload a full-page scan before 18 Mar 2026.",actionLabel:"Re-upload document",onAction:()=>{},dismissible:!0,dismissLabel:"Dismiss the document rejection message"})))))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:720}},e.createElement(o,{gap:16},B.map(n=>e.createElement(t,{key:n,tone:n,title:`${n.charAt(0).toUpperCase()}${n.slice(1)} · Cohort 7`,description:e.createElement(e.Fragment,null,"Placement drive registrations close on 30 Sep. ",e.createElement(m,{href:"#m"},"Read the policy"),"."),actionLabel:"Register",actionHref:"#m",dismissible:!0}))))},Q=["Playground","Statuses","WithoutIcon","WithActions","Matrix"];var p,u,h;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(h=(u=i.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var b,f,g,S,y;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 720
  }}>
      <Stack>
        <Spec label="info" wide>
          <Alert tone="info" title="Week 6 design review moves to Thursday" description="Your slot is now 12 Mar 2026, 6:30 PM IST. Calendar invites have been resent to everyone in Cohort 7." />
        </Spec>
        <Spec label="success" wide>
          <Alert tone="success" title="Seat confirmed · SST-2029-0416" description="Your place in the Batch of 2029 is held. Hostel preference opens on 2 May 2026." />
        </Spec>
        <Spec label="warning" wide>
          <Alert tone="warning" title="Second fee instalment due in 6 days" description="₹2,75,000 is payable by 30 Nov 2026. Seats are released back to the waitlist 72 hours after the deadline, and re-allocation cannot be reversed once the next candidate accepts." />
        </Spec>
        <Spec label="danger" wide>
          <Alert tone="danger" title="Document rejected · Class XII marksheet" description="The scan is cropped and the board seal is not visible. Re-upload a full-page scan before 18 Mar 2026." />
        </Spec>
      </Stack>
    </div>
}`,...(g=(f=a.parameters)==null?void 0:f.docs)==null?void 0:g.source},description:{story:"The HTML's `#alert` section, in its order.",...(y=(S=a.parameters)==null?void 0:S.docs)==null?void 0:y.description}}};var v,k,E;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 720
  }}>
      <Stack>
        <Spec label="danger · text only" wide>
          <Alert tone="danger" icon={false} title="Document rejected · Class XII marksheet" description="The scan is cropped and the board seal is not visible." />
        </Spec>
        <Spec label="info · single line, no title" wide>
          <Alert tone="info" icon={false} description="Grades for Week 5 are provisional until the moderation meeting on 9 Mar." />
        </Spec>
      </Stack>
    </div>
}`,...(E=(k=l.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};var w,A,x;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 720
  }}>
      <Replay>
        {key => <Stack key={key}>
            <Spec label="dismissible" wide>
              <Alert tone="info" title="New: recordings now keep chapter markers" description="Jump straight to the segment you missed from any live class after 1 Mar 2026." dismissible dismissLabel="Dismiss this message about recordings" />
            </Spec>
            <Spec label="inline action link" wide>
              <Alert tone="warning">
                <AlertTitle>Second fee instalment due 30 Nov 2026</AlertTitle>
                <AlertDescription>
                  ₹2,75,000 outstanding. <Link href="#alert">Pay now</Link> or{' '}
                  <Link href="#alert">request the deferred plan</Link>.
                </AlertDescription>
              </Alert>
            </Spec>
            <Spec label="action button + dismiss" wide>
              <Alert tone="danger" title="Document rejected · Class XII marksheet" description="Re-upload a full-page scan before 18 Mar 2026." actionLabel="Re-upload document" onAction={() => {}} dismissible dismissLabel="Dismiss the document rejection message" />
            </Spec>
          </Stack>}
      </Replay>
    </div>
}`,...(x=(A=c.parameters)==null?void 0:A.docs)==null?void 0:x.source}}};var T,L,M,D,W;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 720
  }}>
      <Stack gap={16}>
        {TONES.map(tone => <Alert key={tone} tone={tone} title={\`\${tone.charAt(0).toUpperCase()}\${tone.slice(1)} · Cohort 7\`} description={<>
                Placement drive registrations close on 30 Sep. <Link href="#m">Read the policy</Link>.
              </>} actionLabel="Register" actionHref="#m" dismissible />)}
      </Stack>
    </div>
}`,...(M=(L=s.parameters)==null?void 0:L.docs)==null?void 0:M.source},description:{story:"Every tone, dismissible with an action, for the brand × theme review.",...(W=(D=s.parameters)==null?void 0:D.docs)==null?void 0:W.description}}};export{s as Matrix,i as Playground,a as Statuses,c as WithActions,l as WithoutIcon,Q as __namedExportsOrder,K as default};
