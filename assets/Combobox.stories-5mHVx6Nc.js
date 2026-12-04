import{r as e}from"./iframe-DXbzFobU.js";import{C as a}from"./Combobox-BvFuQwWo.js";import{R as b,S as r}from"./story-layout-Dyssaz6G.js";import{F as s}from"./Field-Blouj7yi.js";import{T as Se}from"./Text-BF6xVqE8.js";import{B as ie}from"./Button-lBOCrm8L.js";import{S as ge,a as ye,b as fe,c as we,d as xe,e as Ee}from"./SideDrawer-VrwmZdpE.js";import{I as ve}from"./Input-C4LcK073.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./scale.generated-CBk-dfEc.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-id-BpLVeQzg.js";import"./Popover-COEHqxNV.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-CNnu-d54.js";import"./index-hXZ0xJ5K.js";import"./index-BrxRfeP6.js";import"./Combination-oqio8wj7.js";import"./index-M2RG5F6j.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./Spinner-CMYmeqP6.js";import"./index-CPnONki_.js";import"./Heading-x1iac-Ro.js";import"./IconButton-BV-lyKSZ.js";const de=["sm","md","lg"],o=[{value:"nishant",label:"Nishant Bhaskar — Staff Engineer, Google · distributed systems",group:"Systems & infrastructure"},{value:"kabir",label:"Kabir Sethi — Engineering Manager, Uber · backend architecture",group:"Systems & infrastructure"},{value:"tejas",label:"Tejas Iyer — Principal Engineer, Atlassian · low-level design and systems programming for the capstone track",group:"Systems & infrastructure"},{value:"ritika",label:"Ritika Menon — SDE III, Amazon · interview preparation",group:"Placements & interviews"},{value:"aditya",label:"Aditya Venkatesh — Founder's Office, Flipkart · GTM strategy",group:"Placements & interviews"},{value:"sanya",label:"Sanya Nair — Applied Scientist, Microsoft · machine learning",group:"AI & research"},{value:"priyanka",label:"Priyanka Ghosh — Senior SWE, Meta · at capacity for Cohort 7",group:"AI & research",disabled:!0}],ce=["Data Structures & Algorithms — Semester 3","Operating Systems — Semester 3","System Design I — Semester 4","Applied Machine Learning — Semester 5","Financial Analysis for Founders — SSB, Term 2"].map((t,n)=>({value:`course-${n+1}`,label:t})),pe=[{value:"ritika",label:"Ritika Menon — SDE III, Amazon · interview preparation",group:"Amazon"},{value:"zoya",label:"Zoya Ramachandran — SDM, Amazon · operations research",group:"Amazon"},{value:"farhan",label:"Farhan Amanullah — Principal SDE, Amazon · at capacity until Term 4",group:"Amazon",disabled:!0}],y=t=>`No mentor matches “${t}”. Request one from the programme office.`,ot={title:"Molecules/Combobox",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A text field that filters a list as you type, for sets too long for a Select: mentors, courses,","companies. Not for four options.","","The APG combobox with a listbox popup: the field keeps focus; typing opens and filters; ↓ / ↑ move the","active option (`aria-activedescendant`); Enter picks and writes the label into the field; Escape closes,","a second Escape clears; Alt+↓ / Alt+↑ open and close. Disabled options stay visible and are skipped.","","The field is our `Input` (size, invalid, disabled) and takes every Input prop and the `ref`, so a `Field`","wires its label, help and error onto it. The popup is M3 `PopoverContent`, exactly the field’s width.","Remote options: `shouldFilter={false}` + `onInputValueChange` + `loading`."].join(`
`)}}},args:{options:o,placeholder:"Search by name, company or specialism…",listLabel:"Super Mentors","aria-label":"Assign a Super Mentor",size:"md",defaultValue:null,defaultOpen:!1,shouldFilter:!0,loading:!1,loadingText:"Searching 412 mentors…",emptyText:"No mentor matches. Request one from the programme office.",disabled:!1,name:"mentor"},argTypes:{options:{control:"object"},placeholder:{control:"text"},listLabel:{control:"text"},"aria-label":{control:"text"},size:{control:"inline-radio",options:de},value:{control:!1,description:"Controlled value. Use `defaultValue` here; see the Controlled story."},defaultValue:{control:"text"},inputValue:{control:!1,description:"Controlled text. Use `defaultInputValue` here; see the Async story."},defaultInputValue:{control:"text"},open:{control:!1,description:"Controlled open state. Use `defaultOpen` here."},defaultOpen:{control:"boolean"},shouldFilter:{control:"boolean"},filter:{control:!1},loading:{control:"boolean"},loadingText:{control:"text"},emptyText:{control:"text"},disabled:{control:"boolean"},name:{control:"text"},container:{control:!1},className:{control:"text"},onValueChange:{action:"valueChange"},onInputValueChange:{action:"inputValueChange"},onOpenChange:{action:"openChange"}}},l={render:t=>e.createElement("div",{style:{width:"100%",maxWidth:420}},e.createElement(a,{key:`${String(t.defaultOpen)}-${String(t.defaultValue)}-${t.defaultInputValue}`,...t}))},i={parameters:{controls:{disable:!0}},name:"Type to filter (HTML)",render:()=>e.createElement(b,{align:"start"},e.createElement(r,{label:"combobox · find a Super Mentor (try “ama”, “goo”, “sys”)"},e.createElement("div",{style:{width:"100%",maxWidth:420}},e.createElement(s,{label:"Assign a Super Mentor",help:"Only mentors with capacity in Cohort 7 are listed."},e.createElement(a,{options:o,listLabel:"Super Mentors",placeholder:"Search by name, company or specialism…",emptyText:y})))),e.createElement(r,{label:"combobox · course search"},e.createElement("div",{style:{width:"100%",maxWidth:360}},e.createElement(s,{label:"Course"},e.createElement(a,{options:ce,listLabel:"Courses",placeholder:"Search courses…"})))))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(b,{align:"start"},e.createElement(r,{label:"open · grouped, one option highlighted, one at capacity and disabled"},e.createElement("div",{style:{width:"100%",maxWidth:360,height:220}},e.createElement(a,{"aria-label":"Super Mentor, open",listLabel:"Super Mentors, filtered",options:pe,defaultInputValue:"ama",defaultOpen:!0}))),e.createElement(r,{label:"no match"},e.createElement("div",{style:{width:"100%",maxWidth:360,height:120}},e.createElement(a,{"aria-label":"Super Mentor, no match",listLabel:"Super Mentors, no results",options:o,defaultInputValue:"quantum",defaultOpen:!0,emptyText:y}))))},c={parameters:{controls:{disable:!0}},name:"Invalid, disabled, loading",render:()=>e.createElement(b,{align:"start"},e.createElement(r,{label:"invalid"},e.createElement(a,{"aria-label":"Super Mentor, invalid",options:o,defaultInputValue:"Nishant Bhaskarr","aria-invalid":!0})),e.createElement(r,{label:"disabled"},e.createElement(a,{"aria-label":"Super Mentor, disabled",options:o,defaultValue:"nishant",disabled:!0})),e.createElement(r,{label:"in a Field with an error"},e.createElement("div",{style:{width:"100%",maxWidth:320}},e.createElement(s,{label:"Super Mentor",error:"Pick a mentor from the list."},e.createElement(a,{options:o,defaultInputValue:"Nishant Bhaskarr"})))),e.createElement(r,{label:"loading remote options (the list row)"},e.createElement("div",{style:{width:"100%",maxWidth:320,height:90}},e.createElement(a,{"aria-label":"Super Mentor, loading",options:[],shouldFilter:!1,loading:!0,loadingText:"Searching 412 mentors…",defaultInputValue:"sys",defaultOpen:!0}))))},Ce=o.concat(pe.map(t=>({...t,value:`${t.value}-amzn`}))),p={parameters:{controls:{disable:!0}},render:function(){const[n,S]=e.useState(""),[g,f]=e.useState(!1),[ue,w]=e.useState([]);return e.useEffect(()=>{if(!n){w([]);return}f(!0);const me=window.setTimeout(()=>{const he=n.toLowerCase();w(Ce.filter(x=>x.label.toLowerCase().includes(he)).map(({group:x,...be})=>be)),f(!1)},600);return()=>window.clearTimeout(me)},[n]),e.createElement("div",{style:{width:"100%",maxWidth:420}},e.createElement(s,{label:"Assign a Super Mentor",help:"Searches all 412 mentors on the server."},e.createElement(a,{options:g?[]:ue,shouldFilter:!1,inputValue:n,onInputValueChange:S,loading:g,loadingText:"Searching 412 mentors…",emptyText:y,listLabel:"Super Mentors",placeholder:"Search by name, company or specialism…"})))}},u={parameters:{controls:{disable:!0}},render:function(){const[n,S]=e.useState("ritika");return e.createElement("div",{style:{width:"100%",maxWidth:420,display:"grid",gap:12}},e.createElement(s,{label:"Assign a Super Mentor"},e.createElement(a,{options:o,value:n,onValueChange:g=>S(g),listLabel:"Super Mentors"})),e.createElement(b,null,e.createElement(Se,{size:"sm",tone:"secondary"},"value: ",String(n)),e.createElement(ie,{size:"sm",variant:"secondary",onClick:()=>S("sanya")},"Assign Sanya")))}},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(b,{align:"start"},de.map(t=>e.createElement(r,{key:t,label:t},e.createElement("div",{style:{width:"100%",maxWidth:280}},e.createElement(a,{size:t,"aria-label":`Course, ${t}`,options:ce,placeholder:"Search courses…"})))))},h={parameters:{controls:{disable:!0}},name:"In a SideDrawer",render:()=>e.createElement(ge,null,e.createElement(ye,{asChild:!0},e.createElement(ie,null,"Reassign mentor")),e.createElement(fe,null,e.createElement(we,{eyebrow:"Aarav Krishnan · SST-2029-0416"},e.createElement(xe,null,"Reassign mentor")),e.createElement(Ee,{className:"grid content-start gap-6"},e.createElement(s,{label:"Assign a Super Mentor",help:"Only mentors with capacity in Cohort 7 are listed."},e.createElement(a,{options:o,listLabel:"Super Mentors",placeholder:"Search by name…",emptyText:y})),e.createElement(s,{label:"Reason"},e.createElement(ve,{defaultValue:"Schedule clash with the Week 6 assessment"})))))},st=["Playground","WorkingExamples","States","InvalidDisabledLoading","Async","Controlled","Sizes","InASideDrawer"];var E,v,C,M,T;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => <div style={{
    width: '100%',
    maxWidth: 420
  }}>
      <Combobox key={\`\${String(args.defaultOpen)}-\${String(args.defaultValue)}-\${args.defaultInputValue}\`} {...args} />
    </div>
}`,...(C=(v=l.parameters)==null?void 0:v.docs)==null?void 0:C.source},description:{story:"Driven by the controls. Type “ama”, “goo” or “sys”.",...(T=(M=l.parameters)==null?void 0:M.docs)==null?void 0:T.description}}};var R,I,A,D,k;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Type to filter (HTML)',
  render: () => <Row align="start">
      <Spec label="combobox · find a Super Mentor (try “ama”, “goo”, “sys”)">
        <div style={{
        width: '100%',
        maxWidth: 420
      }}>
          <Field label="Assign a Super Mentor" help="Only mentors with capacity in Cohort 7 are listed.">
            <Combobox options={MENTORS} listLabel="Super Mentors" placeholder="Search by name, company or specialism…" emptyText={mentorEmpty} />
          </Field>
        </div>
      </Spec>
      <Spec label="combobox · course search">
        <div style={{
        width: '100%',
        maxWidth: 360
      }}>
          <Field label="Course">
            <Combobox options={COURSES} listLabel="Courses" placeholder="Search courses…" />
          </Field>
        </div>
      </Spec>
    </Row>
}`,...(A=(I=i.parameters)==null?void 0:I.docs)==null?void 0:A.source},description:{story:"The HTML's working examples: find a Super Mentor, and course search.",...(k=(D=i.parameters)==null?void 0:D.docs)==null?void 0:k.description}}};var V,O,F,L,W;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row align="start">
      <Spec label="open · grouped, one option highlighted, one at capacity and disabled">
        <div style={{
        width: '100%',
        maxWidth: 360,
        height: 220
      }}>
          <Combobox aria-label="Super Mentor, open" listLabel="Super Mentors, filtered" options={AMAZON} defaultInputValue="ama" defaultOpen />
        </div>
      </Spec>
      <Spec label="no match">
        <div style={{
        width: '100%',
        maxWidth: 360,
        height: 120
      }}>
          <Combobox aria-label="Super Mentor, no match" listLabel="Super Mentors, no results" options={MENTORS} defaultInputValue="quantum" defaultOpen emptyText={mentorEmpty} />
        </div>
      </Spec>
    </Row>
}`,...(F=(O=d.parameters)==null?void 0:O.docs)==null?void 0:F.source},description:{story:"The HTML's “States” row. The open ones start open; click outside and they close like any other.",...(W=(L=d.parameters)==null?void 0:L.docs)==null?void 0:W.description}}};var z,N,B,P,$;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Invalid, disabled, loading',
  render: () => <Row align="start">
      <Spec label="invalid">
        <Combobox aria-label="Super Mentor, invalid" options={MENTORS} defaultInputValue="Nishant Bhaskarr" aria-invalid />
      </Spec>
      <Spec label="disabled">
        <Combobox aria-label="Super Mentor, disabled" options={MENTORS} defaultValue="nishant" disabled />
      </Spec>
      <Spec label="in a Field with an error">
        <div style={{
        width: '100%',
        maxWidth: 320
      }}>
          <Field label="Super Mentor" error="Pick a mentor from the list.">
            <Combobox options={MENTORS} defaultInputValue="Nishant Bhaskarr" />
          </Field>
        </div>
      </Spec>
      <Spec label="loading remote options (the list row)">
        <div style={{
        width: '100%',
        maxWidth: 320,
        height: 90
      }}>
          <Combobox aria-label="Super Mentor, loading" options={[]} shouldFilter={false} loading loadingText="Searching 412 mentors…" defaultInputValue="sys" defaultOpen />
        </div>
      </Spec>
    </Row>
}`,...(B=(N=c.parameters)==null?void 0:N.docs)==null?void 0:B.source},description:{story:"Invalid, disabled, and the loading row, closed.",...($=(P=c.parameters)==null?void 0:P.docs)==null?void 0:$.description}}};var q,H,U,Z,j;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [text, setText] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [results, setResults] = React.useState<ComboboxOption[]>([]);
    React.useEffect(() => {
      if (!text) {
        setResults([]);
        return undefined;
      }
      setLoading(true);
      const id = window.setTimeout(() => {
        const q = text.toLowerCase();
        setResults(REMOTE.filter(option => option.label.toLowerCase().includes(q)).map(({
          group: _,
          ...o
        }) => o));
        setLoading(false);
      }, 600);
      return () => window.clearTimeout(id);
    }, [text]);
    return <div style={{
      width: '100%',
      maxWidth: 420
    }}>
        <Field label="Assign a Super Mentor" help="Searches all 412 mentors on the server.">
          <Combobox options={loading ? [] : results} shouldFilter={false} inputValue={text} onInputValueChange={setText} loading={loading} loadingText="Searching 412 mentors…" emptyText={mentorEmpty} listLabel="Super Mentors" placeholder="Search by name, company or specialism…" />
        </Field>
      </div>;
  }
}`,...(U=(H=p.parameters)==null?void 0:H.docs)==null?void 0:U.source},description:{story:"Remote options: the text is controlled, the list is fetched (600ms here) with `loading` in between.",...(j=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:j.description}}};var G,_,K,J,Q;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [value, setValue] = React.useState<string | null>('ritika');
    return <div style={{
      width: '100%',
      maxWidth: 420,
      display: 'grid',
      gap: 12
    }}>
        <Field label="Assign a Super Mentor">
          <Combobox options={MENTORS} value={value} onValueChange={next => setValue(next)} listLabel="Super Mentors" />
        </Field>
        <Row>
          <Text size="sm" tone="secondary">
            value: {String(value)}
          </Text>
          <Button size="sm" variant="secondary" onClick={() => setValue('sanya')}>
            Assign Sanya
          </Button>
        </Row>
      </div>;
  }
}`,...(K=(_=u.parameters)==null?void 0:_.docs)==null?void 0:K.source},description:{story:"Controlled value, two-way, so the story still works when you pick.",...(Q=(J=u.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var X,Y,ee,te,ae;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row align="start">
      {SIZES.map(size => <Spec key={size} label={size}>
          <div style={{
        width: '100%',
        maxWidth: 280
      }}>
            <Combobox size={size} aria-label={\`Course, \${size}\`} options={COURSES} placeholder="Search courses…" />
          </div>
        </Spec>)}
    </Row>
}`,...(ee=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:ee.source},description:{story:"Sizes follow Input.",...(ae=(te=m.parameters)==null?void 0:te.docs)==null?void 0:ae.description}}};var ne,re,oe,se,le;h.parameters={...h.parameters,docs:{...(ne=h.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'In a SideDrawer',
  render: () => <SideDrawer>
      <SideDrawerTrigger asChild>
        <Button>Reassign mentor</Button>
      </SideDrawerTrigger>
      <SideDrawerContent>
        <SideDrawerHeader eyebrow="Aarav Krishnan · SST-2029-0416">
          <SideDrawerTitle>Reassign mentor</SideDrawerTitle>
        </SideDrawerHeader>
        <SideDrawerBody className="grid content-start gap-6">
          <Field label="Assign a Super Mentor" help="Only mentors with capacity in Cohort 7 are listed.">
            <Combobox options={MENTORS} listLabel="Super Mentors" placeholder="Search by name…" emptyText={mentorEmpty} />
          </Field>
          <Field label="Reason">
            <Input defaultValue="Schedule clash with the Week 6 assessment" />
          </Field>
        </SideDrawerBody>
      </SideDrawerContent>
    </SideDrawer>
}`,...(oe=(re=h.parameters)==null?void 0:re.docs)==null?void 0:oe.source},description:{story:"Inside a SideDrawer: the list portals above the modal, and the drawer's Escape waits for the list's.",...(le=(se=h.parameters)==null?void 0:se.docs)==null?void 0:le.description}}};export{p as Async,u as Controlled,h as InASideDrawer,c as InvalidDisabledLoading,l as Playground,m as Sizes,d as States,i as WorkingExamples,st as __namedExportsOrder,ot as default};
