import{r as e}from"./iframe-DXbzFobU.js";import{M as s}from"./Marquee-BsVPup4L.js";import{S as p}from"./Stack-CoRfRXVN.js";import{a as h}from"./Logo-DGHzMDQF.js";import{B as m}from"./Badge-P2GY3A_H.js";import{T as I}from"./Text-BF6xVqE8.js";import{B as J}from"./Button-lBOCrm8L.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./compose-refs-B25YpYSj.js";import"./scale.generated-CBk-dfEc.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const ie={title:"Motion/Marquee",component:s,tags:["autodocs"],parameters:{docs:{description:{component:["A row that slides past on a loop: a logo strip, a row of pills. Pass the items as **direct children**.","It repeats the row as often as it takes to cover the box, so no gap opens at the trailing edge, and","moves at its `speed` however long the row is: `slow` · `medium` (default) · `fast` · `ultrafast`, each twice","the one before (about 30 · 60 · 120 · 240px/s on a pill row).","","**By hand:** drag it, swipe it, or scroll it sideways with a trackpad (or shift + wheel), either way,","forever; a flick glides to a stop. Taps and clicks on items still work, and vertical scrolling is untouched.","",'**Hover:** it brakes smoothly — to a stop (`hover="pause"`, default) or to a crawl it keeps moving at','(`hover="slow"`) — and picks back up when the pointer leaves. Focus inside always brakes it to a stop.',"","Only the first copy is exposed to assistive tech; repeats are `aria-hidden` and `inert`. `paused` stops","it (wire a pause button to it). Under reduced motion it never moves on its own, but still moves by hand.","CSS-animated (the hand and the brake drive the CSS animation's own clock): no GSAP."].join(`
`)}}},args:{gap:"8",speed:"medium",direction:"forward",hover:"pause",paused:!1,scrollable:!0},argTypes:{gap:{control:"inline-radio",options:["2","4","6","8","12"]},direction:{control:"inline-radio",options:["forward","reverse"]},speed:{control:"inline-radio",options:["slow","medium","fast","ultrafast"]},hover:{control:"inline-radio",options:["pause","slow","none"]}}},u=["Data structures","System design","Machine learning","Product analytics","Cloud"],o={render:r=>e.createElement(s,{...r,"aria-label":"What you will learn"},u.map(a=>e.createElement(m,{key:a,size:"lg"},a)))},n={render:r=>e.createElement(p,{gap:"6"},["slow","medium","fast","ultrafast"].map(a=>e.createElement(p,{key:a,gap:"2"},e.createElement(I,{size:"sm",tone:"secondary"},'speed="',a,'"'),e.createElement(s,{...r,speed:a,"aria-label":`Topics, ${a}`},u.map(t=>e.createElement(m,{key:t,size:"lg"},t))))))},i={args:{hover:"slow"},render:r=>e.createElement(s,{...r,"aria-label":"What you will learn"},u.map(a=>e.createElement(m,{key:a,size:"lg"},a)))},l={render:r=>e.createElement(p,{gap:"6"},e.createElement(s,{...r,"aria-label":"Our schools"},Array.from({length:4},(a,t)=>e.createElement(h,{key:t,brand:t%2?"ssb":"sst",size:"lg"}))),e.createElement(s,{...r,direction:"reverse","aria-hidden":!0},Array.from({length:4},(a,t)=>e.createElement(h,{key:t,brand:t%2?"sst":"ssb",size:"lg"}))))},d={render:r=>{const[a,t]=e.useState(!1);return e.createElement(p,{gap:"4",align:"start"},e.createElement(s,{...r,paused:a,className:"w-full","aria-label":"What you will learn"},u.map(g=>e.createElement(m,{key:g,size:"lg"},g))),e.createElement(J,{variant:"secondary",size:"sm","aria-pressed":a,onClick:()=>t(g=>!g)},a?"Play":"Pause"))}},c={render:r=>e.createElement("div",{"data-motion":"reduce"},e.createElement(p,{gap:"2"},e.createElement(I,{size:"sm",tone:"secondary"},'data-motion="reduce": still on its own; drag, swipe or scroll it sideways.'),e.createElement(s,{...r,"aria-label":"What you will learn"},u.map(a=>e.createElement(m,{key:a,size:"lg"},a)))))},le=["PillRow","Speeds","SlowOnHover","LogoStrip","WithPauseButton","ReducedMotion"];var w,y,k,f,v;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <Marquee {...args} aria-label="What you will learn">
      {topics.map(t => <Badge key={t} size="lg">
          {t}
        </Badge>)}
    </Marquee>
}`,...(k=(y=o.parameters)==null?void 0:y.docs)==null?void 0:k.source},description:{story:"Five pills: about 485px of row, repeated to fill a wide screen.",...(v=(f=o.parameters)==null?void 0:f.docs)==null?void 0:v.description}}};var b,S,E,M,q;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <Stack gap="6">
      {(['slow', 'medium', 'fast', 'ultrafast'] as const).map(speed => <Stack key={speed} gap="2">
          <Text size="sm" tone="secondary">
            speed=&quot;{speed}&quot;
          </Text>
          <Marquee {...args} speed={speed} aria-label={\`Topics, \${speed}\`}>
            {topics.map(t => <Badge key={t} size="lg">
                {t}
              </Badge>)}
          </Marquee>
        </Stack>)}
    </Stack>
}`,...(E=(S=n.parameters)==null?void 0:S.docs)==null?void 0:E.source},description:{story:"The four speeds, side by side.",...(q=(M=n.parameters)==null?void 0:M.docs)==null?void 0:q.description}}};var z,B,P,T,x;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    hover: 'slow'
  },
  render: args => <Marquee {...args} aria-label="What you will learn">
      {topics.map(t => <Badge key={t} size="lg">
          {t}
        </Badge>)}
    </Marquee>
}`,...(P=(B=i.parameters)==null?void 0:B.docs)==null?void 0:P.source},description:{story:'`hover="slow"`: brakes to a crawl under the pointer and keeps moving, instead of stopping.',...(x=(T=i.parameters)==null?void 0:T.docs)==null?void 0:x.description}}};var W,A,O,C,_;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: args => <Stack gap="6">
      <Marquee {...args} aria-label="Our schools">
        {Array.from({
        length: 4
      }, (_, i) => <Logo key={i} brand={i % 2 ? 'ssb' : 'sst'} size="lg" />)}
      </Marquee>
      <Marquee {...args} direction="reverse" aria-hidden>
        {Array.from({
        length: 4
      }, (_, i) => <Logo key={i} brand={i % 2 ? 'sst' : 'ssb'} size="lg" />)}
      </Marquee>
    </Stack>
}`,...(O=(A=l.parameters)==null?void 0:A.docs)==null?void 0:O.source},description:{story:"A logo strip. Two rows running opposite ways is the usual hero arrangement.",...(_=(C=l.parameters)==null?void 0:C.docs)==null?void 0:_.description}}};var L,R,H,F,G;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: args => {
    const [paused, setPaused] = React.useState(false);
    return <Stack gap="4" align="start">
        <Marquee {...args} paused={paused} className="w-full" aria-label="What you will learn">
          {topics.map(t => <Badge key={t} size="lg">
              {t}
            </Badge>)}
        </Marquee>
        <Button variant="secondary" size="sm" aria-pressed={paused} onClick={() => setPaused(p => !p)}>
          {paused ? 'Play' : 'Pause'}
        </Button>
      </Stack>;
  }
}`,...(H=(R=d.parameters)==null?void 0:R.docs)==null?void 0:H.source},description:{story:"The page owns the pause: anything that moves for more than five seconds needs one (WCAG 2.2.2).",...(G=(F=d.parameters)==null?void 0:F.docs)==null?void 0:G.description}}};var N,U,$,j,D;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: args => <div data-motion="reduce">
      <Stack gap="2">
        <Text size="sm" tone="secondary">
          data-motion=&quot;reduce&quot;: still on its own; drag, swipe or scroll it sideways.
        </Text>
        <Marquee {...args} aria-label="What you will learn">
          {topics.map(t => <Badge key={t} size="lg">
              {t}
            </Badge>)}
        </Marquee>
      </Stack>
    </div>
}`,...($=(U=c.parameters)==null?void 0:U.docs)==null?void 0:$.source},description:{story:'Under `data-motion="reduce"` (or the OS setting) it never moves on its own; drag or swipe it by hand.',...(D=(j=c.parameters)==null?void 0:j.docs)==null?void 0:D.description}}};export{l as LogoStrip,o as PillRow,c as ReducedMotion,i as SlowOnHover,n as Speeds,d as WithPauseButton,le as __namedExportsOrder,ie as default};
