import{r as e}from"./iframe-DXbzFobU.js";import{S as a}from"./SearchInput-DcOjC7kF.js";import{F as T}from"./Field-Blouj7yi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-id-BpLVeQzg.js";import"./Input-C4LcK073.js";import"./Spinner-CMYmeqP6.js";import"./IconButton-BV-lyKSZ.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";const{useArgs:k}=__STORYBOOK_MODULE_PREVIEW_API__,Z={title:"Molecules/SearchInput",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A query that narrows a set already on screen: leading magnifier, a clear button once there is","something to clear (Escape does the same), an optional live result count. A query that navigates","to a results page is a search **form**, not this.","","The field is `Input` (same recipe). `className` goes on the root; every other prop, the ref and","`id` go on the `<input>`. Without a visible label, give it an `aria-label`."].join(`
`)}}},args:{"aria-label":"Search students",placeholder:"Search students, cohorts, application IDs…",value:"system design capstone",size:"md",loading:!1,loadingText:"Searching…",resultCount:"27 of 412 students match",clearLabel:"Clear search",disabled:!1,readOnly:!1},argTypes:{value:{control:"text"},defaultValue:{control:!1,description:"Ignored here: `value` is always set in this story, so the field never falls back to it."},placeholder:{control:"text"},size:{control:"inline-radio",options:["sm","md","lg"]},loading:{control:"boolean"},loadingText:{control:"text"},resultCount:{control:"text"},clearLabel:{control:"text"},disabled:{control:"boolean"},readOnly:{control:"boolean"},"aria-label":{control:"text"},onValueChange:{control:!1},onClear:{control:!1}},decorators:[t=>e.createElement("div",{className:"max-w-[420px]"},e.createElement(t,null))]},l=({label:t,children:r})=>e.createElement("div",{className:"flex min-w-[min(300px,100%)] flex-1 flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},t),r),n={render:function(r){const[,o]=k();return e.createElement(a,{...r,onValueChange:m=>o({value:m})})}},s={parameters:{controls:{disable:!0}},render:function(){const r=["Aarav Krishnan","Ishita Raghunathan","Meera Subramaniam","Rohan Iyer","Sushmita Krishnan"],[o,m]=e.useState("krish"),p=r.filter(c=>c.toLowerCase().includes(o.toLowerCase()));return e.createElement("div",{className:"flex flex-col gap-3"},e.createElement(a,{"aria-label":"Search students",placeholder:"Search students…",value:o,onValueChange:m,resultCount:`${p.length} of ${r.length} students match`}),e.createElement("ul",{className:"m-0 list-none p-0 text-sm text-content"},p.map(c=>e.createElement("li",{key:c},c))))}},i={parameters:{controls:{disable:!0}},decorators:[t=>e.createElement("div",{className:"max-w-none"},e.createElement(t,null))],render:()=>e.createElement("div",{className:"flex max-w-[720px] flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(l,{label:"empty"},e.createElement(a,{"aria-label":"Search students",placeholder:"Search students, cohorts, application IDs…"})),e.createElement(l,{label:"with a query typed + clear"},e.createElement(a,{"aria-label":"Search students",defaultValue:"system design capstone",resultCount:"27 of 412 students match"})),e.createElement(l,{label:"no matches"},e.createElement(a,{"aria-label":"Search students",defaultValue:"quantitative finance elective — Hyderabad campus, Batch of 2029",resultCount:"0 of 412 students match"})),e.createElement(l,{label:"loading results"},e.createElement(a,{"aria-label":"Search students",defaultValue:"GSoC 2026",loading:!0})),e.createElement(l,{label:"disabled"},e.createElement(a,{"aria-label":"Search students",placeholder:"Search students…",disabled:!0})),e.createElement(l,{label:"small"},e.createElement(a,{"aria-label":"Search modules",placeholder:"Filter modules…",size:"sm"})))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(T,{label:"Find a student",help:"Name, roll number or application ID."},e.createElement(a,{placeholder:"e.g. SST-2029-0416"}))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},["sm","md","lg"].map(t=>e.createElement(a,{key:t,size:t,"aria-label":`Search ${t}`,defaultValue:"capstone"})),e.createElement(a,{"aria-label":"Search loading",defaultValue:"GSoC",loading:!0}),e.createElement(a,{"aria-label":"Search disabled",placeholder:"Search students…",disabled:!0}),e.createElement(a,{"aria-label":"Search invalid",defaultValue:"x","aria-invalid":!0}))},ee=["Playground","LiveFilter","States","InAField","Matrix"];var h,S,b,g,f;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: function PlaygroundStory(args) {
    const [, updateArgs] = useArgs<SearchInputProps>();
    return <SearchInput {...args} onValueChange={value => updateArgs({
      value
    })} />;
  }
}`,...(b=(S=n.parameters)==null?void 0:S.docs)==null?void 0:b.source},description:{story:"Two-way: typing and clearing update the `value` control, and the control drives the field.",...(f=(g=n.parameters)==null?void 0:g.docs)==null?void 0:f.description}}};var x,y,v,E,I;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function LiveFilterStory() {
    const students = ['Aarav Krishnan', 'Ishita Raghunathan', 'Meera Subramaniam', 'Rohan Iyer', 'Sushmita Krishnan'];
    const [q, setQ] = React.useState('krish');
    const hits = students.filter(s => s.toLowerCase().includes(q.toLowerCase()));
    return <div className="flex flex-col gap-3">
        <SearchInput aria-label="Search students" placeholder="Search students…" value={q} onValueChange={setQ} resultCount={\`\${hits.length} of \${students.length} students match\`} />
        <ul className="m-0 list-none p-0 text-sm text-content">
          {hits.map(s => <li key={s}>{s}</li>)}
        </ul>
      </div>;
  }
}`,...(v=(y=s.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"A real filter: the count follows the query.",...(I=(E=s.parameters)==null?void 0:E.docs)==null?void 0:I.description}}};var C,w,V;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div className="max-w-none"><Story /></div>],
  render: () => <div className="flex max-w-[720px] flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="empty">
        <SearchInput aria-label="Search students" placeholder="Search students, cohorts, application IDs…" />
      </Spec>
      <Spec label="with a query typed + clear">
        <SearchInput aria-label="Search students" defaultValue="system design capstone" resultCount="27 of 412 students match" />
      </Spec>
      <Spec label="no matches">
        <SearchInput aria-label="Search students" defaultValue="quantitative finance elective — Hyderabad campus, Batch of 2029" resultCount="0 of 412 students match" />
      </Spec>
      <Spec label="loading results">
        <SearchInput aria-label="Search students" defaultValue="GSoC 2026" loading />
      </Spec>
      <Spec label="disabled">
        <SearchInput aria-label="Search students" placeholder="Search students…" disabled />
      </Spec>
      <Spec label="small">
        <SearchInput aria-label="Search modules" placeholder="Filter modules…" size="sm" />
      </Spec>
    </div>
}`,...(V=(w=i.parameters)==null?void 0:w.docs)==null?void 0:V.source}}};var N,F,A;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Field label="Find a student" help="Name, roll number or application ID.">
      <SearchInput placeholder="e.g. SST-2029-0416" />
    </Field>
}`,...(A=(F=d.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var q,L,_;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {(['sm', 'md', 'lg'] as const).map(size => <SearchInput key={size} size={size} aria-label={\`Search \${size}\`} defaultValue="capstone" />)}
      <SearchInput aria-label="Search loading" defaultValue="GSoC" loading />
      <SearchInput aria-label="Search disabled" placeholder="Search students…" disabled />
      <SearchInput aria-label="Search invalid" defaultValue="x" aria-invalid />
    </div>
}`,...(_=(L=u.parameters)==null?void 0:L.docs)==null?void 0:_.source}}};export{d as InAField,s as LiveFilter,u as Matrix,n as Playground,i as States,ee as __namedExportsOrder,Z as default};
