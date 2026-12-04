import{r as e}from"./iframe-DXbzFobU.js";import{P as r}from"./PhotoFrame-CYoRghHf.js";import{P as s,a as j}from"./marketing-pdYE_-n-.js";import{S as o,a as q}from"./story-layout-Dyssaz6G.js";import{B as b}from"./Badge-P2GY3A_H.js";import{S as h}from"./StatGroup-CATb-uO4.js";import{S as t}from"./StatCard-C4BNzPda.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./index-HAugN19N.js";import"./GlassPlate-BeGuYqlQ.js";import"./parts-CAda-Qsg.js";import"./avatar-variants-DBYMeDQ2.js";import"./Heading-x1iac-Ro.js";import"./Text-BF6xVqE8.js";import"./Figure-nsn4dEiM.js";import"./LogoTile-Cf3Xyh8W.js";const M=["16:9","4:3","3:2","1:1","4:5","3:4","9:16"],U=["none","bottom","end"],u=({children:a,min:n=220})=>e.createElement("div",{style:{display:"grid",gap:"var(--space-6)",gridTemplateColumns:`repeat(auto-fill, minmax(min(${n}px, 100%), 1fr))`,alignItems:"start"}},a),pe={title:"Marketing/PhotoFrame",component:r,tags:["autodocs"],parameters:{docs:{description:{component:["A photo in a ratio, positioned, with an optional **progressive blur**: blurred copies of the","photo revealed by gradients under a scrim (not `backdrop-filter`, which re-runs on scroll).","No `src` shows the plate. Children sit on top: in-flow children settle at the foot, a tag","positions itself. With a scrim (or on the plate) the frame declares on-image ink, so the","Heading, Text and a StatCard inside turn white. Markers only, no motion: the photo and its",'copies are one `data-part="photo"` layer. The stories lay the public `StatCard` and',"`StatGroup plate` on it, as a page would."].join(`
`)}}},args:{src:s,alt:"",ratio:"4:3",blur:"bottom",from:.4,placeholder:"plate",priority:!1},argTypes:{ratio:{control:"select",options:[...M,"fill"]},blur:{control:"inline-radio",options:U},from:{control:{type:"range",min:0,max:1,step:.05}},placeholder:{control:"inline-radio",options:["plate","sunken"]},scrim:{control:"boolean"},position:{control:"text"}},render:a=>e.createElement("div",{style:{maxWidth:420}},e.createElement(r,{...a},e.createElement(t,{value:"₹50L",label:"offered on Shark Tank India",size:"sm",className:"p-5"})))},d={},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(q,{gap:40},U.map(a=>e.createElement(u,{key:a,min:180},M.map(n=>e.createElement(o,{key:n,label:`${n} · blur ${a}`},e.createElement(r,{src:s,ratio:n,blur:a},e.createElement(t,{value:"200K",label:"followers",size:"sm",className:"p-4"})))))))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,[.2,.4,.6].map(a=>e.createElement(o,{key:a,label:`from ${a}`},e.createElement(r,{src:s,ratio:"1:1",blur:"bottom",from:a}))))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,null,e.createElement(o,{label:"plate"},e.createElement(r,{ratio:"1:1"},e.createElement(t,{value:"₹1Cr+",label:"annual recurring revenue",size:"sm",className:"p-5"}))),e.createElement(o,{label:"sunken"},e.createElement(r,{ratio:"1:1",placeholder:"sunken"},e.createElement(t,{value:"12,000+",label:"students taught",size:"sm",className:"p-5"}))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{height:320,maxWidth:280}},e.createElement(r,{src:s,ratio:"fill",blur:"bottom"}))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,{min:260},e.createElement(o,{label:"light plate on a dark scene"},e.createElement(r,{src:s,ratio:"4:5",blur:"bottom",from:.5},e.createElement(b,{tone:"glass",className:"absolute start-4 top-4"},"Food & beverage"),e.createElement("div",{className:"p-2"},e.createElement(h,{plate:!0,columns:2,as:"dl"},e.createElement(t,{value:"₹50L",label:"offered on Shark Tank",size:"sm"}),e.createElement(t,{value:"₹1Cr+",label:"annual revenue",size:"sm"}))))),e.createElement(o,{label:"dark plate on a pale photo"},e.createElement(r,{src:j,ratio:"4:5",scrim:!1},e.createElement(b,{tone:"glassDark",className:"absolute start-4 top-4"},"Highlight"),e.createElement("div",{className:"p-2"},e.createElement(h,{plate:!0,plateTone:"dark",columns:2,as:"dl"},e.createElement(t,{value:"200K",label:"followers on Instagram",size:"sm"}),e.createElement(t,{value:"12",label:"brand deals",size:"sm"}))))),e.createElement(o,{label:"blur end: a column of marks floats there"},e.createElement(r,{src:s,ratio:"16:9",blur:"end",from:.45},e.createElement(t,{value:"50+",label:"startups",size:"sm",className:"p-5"}))))},de=["Playground","RatioByBlur","From","Placeholder","Fill","Composed"];var g,f,S;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(S=(f=d.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var E,k,v,y,P;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={40}>
      {BLURS.map(blur => <Grid key={blur} min={180}>
          {RATIOS.map(ratio => <Spec key={ratio} label={\`\${ratio} · blur \${blur}\`}>
              <PhotoFrame src={PHOTO} ratio={ratio} blur={blur}>
                <StatCard value="200K" label="followers" size="sm" className="p-4" />
              </PhotoFrame>
            </Spec>)}
        </Grid>)}
    </Stack>
}`,...(v=(k=l.parameters)==null?void 0:k.docs)==null?void 0:v.source},description:{story:"Every ratio against every blur. `4:5` reads `--ssx-aspect-4-5` (no token yet) and falls back to 3:4.",...(P=(y=l.parameters)==null?void 0:y.docs)==null?void 0:P.description}}};var F,C,T,N,O;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      {[0.2, 0.4, 0.6].map(from => <Spec key={from} label={\`from \${from}\`}>
          <PhotoFrame src={PHOTO} ratio="1:1" blur="bottom" from={from} />
        </Spec>)}
    </Grid>
}`,...(T=(C=m.parameters)==null?void 0:C.docs)==null?void 0:T.source},description:{story:"`from` moves where the blur and the scrim begin: start it below any face.",...(O=(N=m.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};var z,B,G,w,x;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid>
      <Spec label="plate">
        <PhotoFrame ratio="1:1">
          <StatCard value="₹1Cr+" label="annual recurring revenue" size="sm" className="p-5" />
        </PhotoFrame>
      </Spec>
      <Spec label="sunken">
        <PhotoFrame ratio="1:1" placeholder="sunken">
          <StatCard value="12,000+" label="students taught" size="sm" className="p-5" />
        </PhotoFrame>
      </Spec>
    </Grid>
}`,...(G=(B=i.parameters)==null?void 0:B.docs)==null?void 0:G.source},description:{story:"No `src`: the fixed dark plate (white type on it) or the page's sunken grey.",...(x=(w=i.parameters)==null?void 0:w.docs)==null?void 0:x.description}}};var H,L,$,I,R;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    height: 320,
    maxWidth: 280
  }}>
      <PhotoFrame src={PHOTO} ratio="fill" blur="bottom" />
    </div>
}`,...($=(L=c.parameters)==null?void 0:L.docs)==null?void 0:$.source},description:{story:"`fill` takes its parent's height: a card's media column.",...(R=(I=c.parameters)==null?void 0:I.docs)==null?void 0:R.description}}};var A,K,W,_,D;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid min={260}>
      <Spec label="light plate on a dark scene">
        <PhotoFrame src={PHOTO} ratio="4:5" blur="bottom" from={0.5}>
          <Badge tone="glass" className="absolute start-4 top-4">
            Food &amp; beverage
          </Badge>
          <div className="p-2">
            <StatGroup plate columns={2} as="dl">
              <StatCard value="₹50L" label="offered on Shark Tank" size="sm" />
              <StatCard value="₹1Cr+" label="annual revenue" size="sm" />
            </StatGroup>
          </div>
        </PhotoFrame>
      </Spec>
      <Spec label="dark plate on a pale photo">
        <PhotoFrame src={PHOTO_PALE} ratio="4:5" scrim={false}>
          <Badge tone="glassDark" className="absolute start-4 top-4">
            Highlight
          </Badge>
          <div className="p-2">
            <StatGroup plate plateTone="dark" columns={2} as="dl">
              <StatCard value="200K" label="followers on Instagram" size="sm" />
              <StatCard value="12" label="brand deals" size="sm" />
            </StatGroup>
          </div>
        </PhotoFrame>
      </Spec>
      <Spec label="blur end: a column of marks floats there">
        <PhotoFrame src={PHOTO} ratio="16:9" blur="end" from={0.45}>
          <StatCard value="50+" label="startups" size="sm" className="p-5" />
        </PhotoFrame>
      </Spec>
    </Grid>
}`,...(W=(K=p.parameters)==null?void 0:K.docs)==null?void 0:W.source},description:{story:"The composition the cards build, from the public parts: a glass tag at the\ntop start, the figures on a `StatGroup plate` at the foot (`light` on a dark\nscene, `dark` on a pale photo), and a plain `StatCard` where the photo blurs\ntoward its end.",...(D=(_=p.parameters)==null?void 0:_.docs)==null?void 0:D.description}}};export{p as Composed,c as Fill,m as From,i as Placeholder,d as Playground,l as RatioByBlur,de as __namedExportsOrder,pe as default};
