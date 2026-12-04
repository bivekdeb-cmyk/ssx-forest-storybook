import{r as e}from"./iframe-DXbzFobU.js";import{V as o}from"./VisuallyHidden-M32kB7yr.js";import{T as k}from"./Text-BF6xVqE8.js";import{B as x}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";import"./Spinner-CMYmeqP6.js";const B={title:"Atoms/VisuallyHidden",component:o,tags:["autodocs"],parameters:{docs:{description:{component:["Content for assistive technology only (`sr-only`): read by a screen reader, drawn nowhere.","For the words a sighted reader gets from the layout. An icon-only control is named with","`aria-label` instead; hiding from everyone is `hidden`; hiding decoration is `aria-hidden`.","`asChild` keeps your element (a heading, a label); `focusable` is the skip-link pattern."].join(" ")}}},args:{children:"Stop generating"}},r={render:w=>e.createElement(k,null,"Your tutor replied.",e.createElement(o,{...w}," The reply covers binary search on a rotated array."))},t={render:()=>e.createElement("section",{"aria-labelledby":"chat-heading"},e.createElement(o,{asChild:!0},e.createElement("h2",{id:"chat-heading"},"Conversation with the DSA tutor")),e.createElement(k,null,"How do I find the pivot in a rotated sorted array?"))},a={render:()=>e.createElement("div",null,e.createElement(o,{focusable:!0},e.createElement("a",{href:"#composer",className:"type-body-sm text-content-link"},"Skip to the message box")),e.createElement(x,{variant:"secondary"},"New chat"))},D=["Default","AsHeading","SkipLink"];var n,s,i,d,c;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: args => <Text>
      Your tutor replied.
      <VisuallyHidden {...args}> The reply covers binary search on a rotated array.</VisuallyHidden>
    </Text>
}`,...(i=(s=r.parameters)==null?void 0:s.docs)==null?void 0:i.source},description:{story:"Nothing is drawn; inspect the tree or use a screen reader. The text sits inside the paragraph.",...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.description}}};var l,p,m,h,u;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <section aria-labelledby="chat-heading">
      <VisuallyHidden asChild>
        <h2 id="chat-heading">Conversation with the DSA tutor</h2>
      </VisuallyHidden>
      <Text>How do I find the pivot in a rotated sorted array?</Text>
    </section>
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source},description:{story:"A heading for a region whose purpose is obvious on screen, so screen-reader users can jump to it.",...(u=(h=t.parameters)==null?void 0:h.docs)==null?void 0:u.description}}};var y,g,f,b,v;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div>
      <VisuallyHidden focusable>
        <a href="#composer" className="type-body-sm text-content-link">
          Skip to the message box
        </a>
      </VisuallyHidden>
      <Button variant="secondary">New chat</Button>
    </div>
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source},description:{story:"Tab into the frame: the skip link appears while it has focus.",...(v=(b=a.parameters)==null?void 0:b.docs)==null?void 0:v.description}}};export{t as AsHeading,r as Default,a as SkipLink,D as __namedExportsOrder,B as default};
