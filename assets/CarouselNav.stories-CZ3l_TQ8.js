import{r as p}from"./iframe-DXbzFobU.js";import{C as u}from"./CarouselNav-B1kp7I2p.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./IconButton-BV-lyKSZ.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const lr={title:"Marketing/CarouselNav",component:u,tags:["autodocs"],parameters:{docs:{description:{component:["A carousel's controls: a pill of dots between two arrows (the system's `IconButton`, `secondary`). The","current dot stretches into a track that","fills: on a timer (`interval`, a CSS keyframe, frozen unless `running`, `onFillEnd` on its end), by value","(`progress`, 0–1, a row that moves continuously), or simply full. Controlled: `Rail` drives it, and so can","any carousel.","","`controls`: `both` (default) · `dots` (no arrows) · `arrows` (no dots). An ancestor's","`--ssx-carousel-nav-progress` drives a `progress` fill without a re-render.","",'Dots are buttons named "<itemName> N of count"; arrows "Previous / Next <itemName>", `aria-disabled` at','the ends. Reduced motion: no fill animation, the current dot full. `tone="dark"` over a photo or a dark','band (the dots on the on-image glass; the nav declares `data-surface-ink="on-image"`, so the arrows take',"IconButton's on-image inks). No entrance animation: `data-shown` is always set, for the motion layer."].join(`
`)}}},args:{count:5,active:1,itemName:"mentor",tone:"light",running:!1,atStart:!1,atEnd:!1,controls:"both",onSelect:()=>{},onPrev:()=>{},onNext:()=>{}},argTypes:{tone:{control:"inline-radio",options:["light","dark"]},controls:{control:"inline-radio",options:["both","dots","arrows"]},progress:{control:{type:"range",min:0,max:1,step:.05}},interval:{control:"number"}}},e={},t={args:{interval:3e3,running:!0},render:function(d){const[er,l]=p.useState(0),m=d.count-1;return p.createElement(u,{...d,active:er,onSelect:l,onPrev:()=>l(r=>r===0?m:r-1),onNext:()=>l(r=>r===m?0:r+1),onFillEnd:()=>l(r=>r===m?0:r+1)})}},o={args:{progress:.4}},s={args:{active:0,atStart:!0}},a={args:{count:14,active:6}},n={args:{controls:"arrows"}},i={args:{controls:"dots"}},c={args:{tone:"dark",interval:4e3,running:!0},render:(g,{globals:d})=>p.createElement("div",{"data-brand":String(d.brand??"sst"),"data-theme":"dark",className:"bg-surface p-8"},p.createElement(u,{...g}))},pr=["Default","Timed","Progress","AtStart","ManyDots","ArrowsOnly","DotsOnly","Dark"];var v,h,f,y,w;e.parameters={...e.parameters,docs:{...(v=e.parameters)==null?void 0:v.docs,source:{originalSource:"{}",...(f=(h=e.parameters)==null?void 0:h.docs)==null?void 0:f.source},description:{story:"At rest: the current dot full.",...(w=(y=e.parameters)==null?void 0:y.docs)==null?void 0:w.description}}};var S,k,b,A,N;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    interval: 3000,
    running: true
  },
  render: function Render(args: CarouselNavProps) {
    const [active, setActive] = React.useState(0);
    const last = args.count - 1;
    return <CarouselNav {...args} active={active} onSelect={setActive} onPrev={() => setActive(i => i === 0 ? last : i - 1)} onNext={() => setActive(i => i === last ? 0 : i + 1)} onFillEnd={() => setActive(i => i === last ? 0 : i + 1)} />;
  }
}`,...(b=(k=t.parameters)==null?void 0:k.docs)==null?void 0:b.source},description:{story:"A carousel driving it: the fill is the clock, and its end (`onFillEnd`) moves to the next slide.",...(N=(A=t.parameters)==null?void 0:A.docs)==null?void 0:N.description}}};var x,D,E,C,P;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    progress: 0.4
  }
}`,...(E=(D=o.parameters)==null?void 0:D.docs)==null?void 0:E.source},description:{story:"The fill following a value (a position that moves continuously).",...(P=(C=o.parameters)==null?void 0:C.docs)==null?void 0:P.description}}};var T,O,R,F,M;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    active: 0,
    atStart: true
  }
}`,...(R=(O=s.parameters)==null?void 0:O.docs)==null?void 0:R.source},description:{story:"At the first slide of a row that does not loop: the previous arrow is aria-disabled.",...(M=(F=s.parameters)==null?void 0:F.docs)==null?void 0:M.description}}};var B,I,_,j,z;a.parameters={...a.parameters,docs:{...(B=a.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    count: 14,
    active: 6
  }
}`,...(_=(I=a.parameters)==null?void 0:I.docs)==null?void 0:_.source},description:{story:"Many dots pack tighter, so the pill and arrows still fit a phone.",...(z=(j=a.parameters)==null?void 0:j.docs)==null?void 0:z.description}}};var q,G,H,J,K;n.parameters={...n.parameters,docs:{...(q=n.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    controls: 'arrows'
  }
}`,...(H=(G=n.parameters)==null?void 0:G.docs)==null?void 0:H.source},description:{story:'Arrows only (`controls="arrows"`): a row whose position needs no readout.',...(K=(J=n.parameters)==null?void 0:J.docs)==null?void 0:K.description}}};var L,Q,U,V,W;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    controls: 'dots'
  }
}`,...(U=(Q=i.parameters)==null?void 0:Q.docs)==null?void 0:U.source},description:{story:'Dots only (`controls="dots"`): no arrows, even with handlers for them.',...(W=(V=i.parameters)==null?void 0:V.docs)==null?void 0:W.description}}};var X,Y,Z,$,rr;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    tone: 'dark',
    interval: 4000,
    running: true
  },
  render: (args, {
    globals
  }) => <div data-brand={String(globals.brand ?? 'sst')} data-theme="dark" className="bg-surface p-8">
      <CarouselNav {...args} />
    </div>
}`,...(Z=(Y=c.parameters)==null?void 0:Y.docs)==null?void 0:Z.source},description:{story:"The dark tone over a dark band: brand and theme on one element make it a dark island.",...(rr=($=c.parameters)==null?void 0:$.docs)==null?void 0:rr.description}}};export{n as ArrowsOnly,s as AtStart,c as Dark,e as Default,i as DotsOnly,a as ManyDots,o as Progress,t as Timed,pr as __namedExportsOrder,lr as default};
