import{r as e}from"./iframe-DXbzFobU.js";import{K as t,a as n}from"./Kbd-CRDoznV_.js";import{K as a}from"./KbdMod-tEomMmdd.js";import{R as m,S as r}from"./story-layout-Dyssaz6G.js";import{T as A}from"./Text-BF6xVqE8.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";const O={title:"Atoms/Kbd",component:t,tags:["autodocs"],parameters:{docs:{description:{component:["A literal key the user should press — only real keystrokes, never a technical-looking label,","never a value to copy (that is Code). A combination is `KbdGroup` (a `<kbd>` of `<kbd>`s,","`+` added for you). The platform modifier is `KbdMod`, a client leaf: `⌘` on Apple, `Ctrl`","elsewhere, `Ctrl` on the server so hydration matches."].join(`
`)}}},args:{children:"K"}},l={},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,null,[["command","⌘"],["shift","⇧"],["enter","↵"],["escape","Esc"],["letter","K"],["word key","Tab"],["arrow","↓"]].map(([p,T])=>e.createElement(r,{key:p,label:p},e.createElement(t,null,T))))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,null,e.createElement(r,{label:"command palette"},e.createElement(n,null,e.createElement(t,null,"⌘"),e.createElement(t,null,"K"))),e.createElement(r,{label:"submit assignment"},e.createElement(n,null,e.createElement(t,null,"⌘"),e.createElement(t,null,"↵"))),e.createElement(r,{label:"jump to roster · three keys"},e.createElement(n,null,e.createElement(t,null,"⌘"),e.createElement(t,null,"⇧"),e.createElement(t,null,"R"))),e.createElement(r,{label:"dismiss"},e.createElement(t,null,"Esc")))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(r,{label:"inline in body copy",wide:!0},e.createElement(A,{tone:"secondary"},"Press"," ",e.createElement(n,null,e.createElement(t,null,"⌘"),e.createElement(t,null,"K"))," ","anywhere in the student portal to open the command palette, ",e.createElement(t,null,"↵")," to run the highlighted result, and ",e.createElement(t,null,"Esc")," to dismiss it. Hold ",e.createElement(t,null,"⇧")," while choosing a module to open it in a new tab, or press"," ",e.createElement(n,null,e.createElement(t,null,"⌘"),e.createElement(t,null,"⇧"),e.createElement(t,null,"R"))," ","to jump straight to the Cohort 7 roster."))},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(m,null,e.createElement(r,{label:"detected on this machine"},e.createElement(n,null,e.createElement(a,null),e.createElement(t,null,"K"))),e.createElement(r,{label:"platform=mac"},e.createElement(n,null,e.createElement(a,{platform:"mac"}),e.createElement(a,{platform:"mac",modifier:"alt"}),e.createElement(t,null,"S"))),e.createElement(r,{label:"platform=other"},e.createElement(n,null,e.createElement(a,{platform:"other"}),e.createElement(a,{platform:"other",modifier:"alt"}),e.createElement(t,null,"S"))))},q=["Playground","SingleKeys","Combinations","InASentence","PlatformModifier"];var u,b,i;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(i=(b=l.parameters)==null?void 0:b.docs)==null?void 0:i.source}}};var K,E,h;s.parameters={...s.parameters,docs:{...(K=s.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      {([['command', '⌘'], ['shift', '⇧'], ['enter', '↵'], ['escape', 'Esc'], ['letter', 'K'], ['word key', 'Tab'], ['arrow', '↓']] as const).map(([label, key]) => <Spec key={label} label={label}>
          <Kbd>{key}</Kbd>
        </Spec>)}
    </Row>
}`,...(h=(E=s.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var f,S,y;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="command palette">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Spec>
      <Spec label="submit assignment">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>↵</Kbd>
        </KbdGroup>
      </Spec>
      <Spec label="jump to roster · three keys">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>R</Kbd>
        </KbdGroup>
      </Spec>
      <Spec label="dismiss">
        <Kbd>Esc</Kbd>
      </Spec>
    </Row>
}`,...(y=(S=d.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var g,w,G;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label="inline in body copy" wide>
      <Text tone="secondary">
        Press{' '}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>{' '}
        anywhere in the student portal to open the command palette, <Kbd>↵</Kbd> to run the highlighted result,
        and <Kbd>Esc</Kbd> to dismiss it. Hold <Kbd>⇧</Kbd> while choosing a module to open it in a new tab, or
        press{' '}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>R</Kbd>
        </KbdGroup>{' '}
        to jump straight to the Cohort 7 roster.
      </Text>
    </Spec>
}`,...(G=(w=c.parameters)==null?void 0:w.docs)==null?void 0:G.source}}};var k,R,M,x,C;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row>
      <Spec label="detected on this machine">
        <KbdGroup>
          <KbdMod />
          <Kbd>K</Kbd>
        </KbdGroup>
      </Spec>
      <Spec label="platform=mac">
        <KbdGroup>
          <KbdMod platform="mac" />
          <KbdMod platform="mac" modifier="alt" />
          <Kbd>S</Kbd>
        </KbdGroup>
      </Spec>
      <Spec label="platform=other">
        <KbdGroup>
          <KbdMod platform="other" />
          <KbdMod platform="other" modifier="alt" />
          <Kbd>S</Kbd>
        </KbdGroup>
      </Spec>
    </Row>
}`,...(M=(R=o.parameters)==null?void 0:R.docs)==null?void 0:M.source},description:{story:"`KbdMod` detects the platform after mount; `platform` pins it (here, both shown).",...(C=(x=o.parameters)==null?void 0:x.docs)==null?void 0:C.description}}};export{d as Combinations,c as InASentence,o as PlatformModifier,l as Playground,s as SingleKeys,q as __namedExportsOrder,O as default};
