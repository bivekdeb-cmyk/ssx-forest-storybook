import{r as e}from"./iframe-DXbzFobU.js";import{T as N,e as o,C as L,a as m}from"./ChatReasoning-BAZM7Qqu.js";import{A as I,a as O}from"./conversation-IYbfBVB2.js";import{T as z}from"./Text-BF6xVqE8.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./status-glyphs-Bi4kjvXA.js";import"./Avatar-DlQJZQDM.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-BrxRfeP6.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-DNOizJem.js";import"./avatar-variants-DBYMeDQ2.js";import"./StatusDot-DIG72mJ0.js";import"./Logo-DGHzMDQF.js";import"./Spinner-CMYmeqP6.js";import"./Timestamp-BNG3uWrL.js";import"./Button-lBOCrm8L.js";import"./CopyButton-C04sUVIk.js";import"./IconButton-BV-lyKSZ.js";import"./ToggleButtonGroup-Cn21U2F1.js";import"./index-DRhsDqr5.js";import"./index-CI2-t_Le.js";import"./index-Df4SqoBz.js";import"./index-BGvnaNgq.js";import"./index-M2RG5F6j.js";import"./index-gHuZECcj.js";import"./index-DpMICyTS.js";import"./index-p7OWzCq2.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-scroll-edges-BO6rCJXT.js";import"./Chip-CNXO2Nb_.js";import"./ToggleButton-CRht984f.js";import"./ButtonGroup-CLsvz7lz.js";import"./Menu-Cp-IUcqN.js";import"./index-CNnu-d54.js";import"./Combination-oqio8wj7.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./scale.generated-CBk-dfEc.js";import"./Kbd-CRDoznV_.js";import"./Divider-Be0gdJGf.js";import"./index-CRgv3NI2.js";import"./Code-Cdy01-zo.js";const De={title:"AI/ThinkingIndicator",component:N,tags:["autodocs"],parameters:{docs:{description:{component:['The assistant is working: the brand monogram drawing itself beside "Thinking…", with a band of',"the primary ink crossing the secondary ink of the words (never below the secondary contrast).","Static under reduced motion. Announced once through the package's shared polite live region; the","element itself is not a live region.","",'`ChatReasoning` is the collapsed "Thought for 12s" disclosure that holds the reasoning, in the',"secondary ink. Collapsed by default; `thinking` shows the shimmer in its header while it streams."].join(`
`)}}},args:{label:"Thinking…",shimmer:!0,showSpinner:!0}},a={},r={args:{label:"Reading your submission…"}},s={args:{shimmer:!1}},t={render:A=>{const[i,M]=e.useState(!1);return e.createElement("div",{className:"flex flex-col gap-4"},e.createElement("button",{type:"button",className:"self-start type-caption text-content-link underline",onClick:()=>M(D=>!D)},i?"Show thinking":"Show answer"),e.createElement(L,{"aria-label":"Conversation with Scaler Tutor"},e.createElement(m,{from:"user"},"Why does my binary search time out on hidden test 7?"),i?e.createElement(m,{from:"assistant",name:"Scaler Tutor",actions:e.createElement(I,null)},e.createElement(o,{duration:12,className:"mb-3"},"The student uses hi = len(arr) with lo <= hi. That mixes a half-open range with a closed-range loop, so the last pass reads past the end and mid stops moving when the target is larger than every element."),e.createElement(O,null)):e.createElement(N,{...A})))}},n={render:()=>e.createElement("div",{className:"flex flex-col gap-6"},e.createElement(o,{duration:12},"Each pass removes half of the remaining range, so the number of passes is the number of times n can be halved before it reaches 1."),e.createElement(o,{duration:74,defaultOpen:!0},e.createElement(z,{size:"sm",tone:"secondary"},"Each pass removes half of the remaining range, so the number of passes is the number of times n can be halved before it reaches 1: log2(n), rounded up.")),e.createElement(o,{thinking:!0},"Checking the loop invariant…"))},Le=["Default","CustomLabel","NoShimmer","ThinkingThenReasoning","Reasoning"];var h,c,l;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(l=(c=a.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var p,d,g;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: 'Reading your submission…'
  }
}`,...(g=(d=r.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var u,f,b;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    shimmer: false
  }
}`,...(b=(f=s.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var w,C,v,T,k;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => {
    const [done, setDone] = React.useState(false);
    return <div className="flex flex-col gap-4">
        <button type="button" className="self-start type-caption text-content-link underline" onClick={() => setDone(d => !d)}>
          {done ? 'Show thinking' : 'Show answer'}
        </button>
        <ChatMessageList aria-label="Conversation with Scaler Tutor">
          <ChatMessage from="user">Why does my binary search time out on hidden test 7?</ChatMessage>
          {done ? <ChatMessage from="assistant" name="Scaler Tutor" actions={<AnswerActions />}>
              <ChatReasoning duration={12} className="mb-3">
                The student uses hi = len(arr) with lo &lt;= hi. That mixes a half-open range with a
                closed-range loop, so the last pass reads past the end and mid stops moving when the
                target is larger than every element.
              </ChatReasoning>
              <Answer />
            </ChatMessage> : <ThinkingIndicator {...args} />}
        </ChatMessageList>
      </div>;
  }
}`,...(v=(C=t.parameters)==null?void 0:C.docs)==null?void 0:v.source},description:{story:"Thinking, then the answer with its reasoning folded above it.",...(k=(T=t.parameters)==null?void 0:T.docs)==null?void 0:k.description}}};var y,E,S,x,R;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-6">
      <ChatReasoning duration={12}>
        Each pass removes half of the remaining range, so the number of passes is the number of
        times n can be halved before it reaches 1.
      </ChatReasoning>
      <ChatReasoning duration={74} defaultOpen>
        <Text size="sm" tone="secondary">
          Each pass removes half of the remaining range, so the number of passes is the number of
          times n can be halved before it reaches 1: log2(n), rounded up.
        </Text>
      </ChatReasoning>
      <ChatReasoning thinking>Checking the loop invariant…</ChatReasoning>
    </div>
}`,...(S=(E=n.parameters)==null?void 0:E.docs)==null?void 0:S.source},description:{story:"The disclosure alone: collapsed (default), open, and still streaming.",...(R=(x=n.parameters)==null?void 0:x.docs)==null?void 0:R.description}}};export{r as CustomLabel,a as Default,s as NoShimmer,n as Reasoning,t as ThinkingThenReasoning,Le as __namedExportsOrder,De as default};
