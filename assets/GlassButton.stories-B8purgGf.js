import{r as e}from"./iframe-DXbzFobU.js";import{S as u,P as Q}from"./icons-DrUIFd75.js";import{G as t}from"./GlassButton-7XdUK8lS.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-id-BpLVeQzg.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const V={sst:new URL("data:image/svg+xml,%3c!--%20STORY%20FIXTURE:%20the%20preview's%20generated%20stand-in%20photograph%20(scripts/build_preview.py%20card_image_vars),%20deep%20tone%20to%20a%20near-white%20corner%20so%20the%20scrim%20is%20exercised.%20Not%20shipped.%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20500'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='1'%20x2='1'%20y2='0'%3e%3cstop%20offset='0'%20stop-color='%230B1220'/%3e%3cstop%20offset='0.45'%20stop-color='%230245B9'/%3e%3cstop%20offset='1'%20stop-color='%23F2F5F8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='0.78'%20cy='0.18'%20r='0.5'%3e%3cstop%20offset='0'%20stop-color='%23FFFFFF'%20stop-opacity='0.85'/%3e%3cstop%20offset='1'%20stop-color='%23FFFFFF'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='500'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='500'%20fill='url(%23h)'/%3e%3cpath%20d='M0%20380%20L240%20250%20L430%20330%20L640%20190%20L800%20250%20L800%20500%20L0%20500%20Z'%20fill='%230B1220'%20fill-opacity='0.32'/%3e%3cpath%20d='M0%20440%20L300%20330%20L520%20400%20L800%20300%20L800%20500%20L0%20500%20Z'%20fill='%230B1220'%20fill-opacity='0.28'/%3e%3c/svg%3e",import.meta.url).href,ssb:new URL("data:image/svg+xml,%3c!--%20STORY%20FIXTURE:%20the%20preview's%20generated%20stand-in%20photograph%20(scripts/build_preview.py%20card_image_vars),%20deep%20tone%20to%20a%20near-white%20corner%20so%20the%20scrim%20is%20exercised.%20Not%20shipped.%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20500'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='1'%20x2='1'%20y2='0'%3e%3cstop%20offset='0'%20stop-color='%230B1220'/%3e%3cstop%20offset='0.45'%20stop-color='%23068852'/%3e%3cstop%20offset='1'%20stop-color='%23F2F5F8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='0.78'%20cy='0.18'%20r='0.5'%3e%3cstop%20offset='0'%20stop-color='%23FFFFFF'%20stop-opacity='0.85'/%3e%3cstop%20offset='1'%20stop-color='%23FFFFFF'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='500'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='500'%20fill='url(%23h)'/%3e%3cpath%20d='M0%20380%20L240%20250%20L430%20330%20L640%20190%20L800%20250%20L800%20500%20L0%20500%20Z'%20fill='%230B1220'%20fill-opacity='0.32'/%3e%3cpath%20d='M0%20440%20L300%20330%20L520%20400%20L800%20300%20L800%20500%20L0%20500%20Z'%20fill='%230B1220'%20fill-opacity='0.28'/%3e%3c/svg%3e",import.meta.url).href},me={title:"Atoms/GlassButton",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["**Liquid glass**, after Apple's material: the rim is a lens that bends what is behind","it (Snell's law through a squircle bezel), with a faint colour fringe; a specular rim","light follows the pointer; under a press the glass swells, stretches toward the finger,","glows from the touch point and springs back. `Button` underneath (no variant), so focus,",'loading, `asChild` and sizes behave the same. Capsule by default (`shape="rounded"`',"for the system radius).","","Use it over **something**: a photograph, video, gradient or scrolling content. On a","plain page it is a slightly grey button that costs a compositing layer.","","Over a photograph, mark the region",'`data-surface-ink="on-image"` (a media Card does it for you) and the glass turns to',"white frost with white ink.","","The lens (`refraction`, on by default) is **Chromium only**, progressive: Safari and","Firefox get the same glass, light and liquid response without the bending. Move the","pointer over it and press it: the light and the glass respond.","","Opaque fallbacks: no backdrop-filter support, reduced transparency, more contrast,","forced colours. Check both brands and both themes."].join(`
`)}}},args:{children:"Watch the trailer",size:"md",shape:"capsule",refraction:!0,liquid:!0},argTypes:{size:{control:"inline-radio",options:["sm","md","lg","icon-sm","icon-md","icon-lg"]},shape:{control:"inline-radio",options:["capsule","rounded"]},refraction:{control:"boolean"},liquid:{control:"boolean"},loading:{control:"boolean"},shine:{control:"boolean"},disabled:{control:"boolean"},asChild:{control:!1},children:{control:"text"}}};function m({children:a,brand:r}){return e.createElement("div",{className:"relative isolate overflow-hidden rounded-lg",style:{backgroundImage:`url("${V[r]}")`,backgroundSize:"cover",backgroundPosition:"center"}},e.createElement("div",{className:"absolute inset-0 -z-10 bg-surface-image-scrim"}),e.createElement("div",{"data-surface-ink":"on-image",className:"flex flex-wrap items-center gap-4 p-8"},a))}function J({children:a}){return e.createElement("div",{className:"relative overflow-hidden rounded-lg border border-border-decorative bg-page"},e.createElement("div",{"aria-hidden":"true",className:"grid grid-cols-6 gap-2 p-4 opacity-100"},Array.from({length:18},(r,n)=>e.createElement("div",{key:n,className:n%3===0?"h-10 rounded-md bg-action-primary":n%3===1?"h-10 rounded-md bg-surface-brand-subtle":"h-10 rounded-md bg-surface-inverse"})),e.createElement("p",{className:"col-span-6 m-0 type-body text-content"},"Scaler School of Technology. Four-year undergraduate programme in computer science and AI. Applications for the 2029 intake are open.")),e.createElement("div",{className:"absolute inset-0 flex flex-wrap items-center justify-center gap-4 p-4"},a))}const K=({children:a})=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:24}},a),ee=({children:a})=>e.createElement("p",{className:"m-0 font-sans type-eyebrow text-content-secondary"},a),g=a=>a.brand??"sst",s={render:(a,{globals:r})=>e.createElement(m,{brand:g(r)},e.createElement(t,{...a}))},o={name:"On a photograph",parameters:{controls:{disable:!0}},render:(a,{globals:r})=>e.createElement(K,null,e.createElement(m,{brand:g(r)},e.createElement(t,null,"Watch the trailer"),e.createElement(t,null,"Start learning"),e.createElement(t,{size:"icon-md","aria-label":"Search programmes"},e.createElement(u,null))))},l={name:"Over page content",parameters:{controls:{disable:!0}},render:()=>e.createElement(J,null,e.createElement(t,null,"Save draft"),e.createElement(t,null,"Apply now"),e.createElement(t,{size:"icon-md","aria-label":"Add programme"},e.createElement(Q,null)))},i={parameters:{controls:{disable:!0}},render:(a,{globals:r})=>e.createElement(m,{brand:g(r)},["sm","md","lg"].map(n=>e.createElement(t,{key:n,size:n},"Learn more")),["icon-sm","icon-md","icon-lg"].map(n=>e.createElement(t,{key:n,size:n,"aria-label":"Search programmes"},e.createElement(u,null))))},c={parameters:{controls:{disable:!0}},render:(a,{globals:r})=>e.createElement(K,null,e.createElement(ee,null,"refraction off · on"),e.createElement(m,{brand:g(r)},e.createElement(t,{size:"lg",refraction:!1},"Watch the trailer"),e.createElement(t,{size:"lg"},"Watch the trailer")),e.createElement(J,null,e.createElement(t,{size:"lg",refraction:!1},"Save draft"),e.createElement(t,{size:"lg"},"Save draft")))},d={name:"Liquid glass",parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"relative isolate flex flex-wrap items-center justify-center gap-6 overflow-hidden rounded-lg p-10",style:{minHeight:"var(--size-panel-sm)",background:"repeating-linear-gradient(115deg, var(--action-primary-bg) 0 14px, var(--surface-page) 14px 28px, var(--accent1-solid) 28px 42px, var(--surface-inverse) 42px 56px)"}},e.createElement(t,{size:"lg"},"Watch the trailer"),e.createElement(t,{size:"lg",shape:"rounded"},"Save draft"),e.createElement(t,{size:"icon-lg","aria-label":"Search"},e.createElement(u,null)))},p={parameters:{controls:{disable:!0}},render:(a,{globals:r})=>e.createElement(m,{brand:g(r)},e.createElement(t,{loading:!0,loadingText:"Submitting…"},"Apply now"),e.createElement(t,{loading:!0},"Watch the trailer"),e.createElement(t,{disabled:!0},"Watch the trailer"),e.createElement(t,{shine:!0},"Start learning"))},ge=["Playground","OnAPhotograph","OverPageContent","Sizes","Refraction","LiquidGlass","States"];var h,f,b,v,y;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args, {
    globals
  }) => <OnImage brand={brandOf(globals)}>
      <GlassButton {...args} />
    </OnImage>
}`,...(b=(f=s.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"Every prop, live, over a photograph.",...(y=(v=s.parameters)==null?void 0:v.docs)==null?void 0:y.description}}};var w,B,G,S,x;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'On a photograph',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: (_args, {
    globals
  }) => <Stack>
      <OnImage brand={brandOf(globals)}>
        <GlassButton>Watch the trailer</GlassButton>
        <GlassButton>
          Start learning
        </GlassButton>
        <GlassButton size="icon-md" aria-label="Search programmes">
          <SearchIcon />
        </GlassButton>
      </OnImage>
    </Stack>
}`,...(G=(B=o.parameters)==null?void 0:B.docs)==null?void 0:G.source},description:{story:"The material where it belongs: over a photograph under its scrim.",...(x=(S=o.parameters)==null?void 0:S.docs)==null?void 0:x.description}}};var E,z,O,L,F;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Over page content',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <OverContent>
      <GlassButton>Save draft</GlassButton>
      <GlassButton>
        Apply now
      </GlassButton>
      <GlassButton size="icon-md" aria-label="Add programme">
        <PlusIcon />
      </GlassButton>
    </OverContent>
}`,...(O=(z=l.parameters)==null?void 0:z.docs)==null?void 0:O.source},description:{story:"On the page, over content: mode-aware glass. Switch the theme.",...(F=(L=l.parameters)==null?void 0:L.docs)==null?void 0:F.description}}};var k,I,_,N,A;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: (_args, {
    globals
  }) => <OnImage brand={brandOf(globals)}>
      {(['sm', 'md', 'lg'] as const).map(size => <GlassButton key={size} size={size}>
          Learn more
        </GlassButton>)}
      {(['icon-sm', 'icon-md', 'icon-lg'] as const).map(size => <GlassButton key={size} size={size} aria-label="Search programmes">
          <SearchIcon />
        </GlassButton>)}
    </OnImage>
}`,...(_=(I=i.parameters)==null?void 0:I.docs)==null?void 0:_.source},description:{story:"The three text sizes and the three square sizes.",...(A=(N=i.parameters)==null?void 0:N.docs)==null?void 0:A.description}}};var C,T,W,q,P;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: (_args, {
    globals
  }) => <Stack>
      <Label>refraction off · on</Label>
      <OnImage brand={brandOf(globals)}>
        <GlassButton size="lg" refraction={false}>
          Watch the trailer
        </GlassButton>
        <GlassButton size="lg">
          Watch the trailer
        </GlassButton>
      </OnImage>
      <OverContent>
        <GlassButton size="lg" refraction={false}>
          Save draft
        </GlassButton>
        <GlassButton size="lg">
          Save draft
        </GlassButton>
      </OverContent>
    </Stack>
}`,...(W=(T=c.parameters)==null?void 0:T.docs)==null?void 0:W.source},description:{story:"`refraction`: the rim bends the backdrop like the edge of a lens. Look at\nthe button edges over the photograph's horizon. **Chromium only**; in\nSafari and Firefox this story shows the same glass without the bend.",...(P=(q=c.parameters)==null?void 0:q.docs)==null?void 0:P.description}}};var R,M,U,j,Z;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Liquid glass',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="relative isolate flex flex-wrap items-center justify-center gap-6 overflow-hidden rounded-lg p-10" style={{
    minHeight: 'var(--size-panel-sm)',
    background: 'repeating-linear-gradient(115deg, var(--action-primary-bg) 0 14px, var(--surface-page) 14px 28px, var(--accent1-solid) 28px 42px, var(--surface-inverse) 42px 56px)'
  }}>
      <GlassButton size="lg">Watch the trailer</GlassButton>
      <GlassButton size="lg" shape="rounded">
        Save draft
      </GlassButton>
      <GlassButton size="icon-lg" aria-label="Search">
        <SearchIcon />
      </GlassButton>
    </div>
}`,...(U=(M=d.parameters)==null?void 0:M.docs)==null?void 0:U.source},description:{story:`The material at its most visible: over fine, high-contrast detail, where
the lens has lines to bend. Move the pointer across the buttons (the rim
light follows it) and press and hold one (it swells toward your finger,
glows, lenses deeper, and springs back on release).`,...(Z=(j=d.parameters)==null?void 0:j.docs)==null?void 0:Z.description}}};var D,H,X,Y,$;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: (_args, {
    globals
  }) => <OnImage brand={brandOf(globals)}>
      <GlassButton loading loadingText="Submitting…">
        Apply now
      </GlassButton>
      <GlassButton loading>Watch the trailer</GlassButton>
      <GlassButton disabled>Watch the trailer</GlassButton>
      <GlassButton shine>
        Start learning
      </GlassButton>
    </OnImage>
}`,...(X=(H=p.parameters)==null?void 0:H.docs)==null?void 0:X.source},description:{story:"Loading, disabled and shine: Button's own behaviour, on glass.",...($=(Y=p.parameters)==null?void 0:Y.docs)==null?void 0:$.description}}};export{d as LiquidGlass,o as OnAPhotograph,l as OverPageContent,s as Playground,c as Refraction,i as Sizes,p as States,ge as __namedExportsOrder,me as default};
