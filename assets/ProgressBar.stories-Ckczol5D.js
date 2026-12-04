import{r as e}from"./iframe-DXbzFobU.js";import{P as a}from"./ProgressBar-DbU6SYue.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";const V={title:"Atoms/ProgressBar",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["Determinate progress through a task with a knowable end. No `value` = indeterminate",'(duration genuinely unknown); no notion of "how far" at all = Spinner.',"",'`role="progressbar"` with `aria-valuemin/max/now` in the task\'s own units — `min={0}',"max={12} value={4}` fills a third. Indeterminate omits `aria-valuenow`. Needs a name","(`aria-label` / `aria-labelledby`); `aria-valuetext` says it in words."].join(`
`)}}},args:{"aria-label":"Module 4 of 12 complete",value:33},decorators:[t=>e.createElement("div",{className:"max-w-region-lg"},t())]},r=({label:t,children:i})=>e.createElement("div",{className:"grid gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},t),i),n={},l={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-6"},e.createElement(r,{label:"0% · empty track"},e.createElement(a,{"aria-label":"Capstone project progress",value:0})),e.createElement(r,{label:"33%"},e.createElement(a,{"aria-label":"Module 4 of 12 complete",value:33})),e.createElement(r,{label:"72%"},e.createElement(a,{"aria-label":"Uploading transcript.pdf, 72 percent",value:72})),e.createElement(r,{label:"own units · 4 of 12 modules"},e.createElement(a,{"aria-label":"B.Sc. Computer Science & AI — Year 1 modules",min:0,max:12,value:4,"aria-valuetext":"Module 4 of 12 complete"})),e.createElement(r,{label:"complete · 100%"},e.createElement(a,{"aria-label":"Data Structures & Algorithms — Week 6 complete",value:100})))},o={args:{value:null,"aria-label":"Uploading transcript.pdf"}},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid grid-cols-[minmax(0,1fr)] gap-8"},e.createElement("div",{className:"grid grid-cols-[minmax(0,1fr)] gap-2"},e.createElement("div",{className:"flex items-baseline justify-between"},e.createElement("span",{id:"pb-mod",className:"text-sm font-semibold text-content"},"Module 4 of 12 complete"),e.createElement("span",{className:"text-sm text-content-secondary tabular-nums"},"33%")),e.createElement(a,{"aria-labelledby":"pb-mod",value:33,"aria-valuetext":"Module 4 of 12 complete"}),e.createElement("p",{className:"m-0 text-sm text-content-secondary"},"Next up: Data Structures & Algorithms — Week 6. Due ",e.createElement("span",{className:"tabular-nums"},"14 Mar 2026, 11:59 PM"),".")),e.createElement("div",{className:"grid grid-cols-[minmax(0,1fr)] gap-2"},e.createElement("div",{className:"flex items-baseline justify-between gap-4"},e.createElement("span",{className:"truncate text-sm font-semibold text-content"},"Aarav_Krishnan_Class12_Marksheet_CBSE_2025_attested.pdf"),e.createElement("span",{className:"text-sm text-content-secondary tabular-nums"},"72%")),e.createElement(a,{"aria-label":"Uploading the attested Class 12 marksheet",value:72}),e.createElement("p",{className:"m-0 text-sm text-content-secondary"},e.createElement("span",{className:"tabular-nums"},"6.1 MB")," of ",e.createElement("span",{className:"tabular-nums"},"8.4 MB")," — about 4 seconds left.")))},s={parameters:{controls:{disable:!0}},render:function(){const[i,A]=e.useState(10);return e.useEffect(()=>{const D=window.setInterval(()=>A(d=>d>=100?0:d+10),700);return()=>window.clearInterval(D)},[]),e.createElement(a,{"aria-label":"Uploading",value:i})}},m={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},[0,33,72,100].map(t=>e.createElement(a,{key:t,"aria-label":`${t}%`,value:t})),e.createElement(a,{"aria-label":"indeterminate"}))},K=["Playground","Determinate","Indeterminate","InContext","Live","Matrix"];var p,u,b;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(b=(u=n.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var g,v,x;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-6">
      <Spec label="0% · empty track"><ProgressBar aria-label="Capstone project progress" value={0} /></Spec>
      <Spec label="33%"><ProgressBar aria-label="Module 4 of 12 complete" value={33} /></Spec>
      <Spec label="72%"><ProgressBar aria-label="Uploading transcript.pdf, 72 percent" value={72} /></Spec>
      <Spec label="own units · 4 of 12 modules">
        <ProgressBar aria-label="B.Sc. Computer Science & AI — Year 1 modules" min={0} max={12} value={4} aria-valuetext="Module 4 of 12 complete" />
      </Spec>
      <Spec label="complete · 100%"><ProgressBar aria-label="Data Structures & Algorithms — Week 6 complete" value={100} /></Spec>
    </div>
}`,...(x=(v=l.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var f,E,N;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    value: null,
    'aria-label': 'Uploading transcript.pdf'
  }
}`,...(N=(E=o.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};var S,y,w;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
        <div className="flex items-baseline justify-between">
          <span id="pb-mod" className="text-sm font-semibold text-content">Module 4 of 12 complete</span>
          <span className="text-sm text-content-secondary tabular-nums">33%</span>
        </div>
        <ProgressBar aria-labelledby="pb-mod" value={33} aria-valuetext="Module 4 of 12 complete" />
        <p className="m-0 text-sm text-content-secondary">
          Next up: Data Structures &amp; Algorithms — Week 6. Due <span className="tabular-nums">14 Mar 2026, 11:59 PM</span>.
        </p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <span className="truncate text-sm font-semibold text-content">Aarav_Krishnan_Class12_Marksheet_CBSE_2025_attested.pdf</span>
          <span className="text-sm text-content-secondary tabular-nums">72%</span>
        </div>
        <ProgressBar aria-label="Uploading the attested Class 12 marksheet" value={72} />
        <p className="m-0 text-sm text-content-secondary"><span className="tabular-nums">6.1 MB</span> of <span className="tabular-nums">8.4 MB</span> — about 4 seconds left.</p>
      </div>
    </div>
}`,...(w=(y=c.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var B,M,h,P,k;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function LiveStory() {
    const [v, setV] = React.useState(10);
    React.useEffect(() => {
      const t = window.setInterval(() => setV(x => x >= 100 ? 0 : x + 10), 700);
      return () => window.clearInterval(t);
    }, []);
    return <ProgressBar aria-label="Uploading" value={v} />;
  }
}`,...(h=(M=s.parameters)==null?void 0:M.docs)==null?void 0:h.source},description:{story:"Controlled from outside: the fill animates between values (static under reduced motion).",...(k=(P=s.parameters)==null?void 0:P.docs)==null?void 0:k.description}}};var _,C,I;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {[0, 33, 72, 100].map(v => <ProgressBar key={v} aria-label={\`\${v}%\`} value={v} />)}
      <ProgressBar aria-label="indeterminate" />
    </div>
}`,...(I=(C=m.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};export{l as Determinate,c as InContext,o as Indeterminate,s as Live,m as Matrix,n as Playground,K as __namedExportsOrder,V as default};
