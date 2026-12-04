import{r as e}from"./iframe-DXbzFobU.js";import{c as p}from"./BookOpen.es-CFsE6UBn.js";import{s as o}from"./FileText.es-CYBtgJ3q.js";import{T as t,a as u,n as g}from"./TreeList-BJkASw2C.js";import{p as I}from"./GraduationCap.es-BqTVPNPY.js";import{B as i}from"./Badge-P2GY3A_H.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";const{useArgs:P}=__STORYBOOK_MODULE_PREVIEW_API__,Y={title:"Organisms/TreeList",component:u,subcomponents:{TreeListItem:t},tags:["autodocs"],parameters:{docs:{description:{component:['A collapsible hierarchy (the curriculum, a file store). The APG tree: `role="tree"`, every node a real','`<button role="treeitem">` with `aria-level`, `aria-expanded` on parents and `aria-selected` on the',"selected leaf; one tab stop, then ↑ ↓ → ← Home End and type-ahead. Parents expand, leaves select.","Not for a flat set of filters."].join(" ")}}},args:{"aria-label":"SST curriculum",expanded:["y2","s3","dsa"],selected:"w6"},argTypes:{"aria-label":{control:"text"},expanded:{control:"object",description:"Expanded parents (two-way bound in this story)."},defaultExpanded:{control:"object"},selected:{control:"text",description:"Selected leaf (two-way bound in this story)."},defaultSelected:{control:"text"},onExpandedChange:{action:"expandedChange",table:{category:"Events"}},onSelectedChange:{action:"selectedChange",table:{category:"Events"}},className:{control:"text"}}};function _({selected:r}){return e.createElement(t,{value:"y2",label:"Year 2 — Batch of 2029",icon:e.createElement(I,null),trailing:e.createElement(i,null,"2 semesters")},e.createElement(t,{value:"s3",label:"Semester 3",icon:e.createElement(g,null)},e.createElement(t,{value:"dsa",label:"Data Structures & Algorithms",icon:e.createElement(p,null),trailing:e.createElement(i,{tone:"brand"},"14 weeks")},e.createElement(t,{value:"w5",label:"Week 5 — Heaps & priority queues",icon:e.createElement(o,{weight:r==="w5"?"fill":"regular"}),trailing:e.createElement(i,{tone:"success"},"Graded")}),e.createElement(t,{value:"w6",label:"Week 6 — Balanced binary search trees, AVL rotations and augmented order-statistic trees",icon:e.createElement(o,{weight:r==="w6"?"fill":"regular"}),trailing:e.createElement(i,{tone:"warning"},"In review")}),e.createElement(t,{value:"w7",disabled:!0,icon:e.createElement(o,null),label:e.createElement(e.Fragment,null,"Week 7 — Graphs I ",e.createElement("span",{className:"text-sm"},"· unlocks 16 Mar 2026"))})),e.createElement(t,{value:"os",label:"Operating Systems",icon:e.createElement(p,null)},e.createElement(t,{value:"os1",label:"Week 1 — Processes & scheduling",icon:e.createElement(o,{weight:r==="os1"?"fill":"regular"})}),e.createElement(t,{value:"os2",label:"Week 2 — Threads & synchronisation",icon:e.createElement(o,{weight:r==="os2"?"fill":"regular"})}))),e.createElement(t,{value:"s4",label:"Semester 4",icon:e.createElement(g,null),trailing:e.createElement(i,null,"Locked")},e.createElement(t,{value:"sd",label:"System Design I",icon:e.createElement(p,null)})))}const c={render:function(n){const[,l]=P();return e.createElement("div",{style:{maxWidth:720}},e.createElement(u,{...n,onExpandedChange:a=>{var s;l({expanded:a}),(s=n.onExpandedChange)==null||s.call(n,a)},onSelectedChange:a=>{var s;l({selected:a}),(s=n.onSelectedChange)==null||s.call(n,a)}},e.createElement(_,{selected:n.selected})))}},d={parameters:{controls:{disable:!0}},render:function(){const[n,l]=e.useState(null);return e.createElement("div",{style:{maxWidth:720}},e.createElement(u,{"aria-label":"SST curriculum, collapsed",defaultExpanded:["y2"],onSelectedChange:l},e.createElement(_,{selected:n})))}},m={parameters:{controls:{disable:!0}},render:()=>{const r=["Capstone","Team 7","Milestone 3","Backend","services","payments","webhooks"],n=r.map((a,s)=>`d${s+1}`);let l=e.createElement(t,{value:"d8",label:"razorpay-webhook-signature-verification.test.ts",icon:e.createElement(o,{weight:"fill"}),trailing:e.createElement(i,{tone:"success"},"Passing")});for(let a=r.length-1;a>=0;a-=1)l=e.createElement(t,{value:n[a],label:r[a],icon:e.createElement(g,null)},l);return e.createElement("div",{style:{maxWidth:720}},e.createElement(u,{"aria-label":"Capstone repository",defaultExpanded:n,defaultSelected:"d8"},l))}},$=["Playground","Uncontrolled","DeepNesting"];var h,E,b,f,v;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: function Render(args) {
    const [, updateArgs] = useArgs<TreeListProps>();
    return <div style={{
      maxWidth: 720
    }}>
        <TreeList {...args} onExpandedChange={expanded => {
        updateArgs({
          expanded
        });
        args.onExpandedChange?.(expanded);
      }} onSelectedChange={selected => {
        updateArgs({
          selected
        });
        args.onSelectedChange?.(selected);
      }}>
          <Curriculum selected={args.selected} />
        </TreeList>
      </div>;
  }
}`,...(b=(E=c.parameters)==null?void 0:E.docs)==null?void 0:b.source},description:{story:"The HTML's four-level curriculum: expanded, collapsed, leaf, selected, disabled and a wrapping label.\n`expanded` and `selected` are bound both ways. Click in, then use the arrow keys.",...(v=(f=c.parameters)==null?void 0:f.docs)==null?void 0:v.description}}};var y,x,w,S,T;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [selected, setSelected] = React.useState<string | null>(null);
    return <div style={{
      maxWidth: 720
    }}>
        <TreeList aria-label="SST curriculum, collapsed" defaultExpanded={['y2']} onSelectedChange={setSelected}>
          <Curriculum selected={selected} />
        </TreeList>
      </div>;
  }
}`,...(w=(x=d.parameters)==null?void 0:x.docs)==null?void 0:w.source},description:{story:"Uncontrolled, collapsed at first, nothing selected: the first node is the tab stop.",...(T=(S=d.parameters)==null?void 0:S.docs)==null?void 0:T.description}}};var C,L,k,W,A;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const levels = ['Capstone', 'Team 7', 'Milestone 3', 'Backend', 'services', 'payments', 'webhooks'];
    const ids = levels.map((_, i) => \`d\${i + 1}\`);
    let node: React.ReactNode = <TreeListItem value="d8" label="razorpay-webhook-signature-verification.test.ts" icon={<FileText weight="fill" />} trailing={<Badge tone="success">Passing</Badge>} />;
    for (let i = levels.length - 1; i >= 0; i -= 1) {
      node = <TreeListItem value={ids[i] as string} label={levels[i]} icon={<Folder />}>
          {node}
        </TreeListItem>;
    }
    return <div style={{
      maxWidth: 720
    }}>
        <TreeList aria-label="Capstone repository" defaultExpanded={ids} defaultSelected="d8">
          {node}
        </TreeList>
      </div>;
  }
}`,...(k=(L=m.parameters)==null?void 0:L.docs)==null?void 0:k.source},description:{story:`Eight levels deep (a file store). In a tree narrower than 480px (a phone, a sidebar) each level
indents 12px, the indent stops after level 4 and deeper nodes show their level number; labels
wrap and the badge wraps under a long label instead of overlapping it.`,...(A=(W=m.parameters)==null?void 0:W.docs)==null?void 0:A.description}}};export{m as DeepNesting,c as Playground,d as Uncontrolled,$ as __namedExportsOrder,Y as default};
