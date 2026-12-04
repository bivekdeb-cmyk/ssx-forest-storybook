import{r as e}from"./iframe-DXbzFobU.js";import{n as Y}from"./Plus.es-DhJCzxqf.js";import{f as m,g as p,e as S,h as J,d as u,c as w,b as h,a as g,S as o}from"./SideDrawer-VrwmZdpE.js";import{R as y,S as f}from"./story-layout-Dyssaz6G.js";import{B as n}from"./Button-lBOCrm8L.js";import{T as D}from"./Text-BF6xVqE8.js";import{K as ee}from"./Kbd-CRDoznV_.js";import{F as a,b as T,a as re}from"./Field-Blouj7yi.js";import{I as b}from"./Input-C4LcK073.js";import{f as te,g as ne,e as ae,d as oe,c as ie}from"./Select-36tuMolq.js";import{a as se,R as le}from"./RadioGroup-66R_eAdl.js";import{T as de}from"./Textarea-D8UoXVY5.js";import{C as ce}from"./Checkbox-DZaYh9i7.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-CPnONki_.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-M2RG5F6j.js";import"./index-qTS608xz.js";import"./index-gHuZECcj.js";import"./index-CNnu-d54.js";import"./index-hXZ0xJ5K.js";import"./index-BrxRfeP6.js";import"./Combination-oqio8wj7.js";import"./index-DXKGQdte.js";import"./cn-HysEarNk.js";import"./Heading-x1iac-Ro.js";import"./IconButton-BV-lyKSZ.js";import"./Spinner-CMYmeqP6.js";import"./use-id-BpLVeQzg.js";import"./index-PSDHuchY.js";import"./index-BGvnaNgq.js";import"./index-DpMICyTS.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-B6xCJ3On.js";import"./scale.generated-CBk-dfEc.js";import"./index-CI2-t_Le.js";const Q=["right","left"],X=["normal","wide"],me=["primary","secondary","tertiary","danger","neutral"],pe=[["nishant","Nishant Bhaskar — Staff Engineer, Google"],["ritika","Ritika Menon — SDE III, Amazon"],["kabir","Kabir Sethi — Engineering Manager, Uber"]],Se=[["on-track","On track for the Week 6 assessment"],["follow-up","Needs a follow-up session this week"],["escalate","Escalate to the programme office"]];function C(){return e.createElement(T,null,e.createElement(a,{label:"Super Mentor",required:!0,help:"Only mentors mapped to Cohort 7 are listed."},e.createElement(te,{defaultValue:"nishant"},e.createElement(re,null,e.createElement(ne,null,e.createElement(ae,null))),e.createElement(oe,null,pe.map(([r,t])=>e.createElement(ie,{key:r,value:r},t))))),e.createElement(a,{label:"Topic covered"},e.createElement(b,{defaultValue:"Balanced BSTs, AVL rotations and order-statistic trees"})),e.createElement(a,{label:"Duration (minutes)"},e.createElement(b,{type:"number",min:15,max:180,step:15,defaultValue:45})),e.createElement(T,{legend:"Outcome",variant:"choices"},e.createElement(se,{defaultValue:"on-track","aria-label":"Outcome"},Se.map(([r,t])=>e.createElement(a,{key:r,label:t,orientation:"horizontal"},e.createElement(le,{value:r}))))),e.createElement(a,{label:"Session notes",help:"Visible to the student, their mentor and the programme office."},e.createElement(de,{defaultValue:"Aarav can derive the rotation cases but is still hand-waving the height invariant proof; assigned CLRS 13.3 and a second pass at the augmented tree problem set before Friday."})),e.createElement(a,{label:"Notify Aarav by email at aarav.k@sst.scaler.com",orientation:"horizontal"},e.createElement(ce,null)))}const tr={title:"Organisms/SideDrawer",component:o,subcomponents:{SideDrawerTrigger:g,SideDrawerContent:h,SideDrawerHeader:w,SideDrawerTitle:u,SideDrawerDescription:J,SideDrawerBody:S,SideDrawerFooter:p,SideDrawerClose:m},tags:["autodocs"],parameters:{docs:{description:{component:["An edge panel for a task that needs the page kept visible behind it: editing a record, filtering a","list, logging a mentor session. Not for a decision that blocks everything (that is a Dialog).","","The Dialog contract, on the same Radix primitive: focus trapped and returned, Escape and the scrim","close it, scroll lock, labelled by `SideDrawerTitle`. The scrim is `surface.overlayScrim`. Right edge",'by default (`side="left"` for a collapsed nav rail), `sm` 320 / `md` 400 / `lg` 560px, each capped',"at 92vw. The head and foot stay put; the body scrolls.","","Compound API first; the flat `title` / `eyebrow` / `trigger` / `confirmLabel` form maps onto a","Storyblok blok (the body is `children`)."].join(`
`)}}},args:{title:"Log a mentor session",eyebrow:"Aarav Krishnan · SST-2029-0416",trigger:"Log a mentor session",triggerVariant:"primary",side:"right",size:"normal",cancelLabel:"Cancel",confirmLabel:"Save session",confirmLoading:!1,closeLabel:"Close drawer",defaultOpen:!1,modal:!0},argTypes:{title:{control:"text",description:"Flat form: the drawer title. Setting it turns the flat form on."},eyebrow:{control:"text"},description:{control:"text"},trigger:{control:"text"},triggerVariant:{control:"select",options:me},side:{control:"inline-radio",options:Q},size:{control:"inline-radio",options:X},cancelLabel:{control:"text"},confirmLabel:{control:"text"},confirmLoading:{control:"boolean"},closeLabel:{control:"text"},open:{control:!1,description:"Controlled state. Use `defaultOpen` here; see the Controlled story."},defaultOpen:{control:"boolean"},modal:{control:"boolean"},onOpenChange:{action:"openChange"},onConfirm:{action:"confirm"},children:{control:!1}}},i={render:r=>e.createElement(o,{key:`${String(r.defaultOpen)}-${r.side}-${r.size}`,...r},e.createElement(C,null))},s={parameters:{controls:{disable:!0}},name:"Mentor note (HTML)",render:()=>e.createElement(y,null,e.createElement(f,{label:"trigger · opens the drawer"},e.createElement(o,null,e.createElement(g,{asChild:!0},e.createElement(n,null,e.createElement(Y,null),"Log a mentor session")),e.createElement(h,null,e.createElement(w,{eyebrow:"Aarav Krishnan · SST-2029-0416"},e.createElement(u,null,"Log a mentor session")),e.createElement(S,null,e.createElement(C,null)),e.createElement(p,null,e.createElement(m,{asChild:!0},e.createElement(n,{variant:"tertiary"},"Cancel")),e.createElement(n,null,"Save session"))))),e.createElement(f,{label:"behaviour"},e.createElement(D,{size:"sm",tone:"secondary"},"Slides in over a scrim · focus trapped · ",e.createElement(ee,null,"Esc")," closes")))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(o,{defaultOpen:!0},e.createElement(g,{asChild:!0},e.createElement(n,null,"Log a mentor session")),e.createElement(h,null,e.createElement(w,{eyebrow:"Aarav Krishnan · SST-2029-0416"},e.createElement(u,null,"Log a mentor session")),e.createElement(S,null,e.createElement(C,null)),e.createElement(p,null,e.createElement(m,{asChild:!0},e.createElement(n,{variant:"tertiary"},"Cancel")),e.createElement(n,null,"Save session"))))},d={parameters:{controls:{disable:!0}},name:"Sides and sizes",render:()=>e.createElement(y,null,Q.flatMap(r=>X.map(t=>e.createElement(f,{key:`${r}-${t}`,label:`${r} · ${t}`},e.createElement(o,null,e.createElement(g,{asChild:!0},e.createElement(n,{variant:"secondary"},r," · ",t)),e.createElement(h,{side:r,size:t},e.createElement(w,{eyebrow:"Cohort 7 · Batch of 2029"},e.createElement(u,null,"Filter the roster"),e.createElement(J,null,"84 students match the current filters.")),e.createElement(S,null,e.createElement(a,{label:"Search by name or roll number"},e.createElement(b,{placeholder:"Aarav, SST-2029-0416…"}))),e.createElement(p,null,e.createElement(m,{asChild:!0},e.createElement(n,{variant:"tertiary"},"Clear")),e.createElement(m,{asChild:!0},e.createElement(n,null,"Show 84 students")))))))))},c={parameters:{controls:{disable:!0}},render:function(){const[t,E]=e.useState(!1);return e.createElement(y,null,e.createElement(n,{variant:"secondary",onClick:()=>E(!0)},"Review applicant SST-2029-0416"),e.createElement(D,{size:"sm",tone:"secondary"},"open: ",String(t)),e.createElement(o,{open:t,onOpenChange:E},e.createElement(h,{size:"wide"},e.createElement(w,{eyebrow:"Admissions · Batch of 2029"},e.createElement(u,null,"Aarav Krishnan")),e.createElement(S,null,e.createElement(D,{as:"p",size:"sm",tone:"secondary"},"NSET 82 · Interview on 18 Mar 2026 · Merit scholarship applicant.")),e.createElement(p,null,e.createElement(n,{variant:"tertiary",onClick:()=>E(!1)},"Close")))))}},nr=["Playground","MentorNote","Open","SidesAndSizes","Controlled"];var B,v,x,k,O;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:"{\n  render: args => <SideDrawer key={`${String(args.defaultOpen)}-${args.side}-${args.size}`} {...args}>\n      <MentorSessionForm />\n    </SideDrawer>\n}",...(x=(v=i.parameters)==null?void 0:v.docs)==null?void 0:x.source},description:{story:"The flat form, driven by the controls. The body is `children`.",...(O=(k=i.parameters)==null?void 0:k.docs)==null?void 0:O.description}}};var L,F,z,M,R;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Mentor note (HTML)',
  render: () => <Row>
      <Spec label="trigger · opens the drawer">
        <SideDrawer>
          <SideDrawerTrigger asChild>
            <Button>
              <Plus />
              Log a mentor session
            </Button>
          </SideDrawerTrigger>
          <SideDrawerContent>
            <SideDrawerHeader eyebrow="Aarav Krishnan · SST-2029-0416">
              <SideDrawerTitle>Log a mentor session</SideDrawerTitle>
            </SideDrawerHeader>
            <SideDrawerBody>
              <MentorSessionForm />
            </SideDrawerBody>
            <SideDrawerFooter>
              <SideDrawerClose asChild>
                <Button variant="tertiary">Cancel</Button>
              </SideDrawerClose>
              <Button>Save session</Button>
            </SideDrawerFooter>
          </SideDrawerContent>
        </SideDrawer>
      </Spec>
      <Spec label="behaviour">
        <Text size="sm" tone="secondary">
          Slides in over a scrim · focus trapped · <Kbd>Esc</Kbd> closes
        </Text>
      </Spec>
    </Row>
}`,...(z=(F=s.parameters)==null?void 0:F.docs)==null?void 0:z.source},description:{story:"The HTML's working example, compound: eyebrow, title, the × and a long form.",...(R=(M=s.parameters)==null?void 0:M.docs)==null?void 0:R.description}}};var A,I,$,H,K;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SideDrawer defaultOpen>
      <SideDrawerTrigger asChild>
        <Button>Log a mentor session</Button>
      </SideDrawerTrigger>
      <SideDrawerContent>
        <SideDrawerHeader eyebrow="Aarav Krishnan · SST-2029-0416">
          <SideDrawerTitle>Log a mentor session</SideDrawerTitle>
        </SideDrawerHeader>
        <SideDrawerBody>
          <MentorSessionForm />
        </SideDrawerBody>
        <SideDrawerFooter>
          <SideDrawerClose asChild>
            <Button variant="tertiary">Cancel</Button>
          </SideDrawerClose>
          <Button>Save session</Button>
        </SideDrawerFooter>
      </SideDrawerContent>
    </SideDrawer>
}`,...($=(I=l.parameters)==null?void 0:I.docs)==null?void 0:$.source},description:{story:"Open on load, for review in the four brand × theme combinations.",...(K=(H=l.parameters)==null?void 0:H.docs)==null?void 0:K.description}}};var N,V,P,U,G;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Sides and sizes',
  render: () => <Row>
      {SIDES.flatMap(side => SIZES.map(size => <Spec key={\`\${side}-\${size}\`} label={\`\${side} · \${size}\`}>
            <SideDrawer>
              <SideDrawerTrigger asChild>
                <Button variant="secondary">
                  {side} · {size}
                </Button>
              </SideDrawerTrigger>
              <SideDrawerContent side={side} size={size}>
                <SideDrawerHeader eyebrow="Cohort 7 · Batch of 2029">
                  <SideDrawerTitle>Filter the roster</SideDrawerTitle>
                  <SideDrawerDescription>84 students match the current filters.</SideDrawerDescription>
                </SideDrawerHeader>
                <SideDrawerBody>
                  <Field label="Search by name or roll number">
                    <Input placeholder="Aarav, SST-2029-0416…" />
                  </Field>
                </SideDrawerBody>
                <SideDrawerFooter>
                  <SideDrawerClose asChild>
                    <Button variant="tertiary">Clear</Button>
                  </SideDrawerClose>
                  <SideDrawerClose asChild>
                    <Button>Show 84 students</Button>
                  </SideDrawerClose>
                </SideDrawerFooter>
              </SideDrawerContent>
            </SideDrawer>
          </Spec>))}
    </Row>
}`,...(P=(V=d.parameters)==null?void 0:V.docs)==null?void 0:P.source},description:{story:"Both edges and both widths. Each opens its own drawer.",...(G=(U=d.parameters)==null?void 0:U.docs)==null?void 0:G.description}}};var _,Z,j,q,W;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return <Row>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Review applicant SST-2029-0416
        </Button>
        <Text size="sm" tone="secondary">
          open: {String(open)}
        </Text>
        <SideDrawer open={open} onOpenChange={setOpen}>
          <SideDrawerContent size="wide">
            <SideDrawerHeader eyebrow="Admissions · Batch of 2029">
              <SideDrawerTitle>Aarav Krishnan</SideDrawerTitle>
            </SideDrawerHeader>
            <SideDrawerBody>
              <Text as="p" size="sm" tone="secondary">
                NSET 82 · Interview on 18 Mar 2026 · Merit scholarship applicant.
              </Text>
            </SideDrawerBody>
            <SideDrawerFooter>
              <Button variant="tertiary" onClick={() => setOpen(false)}>
                Close
              </Button>
            </SideDrawerFooter>
          </SideDrawerContent>
        </SideDrawer>
      </Row>;
  }
}`,...(j=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:j.source},description:{story:"Controlled: the app owns `open` (e.g. a row click opens the record). Two-way, so the story still closes.",...(W=(q=c.parameters)==null?void 0:q.docs)==null?void 0:W.description}}};export{c as Controlled,s as MentorNote,l as Open,i as Playground,d as SidesAndSizes,nr as __namedExportsOrder,tr as default};
