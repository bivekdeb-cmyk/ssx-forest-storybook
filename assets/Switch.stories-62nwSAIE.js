import{r as e}from"./iframe-DXbzFobU.js";import{S as D,a}from"./Switch-B_msw13Y.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-DBs_2VGA.js";import"./index-hXZ0xJ5K.js";import"./cn-HysEarNk.js";import"./Spinner-CMYmeqP6.js";const V={title:"Atoms/Switch",component:a,subcomponents:{SwitchStatus:D},tags:["autodocs"],parameters:{docs:{description:{component:["An immediate on/off setting: it applies the moment it is flipped. A value committed on",'submit is a **Checkbox**. Radix renders `<button role="switch">`, so it announces on/off.',"","`pending` is an optimistic write in flight: `aria-busy`, the disabled dimming, no pointer","response and no toggling — but still focusable. Put a `<SwitchStatus pending>` at the","end of the row; it reserves its box when idle, so the row never jumps."].join(`
`)}}},args:{"aria-label":"Email notifications"}},t=({label:r,children:i})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},r),i);function n({id:r,children:i,pending:s,disabled:l,strong:c,...b}){return e.createElement("span",{className:"inline-flex items-center gap-2 text-base text-content"},e.createElement(a,{id:r,pending:s,disabled:l,...b}),e.createElement("label",{htmlFor:r,className:l?"cursor-not-allowed text-content-disabled":s?"cursor-progress text-content-secondary":c?"cursor-pointer text-sm font-semibold":"cursor-pointer"},i),e.createElement(D,{pending:s,label:`Saving ${String(i).toLowerCase()}`}))}const d={argTypes:{name:{control:!1,description:"Only rendered (as a hidden native input) inside a <form> — invisible in this Playground."}},render:r=>e.createElement(a,{key:String(r.defaultChecked),...r})},p={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(t,{label:"off"},e.createElement(n,{id:"sw-1"},"Email notifications")),e.createElement(t,{label:"on"},e.createElement(n,{id:"sw-2",defaultChecked:!0},"Show my profile to recruiters")),e.createElement(t,{label:"disabled · off"},e.createElement(n,{id:"sw-3",disabled:!0},"Weekend mentor office hours")),e.createElement(t,{label:"disabled · on"},e.createElement(n,{id:"sw-4",disabled:!0,defaultChecked:!0},"Two-factor authentication (enforced)")))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid max-w-2xl gap-6"},e.createElement("div",{className:"grid gap-2"},e.createElement(n,{id:"sw-h1",defaultChecked:!0,strong:!0,"aria-describedby":"sw-h1-help"},"Show my profile to recruiters"),e.createElement("p",{id:"sw-h1-help",className:"m-0 text-sm text-content-secondary"},"Your name, cohort, capstone project and DSA contest rating become visible to the 340 companies registered for the Batch of 2029 placement drive. Off by default until you complete Module 8.")),e.createElement("div",{className:"grid gap-2"},e.createElement(n,{id:"sw-h2",strong:!0,"aria-describedby":"sw-h2-help"},"Email notifications"),e.createElement("p",{id:"sw-h2-help",className:"m-0 text-sm text-content-secondary"},"A single digest at 7:00 AM IST covering assignment deadlines and mentor replies.")))},u={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(t,{label:"rest"},e.createElement(n,{id:"sw-p1",defaultChecked:!0},"Recruiter visibility")),e.createElement(t,{label:"pending · awaiting the server"},e.createElement(n,{id:"sw-p2",defaultChecked:!0,pending:!0},"Recruiter visibility")),e.createElement(t,{label:"pending · longer label"},e.createElement(n,{id:"sw-p3",pending:!0},"Share my capstone repository with the Batch of 2029 placement committee")))},o={parameters:{controls:{disable:!0}},render:function(){const[i,s]=e.useState(!1),[l,c]=e.useState(!1);return e.createElement(n,{id:"sw-opt",checked:i,pending:l,onCheckedChange:b=>{s(b),c(!0),window.setTimeout(()=>c(!1),1500)}},"Recruiter visibility")}},f={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(t,{label:"off"},e.createElement(a,{"aria-label":"off"})),e.createElement(t,{label:"on"},e.createElement(a,{"aria-label":"on",defaultChecked:!0})),e.createElement(t,{label:"disabled · off"},e.createElement(a,{"aria-label":"disabled off",disabled:!0})),e.createElement(t,{label:"disabled · on"},e.createElement(a,{"aria-label":"disabled on",disabled:!0,defaultChecked:!0})),e.createElement(t,{label:"pending · off"},e.createElement(a,{"aria-label":"pending off",pending:!0})),e.createElement(t,{label:"pending · on"},e.createElement(a,{"aria-label":"pending on",pending:!0,defaultChecked:!0})))},X=["Playground","States","WithHelperText","Pending","Optimistic","Matrix"];var g,h,w;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  argTypes: {
    // Radix only renders the hidden "bubble" input that carries \`name\` when
    // the control sits inside a <form> (@radix-ui/react-switch bubbles a
    // native input for form posts, gated on \`!!control.closest('form')\`).
    // This Playground has no surrounding <form>, so changing \`name\` has
    // nothing to attach to — it is correct, not broken.
    name: {
      control: false,
      description: 'Only rendered (as a hidden native input) inside a <form> — invisible in this Playground.'
    }
  },
  // \`defaultChecked\` seeds Radix's uncontrolled state only at mount, so
  // Controls changing it after the fact does nothing without a remount.
  render: args => <Switch key={String(args.defaultChecked)} {...args} />
}`,...(w=(h=d.parameters)==null?void 0:h.docs)==null?void 0:w.source}}};var S,x,y;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="off">
        <Row id="sw-1">Email notifications</Row>
      </Spec>
      <Spec label="on">
        <Row id="sw-2" defaultChecked>Show my profile to recruiters</Row>
      </Spec>
      <Spec label="disabled · off">
        <Row id="sw-3" disabled>Weekend mentor office hours</Row>
      </Spec>
      <Spec label="disabled · on">
        <Row id="sw-4" disabled defaultChecked>Two-factor authentication (enforced)</Row>
      </Spec>
    </div>
}`,...(y=(x=p.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var E,v,R;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid max-w-2xl gap-6">
      <div className="grid gap-2">
        <Row id="sw-h1" defaultChecked strong aria-describedby="sw-h1-help">
          Show my profile to recruiters
        </Row>
        <p id="sw-h1-help" className="m-0 text-sm text-content-secondary">
          Your name, cohort, capstone project and DSA contest rating become visible to the 340
          companies registered for the Batch of 2029 placement drive. Off by default until you
          complete Module 8.
        </p>
      </div>
      <div className="grid gap-2">
        <Row id="sw-h2" strong aria-describedby="sw-h2-help">
          Email notifications
        </Row>
        <p id="sw-h2-help" className="m-0 text-sm text-content-secondary">
          A single digest at 7:00 AM IST covering assignment deadlines and mentor replies.
        </p>
      </div>
    </div>
}`,...(R=(v=m.parameters)==null?void 0:v.docs)==null?void 0:R.source}}};var k,C,N;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="rest">
        <Row id="sw-p1" defaultChecked>Recruiter visibility</Row>
      </Spec>
      <Spec label="pending · awaiting the server">
        <Row id="sw-p2" defaultChecked pending>Recruiter visibility</Row>
      </Spec>
      <Spec label="pending · longer label">
        <Row id="sw-p3" pending>
          Share my capstone repository with the Batch of 2029 placement committee
        </Row>
      </Spec>
    </div>
}`,...(N=(C=u.parameters)==null?void 0:C.docs)==null?void 0:N.source}}};var B,O,P,T,A;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function OptimisticStory() {
    const [on, setOn] = React.useState(false);
    const [pending, setPending] = React.useState(false);
    return <Row id="sw-opt" checked={on} pending={pending} onCheckedChange={v => {
      setOn(v);
      setPending(true);
      window.setTimeout(() => setPending(false), 1500);
    }}>
        Recruiter visibility
      </Row>;
  }
}`,...(P=(O=o.parameters)==null?void 0:O.docs)==null?void 0:P.source},description:{story:"Controlled, optimistic: flips at once, writes for 1.5s, then settles.",...(A=(T=o.parameters)==null?void 0:T.docs)==null?void 0:A.description}}};var M,j,W;f.parameters={...f.parameters,docs:{...(M=f.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="off"><Switch aria-label="off" /></Spec>
      <Spec label="on"><Switch aria-label="on" defaultChecked /></Spec>
      <Spec label="disabled · off"><Switch aria-label="disabled off" disabled /></Spec>
      <Spec label="disabled · on"><Switch aria-label="disabled on" disabled defaultChecked /></Spec>
      <Spec label="pending · off"><Switch aria-label="pending off" pending /></Spec>
      <Spec label="pending · on"><Switch aria-label="pending on" pending defaultChecked /></Spec>
    </div>
}`,...(W=(j=f.parameters)==null?void 0:j.docs)==null?void 0:W.source}}};export{f as Matrix,o as Optimistic,u as Pending,d as Playground,p as States,m as WithHelperText,X as __namedExportsOrder,V as default};
