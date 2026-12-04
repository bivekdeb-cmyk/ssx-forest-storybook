import{r as e}from"./iframe-DXbzFobU.js";import{s as oe}from"./Sparkle.es-CXg2DYO8.js";import{C as i,N as se}from"./conversation-IYbfBVB2.js";import{C as ne,a as Z,b as a}from"./ChatLayout-DZek6w22.js";import{T as ee}from"./Text-BF6xVqE8.js";import{d as ie}from"./EmptyState-DTE54fTi.js";import{C as te,a as me}from"./ChatReasoning-BAZM7Qqu.js";import{B as le}from"./Button-lBOCrm8L.js";import{C as ce,a as pe,b as de,c as ue}from"./ChatComposer-BDjaaEhV.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./Code-Cdy01-zo.js";import"./cn-HysEarNk.js";import"./Menu-Cp-IUcqN.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-BGvnaNgq.js";import"./index-DpMICyTS.js";import"./index-CNnu-d54.js";import"./index-BrxRfeP6.js";import"./Combination-oqio8wj7.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./index-CI2-t_Le.js";import"./index-M2RG5F6j.js";import"./scale.generated-CBk-dfEc.js";import"./Kbd-CRDoznV_.js";import"./Avatar-DlQJZQDM.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./GlassButton-7XdUK8lS.js";import"./use-id-BpLVeQzg.js";import"./Badge-P2GY3A_H.js";import"./Stack-CoRfRXVN.js";import"./Heading-x1iac-Ro.js";import"./status-glyphs-Bi4kjvXA.js";import"./Logo-DGHzMDQF.js";import"./Spinner-CMYmeqP6.js";import"./Timestamp-BNG3uWrL.js";import"./CopyButton-C04sUVIk.js";import"./IconButton-BV-lyKSZ.js";import"./ToggleButtonGroup-Cn21U2F1.js";import"./index-DRhsDqr5.js";import"./index-p7OWzCq2.js";import"./use-scroll-edges-BO6rCJXT.js";import"./Chip-CNXO2Nb_.js";import"./ToggleButton-CRht984f.js";import"./ButtonGroup-CLsvz7lz.js";import"./Divider-Be0gdJGf.js";import"./index-CRgv3NI2.js";import"./Alert-CZn6s9bo.js";import"./Toolbar-CBKLVle7.js";import"./ProgressBar-DbU6SYue.js";import"./Textarea-D8UoXVY5.js";import"./Input-C4LcK073.js";const xt={title:"AI/ChatLayout",component:a,subcomponents:{ChatLayoutDock:Z,ChatLayoutScrollButton:ne},tags:["autodocs"],parameters:{docs:{description:{component:["The shell of a chat surface. The messages scroll (pushed to the bottom while the conversation is short);","the composer is docked below them, sticky, on frosted glass that fades in so text passing under it melts","away; a round glass button returns to the latest message. Stick-to-bottom follows a streaming reply while","the reader is at the end and never moves them once they scroll up. It fills its CONTAINER (no height of","its own) and steps its density at 36rem of its own width, so it works full page, in a panel, a SideDrawer","and a side pane. The end-to-end stories with a streaming tutor are under AI/Chat."].join(" ")}}},args:{density:"auto",width:"measure"},argTypes:{density:{control:"inline-radio",options:["auto","compact","comfortable"]},width:{control:"inline-radio",options:["measure","full"]}}};function o(){return e.createElement(ce,null,e.createElement(pe,{placeholder:"Ask the DSA tutor…"}),e.createElement(de,null,e.createElement(ue,null)))}const s="flex h-[40rem] max-h-[calc(100dvh-2*var(--space-gutter))] flex-col overflow-hidden rounded-xl border border-border-decorative",m={render:t=>e.createElement("div",{className:s},e.createElement(a,{...t,composer:e.createElement(o,null)},e.createElement(i,null)))},l={render:t=>e.createElement("div",{className:s},e.createElement(a,{...t,empty:!0,composer:e.createElement(o,null),emptyState:e.createElement(ie,{icon:e.createElement(oe,{weight:"duotone"}),title:"Ask the DSA tutor",titleAs:"h2",description:"Paste your code or describe the bug."})},e.createElement(te,{"aria-label":"Conversation with Scaler Tutor"})))},y=["Hidden test 7 is the target larger than every element.","With lo <= hi the last pass reads one past the end.","Keep hi = len(arr) and loop while lo < hi.","Each pass must make the range strictly smaller.","Add the empty-array case to your own tests too."],c={render:t=>{const[g,re]=e.useState(()=>Array.from({length:20},(n,r)=>y[r%y.length])),[v,ae]=e.useState(!0);return e.useEffect(()=>{if(!v)return;const n=window.setInterval(()=>{re(r=>[...r,y[r.length%y.length]])},1500);return()=>window.clearInterval(n)},[v]),e.createElement("div",{className:"grid gap-3"},e.createElement("div",null,e.createElement(le,{variant:"secondary",size:"sm",onClick:()=>ae(n=>!n)},v?"Pause":"Resume"," messages")),e.createElement("div",{className:s},e.createElement(a,{...t,composer:e.createElement(o,null)},e.createElement(te,{"aria-label":"Conversation with Scaler Tutor"},g.map((n,r)=>e.createElement(me,{key:r,from:r%4===3?"other":"assistant",name:r%4===3?"Priya · Mentor":void 0},r+1,". ",n))))))}},p={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{className:"flex flex-wrap gap-6"},e.createElement("div",{className:`${s} w-[22rem] max-w-full`},e.createElement(a,{composer:e.createElement(o,null)},e.createElement(i,null))),e.createElement("div",{className:`${s} w-[48rem] max-w-full`},e.createElement(a,{composer:e.createElement(o,null)},e.createElement(i,null))))},d={render:t=>e.createElement("div",{className:s},e.createElement(a,{...t},e.createElement(i,null),e.createElement(Z,null,e.createElement(o,null),e.createElement(ee,{size:"xs",tone:"secondary",className:"text-center"},"The tutor can be wrong. Check its answers against the lecture notes."))))},u={render:t=>{const g=e.useRef(null);return e.createElement("div",{ref:g,className:`${s} block overflow-y-auto p-4 [--scroll-pad-bottom:var(--space-4)] [--scroll-pad-x:var(--space-4)]`},e.createElement(ee,{size:"sm",tone:"secondary",className:"mb-4"},"A page section above the chat, in the same scroller."),e.createElement(a,{...t,scrollContainer:g,composer:e.createElement(o,null)},e.createElement(i,null)))}},h={parameters:{pageLevel:!0},render:t=>e.createElement(a,{...t,scrollContainer:"page",composer:e.createElement(o,null),className:"min-h-dvh"},e.createElement(i,{now:se}))},Lt=["Default","Empty","StickToBottom","DensityByContainer","CustomDock","ParentScroller","PageScroll"];var C,f,E,w,S;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: args => <div className={frame}>
      <ChatLayout {...args} composer={<Composer />}>
        <Conversation />
      </ChatLayout>
    </div>
}`,...(E=(f=m.parameters)==null?void 0:f.docs)==null?void 0:E.source},description:{story:"A conversation with history, in a 40rem-tall box. It opens on the latest message.",...(S=(w=m.parameters)==null?void 0:w.docs)==null?void 0:S.description}}};var b,x,L,N,k;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <div className={frame}>
      <ChatLayout {...args} empty composer={<Composer />} emptyState={<EmptyState icon={<Sparkle weight="duotone" />} title="Ask the DSA tutor" titleAs="h2" description="Paste your code or describe the bug." />}>
        <ChatMessageList aria-label="Conversation with Scaler Tutor" />
      </ChatLayout>
    </div>
}`,...(L=(x=l.parameters)==null?void 0:x.docs)==null?void 0:L.source},description:{story:"No messages yet: `emptyState` is centred in the message area. The (empty) list stays rendered\nbeside it, so it is already a live region when the first message arrives.",...(k=(N=l.parameters)==null?void 0:N.docs)==null?void 0:k.description}}};var T,A,D,I,M;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => {
    const [messages, setMessages] = React.useState<string[]>(() => Array.from({
      length: 20
    }, (_, i) => LINES[i % LINES.length] as string));
    const [running, setRunning] = React.useState(true);
    React.useEffect(() => {
      if (!running) return undefined;
      const t = window.setInterval(() => {
        setMessages(m => [...m, LINES[m.length % LINES.length] as string]);
      }, 1500);
      return () => window.clearInterval(t);
    }, [running]);
    return <div className="grid gap-3">
        <div>
          <Button variant="secondary" size="sm" onClick={() => setRunning(r => !r)}>
            {running ? 'Pause' : 'Resume'} messages
          </Button>
        </div>
        <div className={frame}>
          <ChatLayout {...args} composer={<Composer />}>
            <ChatMessageList aria-label="Conversation with Scaler Tutor">
              {messages.map((text, i) =>
            // Every fourth one from a mentor, so the stream is not one long run.
            <ChatMessage key={i} from={i % 4 === 3 ? 'other' : 'assistant'} name={i % 4 === 3 ? 'Priya · Mentor' : undefined}>
                  {i + 1}. {text}
                </ChatMessage>)}
            </ChatMessageList>
          </ChatLayout>
        </div>
      </div>;
  }
}`,...(D=(A=c.parameters)==null?void 0:A.docs)==null?void 0:D.source},description:{story:`A message arrives every 1.5s. At the end, you follow them. Scroll up: nothing moves you, and the
button counts what arrives ("Scroll to latest message, 3 new"). Press it, or scroll back down,
to follow again.`,...(M=(I=c.parameters)==null?void 0:I.docs)==null?void 0:M.description}}};var R,P,B,z,$;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-wrap gap-6">
      <div className={\`\${frame} w-[22rem] max-w-full\`}>
        <ChatLayout composer={<Composer />}>
          <Conversation />
        </ChatLayout>
      </div>
      <div className={\`\${frame} w-[48rem] max-w-full\`}>
        <ChatLayout composer={<Composer />}>
          <Conversation />
        </ChatLayout>
      </div>
    </div>
}`,...(B=(P=p.parameters)==null?void 0:P.docs)==null?void 0:B.source},description:{story:`Density follows the layout's own width, not the viewport: 16px padding under 36rem (left, a side
panel), 24px from there (right).`,...($=(z=p.parameters)==null?void 0:z.docs)==null?void 0:$.description}}};var O,_,W,H,j;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: args => <div className={frame}>
      <ChatLayout {...args}>
        <Conversation />
        <ChatLayoutDock>
          <Composer />
          <Text size="xs" tone="secondary" className="text-center">
            The tutor can be wrong. Check its answers against the lecture notes.
          </Text>
        </ChatLayoutDock>
      </ChatLayout>
    </div>
}`,...(W=(_=d.parameters)==null?void 0:_.docs)==null?void 0:W.source},description:{story:"`ChatLayoutDock` among the children instead of `composer`, for a dock with more in it: here a\ndisclaimer under the composer.",...(j=(H=d.parameters)==null?void 0:H.docs)==null?void 0:j.description}}};var F,K,q,G,J;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: args => {
    const scroller = React.useRef<HTMLDivElement>(null);
    return <div ref={scroller} className={\`\${frame} block overflow-y-auto p-4 [--scroll-pad-bottom:var(--space-4)] [--scroll-pad-x:var(--space-4)]\`}>
        <Text size="sm" tone="secondary" className="mb-4">
          A page section above the chat, in the same scroller.
        </Text>
        <ChatLayout {...args} scrollContainer={scroller} composer={<Composer />}>
          <Conversation />
        </ChatLayout>
      </div>;
  }
}`,...(q=(K=u.parameters)==null?void 0:K.docs)==null?void 0:q.source},description:{story:"`scrollContainer={ref}`: a parent element scrolls, here one padded 16px that declares the\nscroll-pad contract (`--scroll-pad-x` / `--scroll-pad-bottom`), so the dock still meets its\nvisible edges.",...(J=(G=u.parameters)==null?void 0:G.docs)==null?void 0:J.description}}};var Q,U,V,X,Y;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  parameters: {
    pageLevel: true
  },
  render: args => <ChatLayout {...args} scrollContainer="page" composer={<Composer />} className="min-h-dvh">
      <Conversation now={NOW} />
    </ChatLayout>
}`,...(V=(U=h.parameters)==null?void 0:U.docs)==null?void 0:V.source},description:{story:'`scrollContainer="page"`: the document scrolls, and the dock sticks to the bottom of the viewport.',...(Y=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};export{d as CustomDock,m as Default,p as DensityByContainer,l as Empty,h as PageScroll,u as ParentScroller,c as StickToBottom,Lt as __namedExportsOrder,xt as default};
