import{r as e}from"./iframe-DXbzFobU.js";import{S as t,a}from"./SegmentedControl-CFhqpExL.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DRhsDqr5.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-hXZ0xJ5K.js";import"./index-DNOizJem.js";import"./index-CI2-t_Le.js";import"./index-Df4SqoBz.js";import"./index-BGvnaNgq.js";import"./index-M2RG5F6j.js";import"./index-qTS608xz.js";import"./index-BrxRfeP6.js";import"./index-gHuZECcj.js";import"./index-DpMICyTS.js";import"./index-p7OWzCq2.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./ButtonGroup-CLsvz7lz.js";import"./use-scroll-edges-BO6rCJXT.js";const{useArgs:P}=__STORYBOOK_MODULE_PREVIEW_API__,ae={title:"Molecules/SegmentedControl",component:a,subcomponents:{SegmentedControlItem:t},tags:["autodocs"],parameters:{docs:{description:{component:["A single-select switch on a sunken track: exactly one segment is always active. It filters the","**same** content (Tabs switch between different contents). At most four segments, two words each.","","A radio group: Tab lands on the checked segment, arrows / Home / End move **and** select, disabled","segments are skipped. Pressing the active segment again keeps it. The raised pill travels to the","chosen segment (`--motion-duration-normal`, productive easing); no travel under reduced motion.","Never disable the active segment."].join(`
`)}}},args:{"aria-label":"Filter submissions by status",value:"all",disabled:!1,loop:!0},argTypes:{value:{control:"select",options:["all","submitted","graded"]},defaultValue:{control:"select",options:["all","submitted","graded"]},disabled:{control:"boolean"},loop:{control:"boolean"},"aria-label":{control:"text"},onValueChange:{control:!1}}},m=({label:n,children:l})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},n),l),o={render:function(l){const[,c]=P();return e.createElement(a,{...l,onValueChange:_=>c({value:_})},e.createElement(t,{value:"all"},"All"),e.createElement(t,{value:"submitted"},"Submitted"),e.createElement(t,{value:"graded"},"Graded"))}},s={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(m,{label:"2-way · one active"},e.createElement(a,{"aria-label":"Roster density",defaultValue:"compact"},e.createElement(t,{value:"compact"},"Compact"),e.createElement(t,{value:"comfortable"},"Comfortable"))),e.createElement(m,{label:"3-way · one active"},e.createElement(a,{"aria-label":"Filter submissions by status",defaultValue:"all"},e.createElement(t,{value:"all"},"All"),e.createElement(t,{value:"submitted"},"Submitted"),e.createElement(t,{value:"graded"},"Graded"))))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(m,{label:"middle segment active"},e.createElement(a,{"aria-label":"Filter submissions, submitted selected",defaultValue:"submitted"},e.createElement(t,{value:"all"},"All"),e.createElement(t,{value:"submitted"},"Submitted"),e.createElement(t,{value:"graded"},"Graded"))),e.createElement(m,{label:"one segment disabled"},e.createElement(a,{"aria-label":"Filter submissions, grading not open",defaultValue:"all"},e.createElement(t,{value:"all"},"All"),e.createElement(t,{value:"submitted"},"Submitted"),e.createElement(t,{value:"graded",disabled:!0},"Graded"))),e.createElement(m,{label:"two segments disabled"},e.createElement(a,{"aria-label":"Filter submissions, grading and moderation not open",defaultValue:"all"},e.createElement(t,{value:"all"},"All"),e.createElement(t,{value:"graded",disabled:!0},"Graded"),e.createElement(t,{value:"moderated",disabled:!0},"Moderated"))))},r={parameters:{controls:{disable:!0}},render:function(){const[l,c]=e.useState("all");return e.createElement("div",{className:"flex flex-col gap-3"},e.createElement(a,{"aria-label":"Filter submissions by status",value:l,onValueChange:c},e.createElement(t,{value:"all"},"All"),e.createElement(t,{value:"submitted"},"Submitted"),e.createElement(t,{value:"graded"},"Graded")),e.createElement("span",{className:"text-sm text-content-secondary"},"Showing: ",l))}},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},["compact","comfortable","spacious"].map(n=>e.createElement(a,{key:n,"aria-label":`Density ${n}`,defaultValue:n},e.createElement(t,{value:"compact"},"Compact"),e.createElement(t,{value:"comfortable"},"Comfortable"),e.createElement(t,{value:"spacious"},"Spacious"),e.createElement(t,{value:"off",disabled:!0},"Off"))))},ne=["Playground","Sizes","States","Controlled","Matrix"];var u,g,p,S,b;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: function PlaygroundStory(args) {
    const [, updateArgs] = useArgs<SegmentedControlProps>();
    return <SegmentedControl {...args} onValueChange={value => updateArgs({
      value
    })}>
        <SegmentedControlItem value="all">All</SegmentedControlItem>
        <SegmentedControlItem value="submitted">Submitted</SegmentedControlItem>
        <SegmentedControlItem value="graded">Graded</SegmentedControlItem>
      </SegmentedControl>;
  }
}`,...(p=(g=o.parameters)==null?void 0:g.docs)==null?void 0:p.source},description:{story:"Two-way: choosing a segment updates the `value` control, and the control moves the pill.",...(b=(S=o.parameters)==null?void 0:S.docs)==null?void 0:b.description}}};var v,C,f;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="2-way · one active">
        <SegmentedControl aria-label="Roster density" defaultValue="compact">
          <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
          <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
        </SegmentedControl>
      </Spec>
      <Spec label="3-way · one active">
        <SegmentedControl aria-label="Filter submissions by status" defaultValue="all">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="submitted">Submitted</SegmentedControlItem>
          <SegmentedControlItem value="graded">Graded</SegmentedControlItem>
        </SegmentedControl>
      </Spec>
    </div>
}`,...(f=(C=s.parameters)==null?void 0:C.docs)==null?void 0:f.source}}};var I,E,y;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="middle segment active">
        <SegmentedControl aria-label="Filter submissions, submitted selected" defaultValue="submitted">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="submitted">Submitted</SegmentedControlItem>
          <SegmentedControlItem value="graded">Graded</SegmentedControlItem>
        </SegmentedControl>
      </Spec>
      <Spec label="one segment disabled">
        <SegmentedControl aria-label="Filter submissions, grading not open" defaultValue="all">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="submitted">Submitted</SegmentedControlItem>
          <SegmentedControlItem value="graded" disabled>
            Graded
          </SegmentedControlItem>
        </SegmentedControl>
      </Spec>
      <Spec label="two segments disabled">
        <SegmentedControl aria-label="Filter submissions, grading and moderation not open" defaultValue="all">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="graded" disabled>
            Graded
          </SegmentedControlItem>
          <SegmentedControlItem value="moderated" disabled>
            Moderated
          </SegmentedControlItem>
        </SegmentedControl>
      </Spec>
    </div>
}`,...(y=(E=d.parameters)==null?void 0:E.docs)==null?void 0:y.source}}};var x,w,h,V,A;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function ControlledStory() {
    const [view, setView] = React.useState('all');
    return <div className="flex flex-col gap-3">
        <SegmentedControl aria-label="Filter submissions by status" value={view} onValueChange={setView}>
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="submitted">Submitted</SegmentedControlItem>
          <SegmentedControlItem value="graded">Graded</SegmentedControlItem>
        </SegmentedControl>
        <span className="text-sm text-content-secondary">Showing: {view}</span>
      </div>;
  }
}`,...(h=(w=r.parameters)==null?void 0:w.docs)==null?void 0:h.source},description:{story:"Controlled from outside: the pill travels when the value changes, whoever changed it.",...(A=(V=r.parameters)==null?void 0:V.docs)==null?void 0:A.description}}};var N,G,F;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {(['compact', 'comfortable', 'spacious'] as const).map(v => <SegmentedControl key={v} aria-label={\`Density \${v}\`} defaultValue={v}>
          <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
          <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
          <SegmentedControlItem value="spacious">Spacious</SegmentedControlItem>
          <SegmentedControlItem value="off" disabled>
            Off
          </SegmentedControlItem>
        </SegmentedControl>)}
    </div>
}`,...(F=(G=i.parameters)==null?void 0:G.docs)==null?void 0:F.source}}};export{r as Controlled,i as Matrix,o as Playground,s as Sizes,d as States,ne as __namedExportsOrder,ae as default};
