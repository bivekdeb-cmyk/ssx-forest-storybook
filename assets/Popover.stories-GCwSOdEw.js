import{r as e}from"./iframe-DXbzFobU.js";import{s as ee}from"./Funnel.es-Ctb3PeTP.js";import{n as K}from"./Plus.es-DhJCzxqf.js";import{c as l,a as U,d as o,P as a,b as s}from"./Popover-COEHqxNV.js";import{I as Y}from"./Input-C4LcK073.js";import{B as n}from"./Button-lBOCrm8L.js";import{T as r}from"./Text-BF6xVqE8.js";import{F as y}from"./Field-Blouj7yi.js";import{C as E}from"./Checkbox-DZaYh9i7.js";import{D as $}from"./Divider-Be0gdJGf.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-CNnu-d54.js";import"./index-hXZ0xJ5K.js";import"./index-BrxRfeP6.js";import"./index-qTS608xz.js";import"./Combination-oqio8wj7.js";import"./index-M2RG5F6j.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./index-gHuZECcj.js";import"./cn-HysEarNk.js";import"./scale.generated-CBk-dfEc.js";import"./Spinner-CMYmeqP6.js";import"./use-id-BpLVeQzg.js";const{useArgs:te}=__STORYBOOK_MODULE_PREVIEW_API__,ne=["top","right","bottom","left"],re=["start","center","end"],oe=["none","sm","md"],g=t=>({docs:{story:{inline:!1,height:`${t}px`}}}),We={title:"Molecules/Popover",component:s,subcomponents:{Popover:a,PopoverTrigger:o,PopoverAnchor:U,PopoverClose:l},tags:["autodocs"],parameters:{docs:{description:{component:["A small, dismissible panel anchored to its trigger, holding **real interactive content**:","a short form, a filter, a summary. Heavier than a Tooltip, lighter than a Dialog; never","for a critical or destructive confirmation (a popover can be dismissed by accident).","","`Popover` › `PopoverTrigger asChild` (a `Button`) · `PopoverContent` (`aria-label`, `side`,","`align`, `padding`) › … `PopoverClose asChild` on the control that finishes the task.","`PopoverAnchor` positions the panel against an input group (Combobox, DatePicker).","","Escape and a click outside close it; focus is not trapped; `PopoverClose` returns focus",'to the trigger. The HTML placements: `.popover--end` = `align="end"`, `.popover--above` =','`side="top"`, `.popover--center` = `align="center"`. The panel portals to `<body>`, themed',"by `data-brand` / `data-theme` on `<html>`."].join(`
`)}}},argTypes:{side:{control:"select",options:ne,table:{defaultValue:{summary:"bottom"}},description:"The side of the trigger the panel opens on (`top` = `.popover--above`)."},align:{control:"select",options:re,table:{defaultValue:{summary:"start"}},description:"Alignment against the trigger (`end` = `.popover--end`, `center` = `.popover--center`)."},padding:{control:"select",options:oe,table:{defaultValue:{summary:"md"}},description:"`md` for a form or summary; `sm` for rows with their own inset; `none` for a calendar."},sideOffset:{control:"number",table:{defaultValue:{summary:"6"}}},"aria-label":{control:"text",description:"The dialog’s accessible name."},avoidCollisions:{control:"boolean",table:{defaultValue:{summary:"true"}}},container:{control:!1},children:{control:!1}}},ae=({children:t})=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:48,alignItems:"flex-start"}},t),b=({tag:t,children:i})=>e.createElement("div",{style:{display:"grid",gap:12,alignContent:"start",justifyItems:"start"}},e.createElement("span",{style:{font:"600 12px/1 var(--font-family-sans)",color:"var(--content-secondary)"}},t),i),v=({gap:t=8,children:i})=>e.createElement("div",{style:{display:"grid",gap:t}},i),f=({children:t})=>e.createElement("div",{style:{display:"flex",gap:8,alignItems:"center"}},t),h=({children:t})=>e.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center"}},t);function J(){return e.createElement(v,null,e.createElement(y,{label:"Reviewer email",help:"They will be added to the SSB Cohort 7 shortlisting queue.",required:!0},e.createElement(Y,{type:"email",defaultValue:"meera.subramaniam@scaler.com"})),e.createElement(f,null,e.createElement(l,{asChild:!0},e.createElement(n,{size:"sm"},"Send invite")),e.createElement(l,{asChild:!0},e.createElement(n,{size:"sm",variant:"tertiary"},"Cancel"))))}function se(t){return e.createElement(a,{...t},e.createElement(o,{asChild:!0},e.createElement(n,{variant:"secondary"},e.createElement(K,{weight:"bold"}),"Invite reviewer")),e.createElement(s,{"aria-label":"Invite a reviewer to Cohort 7"},e.createElement(J,null)))}const c={args:{open:!0,side:"bottom",align:"start",padding:"md",sideOffset:6,"aria-label":"Invite a reviewer to Cohort 7"},argTypes:{open:{control:"boolean",description:"Story only: the panel is open (two-way)."}},parameters:g(360),render:function({open:i,...Q}){const[,X]=te();return e.createElement("div",{style:{padding:"140px 0 220px 0",display:"flex",justifyContent:"center"}},e.createElement(a,{open:i,onOpenChange:Z=>X({open:Z})},e.createElement(o,{asChild:!0},e.createElement(n,{variant:"secondary"},e.createElement(K,{weight:"bold"}),"Invite reviewer")),e.createElement(s,{...Q},e.createElement(J,null))))}},p={name:"Working example — a short form",parameters:{...g(300),controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:220}},e.createElement(se,{defaultOpen:!0}))},m={name:"Filter popover",parameters:{...g(300),controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:220}},e.createElement(a,{defaultOpen:!0},e.createElement(o,{asChild:!0},e.createElement(n,{variant:"secondary"},e.createElement(ee,null),"Campus")),e.createElement(s,{"aria-label":"Filter by campus"},e.createElement(v,null,e.createElement(y,{label:"Bengaluru",orientation:"horizontal"},e.createElement(E,{defaultChecked:!0})),e.createElement(y,{label:"Hyderabad",orientation:"horizontal"},e.createElement(E,null)),e.createElement(y,{label:"Remote / online cohort",orientation:"horizontal"},e.createElement(E,null)),e.createElement($,null),e.createElement(f,null,e.createElement(l,{asChild:!0},e.createElement(n,{size:"sm"},"Apply")),e.createElement(n,{size:"sm",variant:"tertiary"},"Reset"))))))},d={name:"Placement — end, above, center",parameters:{...g(420),controls:{disable:!0}},render:()=>e.createElement("div",{style:{padding:"200px 0 120px"}},e.createElement(ae,null,e.createElement(b,{tag:'align="end" · .popover--end'},e.createElement("div",{style:{width:"100%",maxWidth:360}},e.createElement(h,null,e.createElement(r,{size:"sm",tone:"secondary"},"Cohort 7 · Bengaluru"),e.createElement(a,{defaultOpen:!0},e.createElement(o,{asChild:!0},e.createElement(n,{size:"sm",variant:"secondary"},"Row actions")),e.createElement(s,{align:"end","aria-label":"Actions for Cohort 7",className:"w-[300px]"},e.createElement(v,null,e.createElement(r,{size:"sm",tone:"secondary"},"A trigger at the trailing edge of a table row or a toolbar. Left-anchored, this panel would run off the page."),e.createElement(f,null,e.createElement(l,{asChild:!0},e.createElement(n,{size:"sm"},"Done"))))))))),e.createElement(b,{tag:'side="top" · .popover--above'},e.createElement(a,null,e.createElement(o,{asChild:!0},e.createElement(n,{size:"sm",variant:"secondary"},"Fee breakdown")),e.createElement(s,{side:"top","aria-label":"Semester 4 fee breakdown"},e.createElement(v,null,e.createElement(h,null,e.createElement(r,{size:"sm"},"Tuition"),e.createElement(r,{size:"sm",className:"tabular-nums"},"₹2,40,000")),e.createElement(h,null,e.createElement(r,{size:"sm"},"Hostel & mess"),e.createElement(r,{size:"sm",className:"tabular-nums"},"₹35,000")),e.createElement($,null),e.createElement(h,null,e.createElement(r,{size:"sm"},e.createElement("strong",null,"Due 30 Nov 2026")),e.createElement(r,{size:"sm",className:"tabular-nums"},e.createElement("strong",null,"₹2,75,000"))),e.createElement(l,{asChild:!0},e.createElement(n,{size:"sm",variant:"tertiary"},"Close")))))),e.createElement(b,{tag:'align="center" · .popover--center'},e.createElement(a,null,e.createElement(o,{asChild:!0},e.createElement(n,{size:"sm",variant:"secondary"},"Attendance")),e.createElement(s,{align:"center","aria-label":"Attendance detail",className:"w-[260px]"},e.createElement(v,null,e.createElement(r,{size:"sm",tone:"secondary"},"82% across 14 weeks. The policy floor for sitting the endsem is 75%."),e.createElement(l,{asChild:!0},e.createElement(n,{size:"sm",variant:"tertiary"},"Close"))))))))},u={name:"Anchor (for Combobox / DatePicker)",parameters:{...g(300),controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:200}},e.createElement(a,{defaultOpen:!0},e.createElement(U,{style:{display:"flex",gap:8,width:"100%",maxWidth:320}},e.createElement(Y,{"aria-label":"Mentor",defaultValue:"Ishita"}),e.createElement(o,{asChild:!0},e.createElement(n,{variant:"secondary"},"Pick"))),e.createElement(s,{"aria-label":"Mentors",padding:"sm",className:"w-(--radix-popover-trigger-width) min-w-[min(320px,var(--radix-popover-content-available-width))]",onOpenAutoFocus:t=>t.preventDefault()},e.createElement(r,{size:"sm",className:"px-3 py-2"},"Ishita Raghunathan"),e.createElement(r,{size:"sm",className:"px-3 py-2"},"Rohan Bhatia"))))},Ve=["Playground","WorkingExample","FilterPopover","Placement","Anchored"];var C,P,x,w,T;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    open: true,
    side: 'bottom',
    align: 'start',
    padding: 'md',
    sideOffset: 6,
    'aria-label': 'Invite a reviewer to Cohort 7'
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Story only: the panel is open (two-way).'
    }
  },
  parameters: openInDocs(360),
  render: function PlaygroundStory({
    open,
    ...content
  }) {
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    return <div style={{
      padding: '140px 0 220px 0',
      display: 'flex',
      justifyContent: 'center'
    }}>
        <Popover open={open} onOpenChange={next => updateArgs({
        open: next
      })}>
          <PopoverTrigger asChild>
            <Button variant="secondary">
              <Plus weight="bold" />
              Invite reviewer
            </Button>
          </PopoverTrigger>
          <PopoverContent {...content}>
            <InviteForm />
          </PopoverContent>
        </Popover>
      </div>;
  }
}`,...(x=(P=c.parameters)==null?void 0:P.docs)==null?void 0:x.source},description:{story:"`open` is two-way: clicking the trigger, Escape, a click outside or a\nPopoverClose update the control, and the control opens the panel.",...(T=(w=c.parameters)==null?void 0:w.docs)==null?void 0:T.description}}};var B,z,k,S,A;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Working example — a short form',
  parameters: {
    ...openInDocs(300),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 220
  }}>
      <InvitePopover defaultOpen />
    </div>
}`,...(k=(z=p.parameters)==null?void 0:z.docs)==null?void 0:k.source},description:{story:"The short form, open. Send and Cancel are `PopoverClose`: they return focus to the trigger.",...(A=(S=p.parameters)==null?void 0:S.docs)==null?void 0:A.description}}};var I,D,F,N,O;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Filter popover',
  parameters: {
    ...openInDocs(300),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 220
  }}>
      <Popover defaultOpen>
        <PopoverTrigger asChild>
          <Button variant="secondary">
            <Funnel />
            Campus
          </Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Filter by campus">
          <Stack>
            <Field label="Bengaluru" orientation="horizontal">
              <Checkbox defaultChecked />
            </Field>
            <Field label="Hyderabad" orientation="horizontal">
              <Checkbox />
            </Field>
            <Field label="Remote / online cohort" orientation="horizontal">
              <Checkbox />
            </Field>
            <Divider />
            <HStack>
              <PopoverClose asChild>
                <Button size="sm">Apply</Button>
              </PopoverClose>
              <Button size="sm" variant="tertiary">
                Reset
              </Button>
            </HStack>
          </Stack>
        </PopoverContent>
      </Popover>
    </div>
}`,...(F=(D=m.parameters)==null?void 0:D.docs)==null?void 0:F.source},description:{story:"A filter. Apply closes the panel; Reset deliberately does not.",...(O=(N=m.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};var R,H,W,V,_;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Placement — end, above, center',
  parameters: {
    ...openInDocs(420),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    padding: '200px 0 120px'
  }}>
      <Row>
        <Spec tag='align="end" · .popover--end'>
          <div style={{
          width: '100%',
          maxWidth: 360
        }}>
            <Between>
              <Text size="sm" tone="secondary">
                Cohort 7 · Bengaluru
              </Text>
              <Popover defaultOpen>
                <PopoverTrigger asChild>
                  <Button size="sm" variant="secondary">
                    Row actions
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" aria-label="Actions for Cohort 7" className="w-[300px]">
                  <Stack>
                    <Text size="sm" tone="secondary">
                      A trigger at the trailing edge of a table row or a toolbar. Left-anchored, this panel
                      would run off the page.
                    </Text>
                    <HStack>
                      <PopoverClose asChild>
                        <Button size="sm">Done</Button>
                      </PopoverClose>
                    </HStack>
                  </Stack>
                </PopoverContent>
              </Popover>
            </Between>
          </div>
        </Spec>
        <Spec tag='side="top" · .popover--above'>
          <Popover>
            <PopoverTrigger asChild>
              <Button size="sm" variant="secondary">
                Fee breakdown
              </Button>
            </PopoverTrigger>
            <PopoverContent side="top" aria-label="Semester 4 fee breakdown">
              <Stack>
                <Between>
                  <Text size="sm">Tuition</Text>
                  <Text size="sm" className="tabular-nums">
                    ₹2,40,000
                  </Text>
                </Between>
                <Between>
                  <Text size="sm">Hostel &amp; mess</Text>
                  <Text size="sm" className="tabular-nums">
                    ₹35,000
                  </Text>
                </Between>
                <Divider />
                <Between>
                  <Text size="sm">
                    <strong>Due 30 Nov 2026</strong>
                  </Text>
                  <Text size="sm" className="tabular-nums">
                    <strong>₹2,75,000</strong>
                  </Text>
                </Between>
                <PopoverClose asChild>
                  <Button size="sm" variant="tertiary">
                    Close
                  </Button>
                </PopoverClose>
              </Stack>
            </PopoverContent>
          </Popover>
        </Spec>
        <Spec tag='align="center" · .popover--center'>
          <Popover>
            <PopoverTrigger asChild>
              <Button size="sm" variant="secondary">
                Attendance
              </Button>
            </PopoverTrigger>
            <PopoverContent align="center" aria-label="Attendance detail" className="w-[260px]">
              <Stack>
                <Text size="sm" tone="secondary">
                  82% across 14 weeks. The policy floor for sitting the endsem is 75%.
                </Text>
                <PopoverClose asChild>
                  <Button size="sm" variant="tertiary">
                    Close
                  </Button>
                </PopoverClose>
              </Stack>
            </PopoverContent>
          </Popover>
        </Spec>
      </Row>
    </div>
}`,...(W=(H=d.parameters)==null?void 0:H.docs)==null?void 0:W.source},description:{story:"The HTML's three placement modifiers. Click each trigger (one open at a time).",...(_=(V=d.parameters)==null?void 0:V.docs)==null?void 0:_.description}}};var M,L,j,q,G;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Anchor (for Combobox / DatePicker)',
  parameters: {
    ...openInDocs(300),
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 200
  }}>
      <Popover defaultOpen>
        <PopoverAnchor style={{
        display: 'flex',
        gap: 8,
        width: '100%',
        maxWidth: 320
      }}>
          <Input aria-label="Mentor" defaultValue="Ishita" />
          <PopoverTrigger asChild>
            <Button variant="secondary">Pick</Button>
          </PopoverTrigger>
        </PopoverAnchor>
        <PopoverContent aria-label="Mentors" padding="sm" className="w-(--radix-popover-trigger-width) min-w-[min(320px,var(--radix-popover-content-available-width))]" onOpenAutoFocus={e => e.preventDefault()}>
          <Text size="sm" className="px-3 py-2">
            Ishita Raghunathan
          </Text>
          <Text size="sm" className="px-3 py-2">
            Rohan Bhatia
          </Text>
        </PopoverContent>
      </Popover>
    </div>
}`,...(j=(L=u.parameters)==null?void 0:L.docs)==null?void 0:j.source},description:{story:"An anchor that is not the trigger: the panel lines up with the whole group (Combobox / DatePicker).",...(G=(q=u.parameters)==null?void 0:q.docs)==null?void 0:G.description}}};export{u as Anchored,m as FilterPopover,d as Placement,c as Playground,p as WorkingExample,Ve as __namedExportsOrder,We as default};
