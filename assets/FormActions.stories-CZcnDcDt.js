import{r as e}from"./iframe-DXbzFobU.js";import{F as n}from"./FormActions-RXb42AeK.js";import{B as s}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const j={title:"Molecules/FormActions",component:n,tags:["autodocs"],parameters:{docs:{description:{component:["The submit / cancel row. The safe answer first, the committing action last, in the markup and on","screen (the DialogFooter rule). Right-aligned from `sm`; on a phone stacked full width with the primary","at the bottom, so the visual order is the tab order. `sticky` pins it to the bottom of the viewport or","scroll container, with a top hairline and the safe-area inset, side by side on phones."].join(`
`)}}},argTypes:{sticky:{control:"boolean",table:{defaultValue:{summary:"false"}}}}},E=()=>e.createElement(e.Fragment,null,e.createElement(s,{variant:"secondary"},"Save draft"),e.createElement(s,{type:"submit"},"Submit application")),t={args:{sticky:!1},render:a=>e.createElement("div",{style:{maxWidth:720}},e.createElement(n,{...a},e.createElement(E,null)))},r={parameters:{controls:{disable:!0}},render:()=>e.createElement(n,null,e.createElement(s,{type:"submit"},"Pay ₹1,500"))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{height:320,overflow:"auto",border:"1px solid var(--border-decorative)",padding:20,"--scroll-pad-x":"20px","--scroll-pad-bottom":"20px"}},Array.from({length:12},(a,i)=>e.createElement("p",{key:i,className:"type-body text-content"},"Section ",i+1,". Tell us about a project you shipped and what you would do differently.")),e.createElement(n,{sticky:!0},e.createElement(E,null)))},P=["Default","SingleAction","Sticky"];var c,l,d,m,p;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    sticky: false
  },
  render: args => <div style={{
    maxWidth: 720
  }}>
      <FormActions {...args}>
        <Buttons />
      </FormActions>
    </div>
}`,...(d=(l=t.parameters)==null?void 0:l.docs)==null?void 0:d.source},description:{story:"Resize to under 672px to see the stack.",...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.description}}};var u,y,h,b,f;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FormActions>
      <Button type="submit">Pay ₹1,500</Button>
    </FormActions>
}`,...(h=(y=r.parameters)==null?void 0:y.docs)==null?void 0:h.source},description:{story:"One action.",...(f=(b=r.parameters)==null?void 0:b.docs)==null?void 0:f.description}}};var g,v,x,k,w;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () =>
  // A padded scroll container, like a SideDrawer body: it declares its
  // padding (the scroll-pad contract) so the bar sticks flush to its
  // visible bottom and sides.
  <div style={{
    height: 320,
    overflow: 'auto',
    border: '1px solid var(--border-decorative)',
    padding: 20,
    ['--scroll-pad-x' as string]: '20px',
    ['--scroll-pad-bottom' as string]: '20px'
  }}>
      {Array.from({
      length: 12
    }, (_, i) => <p key={i} className="type-body text-content">
          Section {i + 1}. Tell us about a project you shipped and what you would do differently.
        </p>)}
      <FormActions sticky>
        <Buttons />
      </FormActions>
    </div>
}`,...(x=(v=o.parameters)==null?void 0:v.docs)==null?void 0:x.source},description:{story:"Pinned inside a scroll container while its content scrolls under it.",...(w=(k=o.parameters)==null?void 0:k.docs)==null?void 0:w.description}}};export{t as Default,r as SingleAction,o as Sticky,P as __namedExportsOrder,j as default};
