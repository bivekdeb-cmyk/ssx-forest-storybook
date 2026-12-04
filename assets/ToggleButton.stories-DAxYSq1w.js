import{r as e}from"./iframe-DXbzFobU.js";import{T as r}from"./ToggleButton-CRht984f.js";import"./preload-helper-Dp1pzeXC.js";import"./index-p7OWzCq2.js";import"./index-Df4SqoBz.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./Button-lBOCrm8L.js";import"./Spinner-CMYmeqP6.js";const W=a=>e.createElement("svg",{viewBox:"0 0 256 256",fill:"currentColor","aria-hidden":"true",focusable:"false",...a},e.createElement("path",{d:"M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z"})),I=a=>e.createElement("svg",{viewBox:"0 0 256 256",fill:"currentColor","aria-hidden":"true",focusable:"false",...a},e.createElement("path",{d:"M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z"})),K={title:"Atoms/ToggleButton",component:r,tags:["autodocs"],parameters:{docs:{description:{component:["A button that stays in: a **state** (bookmarked, pinned), not an action. `aria-pressed`","is the only thing driving the pressed look.","","ON is a filled button with an inset top edge — deliberately unlike a selected Chip or a","Segmented Control item. Disabled + pressed keeps its on-ness and dims.","","`icon` / `pressedIcon` swap regular → fill with the state. Icon-only needs an",'`aria-label` naming the thing toggled. "One pressed at a time" is ToggleGroup (a molecule).'].join(`
`)}}},args:{children:"Bookmark",icon:e.createElement(W,null),pressedIcon:e.createElement(I,null)},argTypes:{icon:{control:!1},pressedIcon:{control:!1},pressed:{control:"boolean"},defaultPressed:{control:"boolean"},onPressedChange:{control:!1},size:{control:"inline-radio",options:["sm","md","lg","icon-sm","icon-md","icon-lg"]}}},s=({label:a,children:n})=>e.createElement("div",{className:"flex flex-col gap-2"},e.createElement("span",{className:"text-xs font-semibold text-content-secondary"},a),n),t={icon:e.createElement(W,null),pressedIcon:e.createElement(I,null)},l={},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(s,{label:"unpressed"},e.createElement(r,{...t},"Bookmark")),e.createElement(s,{label:"pressed"},e.createElement(r,{...t,defaultPressed:!0},"Bookmarked")),e.createElement(s,{label:"disabled · unpressed"},e.createElement(r,{...t,disabled:!0},"Bookmark")),e.createElement(s,{label:"disabled · pressed"},e.createElement(r,{...t,disabled:!0,defaultPressed:!0},"Bookmarked")))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},["sm","md","lg"].map(a=>e.createElement("div",{key:a,className:"flex flex-wrap items-center gap-4"},e.createElement(r,{...t,size:a},"Bookmark"),e.createElement(r,{...t,size:a,defaultPressed:!0},"Bookmarked"))))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap items-start gap-x-10 gap-y-6"},e.createElement(s,{label:"unpressed · aria-label"},e.createElement(r,{...t,size:"icon-md","aria-label":"Bookmark Data Structures & Algorithms — Week 6"})),e.createElement(s,{label:"pressed · aria-label"},e.createElement(r,{...t,size:"icon-md",defaultPressed:!0,"aria-label":"Bookmark Data Structures & Algorithms — Week 6"})),e.createElement(s,{label:"icon-sm / icon-md / icon-lg"},e.createElement("div",{className:"flex items-center gap-3"},e.createElement(r,{...t,size:"icon-sm","aria-label":"Bookmark Week 6 (sm)"}),e.createElement(r,{...t,size:"icon-md",defaultPressed:!0,"aria-label":"Bookmark Week 6 (md)"}),e.createElement(r,{...t,size:"icon-lg","aria-label":"Bookmark Week 6 (lg)"}))))},o={parameters:{controls:{disable:!0}},render:function(){const[n,D]=e.useState(!1);return e.createElement(r,{...t,pressed:n,onPressedChange:D},n?"Bookmarked":"Bookmark")}},m={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"grid gap-4"},[!1,!0].map(a=>e.createElement("div",{key:String(a),className:"flex flex-wrap items-center gap-4"},e.createElement(r,{...t,defaultPressed:a},a?"Bookmarked":"Bookmark"),e.createElement(r,{...t,defaultPressed:a,disabled:!0},a?"Bookmarked":"Bookmark"),e.createElement(r,{...t,defaultPressed:a,size:"icon-md","aria-label":`Bookmark (${a?"on":"off"})`}))))},Q=["Playground","States","Sizes","IconOnly","Controlled","Matrix"];var p,u,g;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(g=(u=l.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var k,B,f;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="unpressed">
        <ToggleButton {...icons}>Bookmark</ToggleButton>
      </Spec>
      <Spec label="pressed">
        <ToggleButton {...icons} defaultPressed>
          Bookmarked
        </ToggleButton>
      </Spec>
      <Spec label="disabled · unpressed">
        <ToggleButton {...icons} disabled>
          Bookmark
        </ToggleButton>
      </Spec>
      <Spec label="disabled · pressed">
        <ToggleButton {...icons} disabled defaultPressed>
          Bookmarked
        </ToggleButton>
      </Spec>
    </div>
}`,...(f=(B=c.parameters)==null?void 0:B.docs)==null?void 0:f.source}}};var b,E,x;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {(['sm', 'md', 'lg'] as const).map(size => <div key={size} className="flex flex-wrap items-center gap-4">
          <ToggleButton {...icons} size={size}>Bookmark</ToggleButton>
          <ToggleButton {...icons} size={size} defaultPressed>Bookmarked</ToggleButton>
        </div>)}
    </div>
}`,...(x=(E=d.parameters)==null?void 0:E.docs)==null?void 0:x.source}}};var S,T,v;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <Spec label="unpressed · aria-label">
        <ToggleButton {...icons} size="icon-md" aria-label="Bookmark Data Structures & Algorithms — Week 6" />
      </Spec>
      <Spec label="pressed · aria-label">
        <ToggleButton {...icons} size="icon-md" defaultPressed aria-label="Bookmark Data Structures & Algorithms — Week 6" />
      </Spec>
      <Spec label="icon-sm / icon-md / icon-lg">
        <div className="flex items-center gap-3">
          <ToggleButton {...icons} size="icon-sm" aria-label="Bookmark Week 6 (sm)" />
          <ToggleButton {...icons} size="icon-md" defaultPressed aria-label="Bookmark Week 6 (md)" />
          <ToggleButton {...icons} size="icon-lg" aria-label="Bookmark Week 6 (lg)" />
        </div>
      </Spec>
    </div>
}`,...(v=(T=i.parameters)==null?void 0:T.docs)==null?void 0:v.source}}};var h,P,y,z,N;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function ControlledStory() {
    const [pressed, setPressed] = React.useState(false);
    return <ToggleButton {...icons} pressed={pressed} onPressedChange={setPressed}>
        {pressed ? 'Bookmarked' : 'Bookmark'}
      </ToggleButton>;
  }
}`,...(y=(P=o.parameters)==null?void 0:P.docs)==null?void 0:y.source},description:{story:"Controlled: the label follows the state as well as the icon.",...(N=(z=o.parameters)==null?void 0:z.docs)==null?void 0:N.description}}};var w,A,C;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="grid gap-4">
      {[false, true].map(pressed => <div key={String(pressed)} className="flex flex-wrap items-center gap-4">
          <ToggleButton {...icons} defaultPressed={pressed}>{pressed ? 'Bookmarked' : 'Bookmark'}</ToggleButton>
          <ToggleButton {...icons} defaultPressed={pressed} disabled>{pressed ? 'Bookmarked' : 'Bookmark'}</ToggleButton>
          <ToggleButton {...icons} defaultPressed={pressed} size="icon-md" aria-label={\`Bookmark (\${pressed ? 'on' : 'off'})\`} />
        </div>)}
    </div>
}`,...(C=(A=m.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};export{o as Controlled,i as IconOnly,m as Matrix,l as Playground,d as Sizes,c as States,Q as __namedExportsOrder,K as default};
