import{r as e}from"./iframe-DXbzFobU.js";import{A as l,a as r}from"./AspectRatio-cCLuw2dd.js";import{S as t}from"./story-layout-Dyssaz6G.js";import{G as u}from"./Grid-ptAGl_nH.js";import{S as g}from"./Stack-CoRfRXVN.js";import{S as d}from"./Skeleton-QsA6whmF.js";import{S as U}from"./Spinner-CMYmeqP6.js";import{T as m}from"./Text-BF6xVqE8.js";import{B as M}from"./Badge-P2GY3A_H.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNOizJem.js";import"./cn-HysEarNk.js";const h=new URL("data:image/svg+xml,%3c!--%20STORY%20FIXTURE:%20the%20preview's%20generated%20stand-in%20photograph%20(scripts/build_preview.py%20card_image_vars),%20deep%20tone%20to%20a%20near-white%20corner%20so%20the%20scrim%20is%20exercised.%20Not%20shipped.%20--%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20500'%3e%3cdefs%3e%3clinearGradient%20id='g'%20x1='0'%20y1='1'%20x2='1'%20y2='0'%3e%3cstop%20offset='0'%20stop-color='%230B1220'/%3e%3cstop%20offset='0.45'%20stop-color='%230245B9'/%3e%3cstop%20offset='1'%20stop-color='%23F2F5F8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='h'%20cx='0.78'%20cy='0.18'%20r='0.5'%3e%3cstop%20offset='0'%20stop-color='%23FFFFFF'%20stop-opacity='0.85'/%3e%3cstop%20offset='1'%20stop-color='%23FFFFFF'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='500'%20fill='url(%23g)'/%3e%3crect%20width='800'%20height='500'%20fill='url(%23h)'/%3e%3cpath%20d='M0%20380%20L240%20250%20L430%20330%20L640%20190%20L800%20250%20L800%20500%20L0%20500%20Z'%20fill='%230B1220'%20fill-opacity='0.32'/%3e%3cpath%20d='M0%20440%20L300%20330%20L520%20400%20L800%20300%20L800%20500%20L0%20500%20Z'%20fill='%230B1220'%20fill-opacity='0.28'/%3e%3c/svg%3e",import.meta.url).href,ee={title:"Layout/AspectRatio",component:r,subcomponents:{AspectRatioFill:l},tags:["autodocs"],parameters:{docs:{description:{component:["Reserves the exact box a piece of media will occupy before it has loaded, so nothing below it","jumps when the bytes arrive. Six ratios, and that is the whole set: `16:9` video · `4:3` slides ·","`1:1` avatars and tiles · `3:2` photography · `21:9` marketing hero · `9:16` vertical reels. A","direct `<img>`, `<video>` or `<iframe>` fills the box (`object-fit: cover`); anything else goes in","`AspectRatioFill`. A Card already has a media slot: use this for media that is not a card’s."].join(`
`)}}},args:{ratio:"16:9"},argTypes:{ratio:{control:"inline-radio",options:["16:9","4:3","1:1","3:2","21:9","9:16"]}}},o=({ratio:a,caption:P})=>e.createElement(r,{ratio:a},e.createElement(l,{className:"gap-2 p-5"},e.createElement(M,{tone:"info"},a.replace(":"," : ")),e.createElement(m,{size:"sm",tone:"secondary",className:"text-center"},P))),p={render:a=>e.createElement("div",{style:{maxWidth:480}},e.createElement(r,{...a},e.createElement("img",{src:h,alt:"Electronic City campus at dusk"})))},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,{columns:"3"},e.createElement(t,{label:'ratio="16:9" · video, lecture capture',wide:!0},e.createElement(o,{ratio:"16:9",caption:"Operating Systems — Week 9 lecture recording, 1h 42m"})),e.createElement(t,{label:'ratio="4:3" · slides, screenshots',wide:!0},e.createElement(o,{ratio:"4:3",caption:"System Design deck — Sharding & Replication, 41 slides"})),e.createElement(t,{label:'ratio="1:1" · avatars, thumbnails',wide:!0},e.createElement(o,{ratio:"1:1",caption:"Mentor portrait — Ritika Bansal"})),e.createElement(t,{label:'ratio="3:2" · photography',wide:!0},e.createElement(o,{ratio:"3:2",caption:"Convocation, Batch of 2028 — Electronic City campus"})),e.createElement(t,{label:'ratio="21:9" · the marketing hero band',wide:!0},e.createElement(o,{ratio:"21:9",caption:"Landing hero — a letterbox band"})),e.createElement(t,{label:'ratio="9:16" · vertical reels',wide:!0},e.createElement(o,{ratio:"9:16",caption:"“A day in Cohort 7” — 48s vertical, cross-posted to Reels and Shorts"})))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,{columns:"3"},["16:9","1:1","9:16"].map(a=>e.createElement(t,{key:a,label:`ratio="${a}" · <img> child`,wide:!0},e.createElement(r,{ratio:a},e.createElement("img",{src:h,alt:"Electronic City campus at dusk"})))))},n={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,{columns:"3"},e.createElement(t,{label:"skeleton inside a reserved 16:9 box",wide:!0},e.createElement(r,{ratio:"16:9","aria-busy":"true"},e.createElement(l,{className:"justify-items-stretch p-5"},e.createElement(g,{gap:"2"},e.createElement(d,{shape:"title",className:"w-1/2"}),e.createElement(d,null),e.createElement(d,{className:"w-2/3"}))))),e.createElement(t,{label:"spinner inside a reserved 4:3 box",wide:!0},e.createElement(r,{ratio:"4:3"},e.createElement(l,null,e.createElement(g,{direction:"horizontal",gap:"2",role:"status"},e.createElement(U,{size:"sm"}),e.createElement(m,{size:"sm",tone:"secondary"},"Transcoding…"))))),e.createElement(t,{label:"empty / failed media, same footprint",wide:!0},e.createElement(r,{ratio:"1:1"},e.createElement(l,{className:"gap-2"},e.createElement(M,{tone:"danger"},"Unavailable"),e.createElement(m,{size:"sm",tone:"secondary"},"Recording removed")))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{maxWidth:360}},e.createElement(r,{asChild:!0,ratio:"16:9"},e.createElement("a",{href:"#lecture-9",className:"outline-none focus-visible:ring-halo focus-visible:ring-focus-halo"},e.createElement("img",{src:h,alt:"Play: Operating Systems, Week 9 lecture"}))))},te=["Playground","Ratios","WithImage","LoadingStates","AsLink"];var S,b,f;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <div style={{
    maxWidth: 480
  }}>
      <AspectRatio {...args}>
        <img src={photo} alt="Electronic City campus at dusk" />
      </AspectRatio>
    </div>
}`,...(f=(b=p.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var y,E,v,x,w;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid columns="3">
      <Spec label='ratio="16:9" · video, lecture capture' wide>
        <Slot ratio="16:9" caption="Operating Systems — Week 9 lecture recording, 1h 42m" />
      </Spec>
      <Spec label='ratio="4:3" · slides, screenshots' wide>
        <Slot ratio="4:3" caption="System Design deck — Sharding & Replication, 41 slides" />
      </Spec>
      <Spec label='ratio="1:1" · avatars, thumbnails' wide>
        <Slot ratio="1:1" caption="Mentor portrait — Ritika Bansal" />
      </Spec>
      <Spec label='ratio="3:2" · photography' wide>
        <Slot ratio="3:2" caption="Convocation, Batch of 2028 — Electronic City campus" />
      </Spec>
      <Spec label='ratio="21:9" · the marketing hero band' wide>
        <Slot ratio="21:9" caption="Landing hero — a letterbox band" />
      </Spec>
      <Spec label='ratio="9:16" · vertical reels' wide>
        <Slot ratio="9:16" caption="“A day in Cohort 7” — 48s vertical, cross-posted to Reels and Shorts" />
      </Spec>
    </Grid>
}`,...(v=(E=i.parameters)==null?void 0:E.docs)==null?void 0:v.source},description:{story:"The six ratios.",...(w=(x=i.parameters)==null?void 0:x.docs)==null?void 0:w.description}}};var R,k,A,F,B;s.parameters={...s.parameters,docs:{...(R=s.parameters)==null?void 0:R.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid columns="3">
      {(['16:9', '1:1', '9:16'] as const).map(ratio => <Spec key={ratio} label={\`ratio="\${ratio}" · <img> child\`} wide>
          <AspectRatio ratio={ratio}>
            <img src={photo} alt="Electronic City campus at dusk" />
          </AspectRatio>
        </Spec>)}
    </Grid>
}`,...(A=(k=s.parameters)==null?void 0:k.docs)==null?void 0:A.source},description:{story:"A direct `<img>` fills the box and covers: a 16:10 photograph in a 1:1 tile crops, it does not letterbox.",...(B=(F=s.parameters)==null?void 0:F.docs)==null?void 0:B.description}}};var L,C,N,G,T;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Grid columns="3">
      <Spec label="skeleton inside a reserved 16:9 box" wide>
        <AspectRatio ratio="16:9" aria-busy="true">
          <AspectRatioFill className="justify-items-stretch p-5">
            <Stack gap="2">
              <Skeleton shape="title" className="w-1/2" />
              <Skeleton />
              <Skeleton className="w-2/3" />
            </Stack>
          </AspectRatioFill>
        </AspectRatio>
      </Spec>
      <Spec label="spinner inside a reserved 4:3 box" wide>
        <AspectRatio ratio="4:3">
          <AspectRatioFill>
            <Stack direction="horizontal" gap="2" role="status">
              <Spinner size="sm" />
              <Text size="sm" tone="secondary">
                Transcoding…
              </Text>
            </Stack>
          </AspectRatioFill>
        </AspectRatio>
      </Spec>
      <Spec label="empty / failed media, same footprint" wide>
        <AspectRatio ratio="1:1">
          <AspectRatioFill className="gap-2">
            <Badge tone="danger">Unavailable</Badge>
            <Text size="sm" tone="secondary">
              Recording removed
            </Text>
          </AspectRatioFill>
        </AspectRatio>
      </Spec>
    </Grid>
}`,...(N=(C=n.parameters)==null?void 0:C.docs)==null?void 0:N.source},description:{story:"Loading, pending and failed media all hold the final footprint.",...(T=(G=n.parameters)==null?void 0:G.docs)==null?void 0:T.description}}};var W,z,O,j,_;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    maxWidth: 360
  }}>
      <AspectRatio asChild ratio="16:9">
        <a href="#lecture-9" className="outline-none focus-visible:ring-halo focus-visible:ring-focus-halo">
          <img src={photo} alt="Play: Operating Systems, Week 9 lecture" />
        </a>
      </AspectRatio>
    </div>
}`,...(O=(z=c.parameters)==null?void 0:z.docs)==null?void 0:O.source},description:{story:"`asChild`: the box is the thumbnail link itself.",...(_=(j=c.parameters)==null?void 0:j.docs)==null?void 0:_.description}}};export{c as AsLink,n as LoadingStates,p as Playground,i as Ratios,s as WithImage,te as __namedExportsOrder,ee as default};
