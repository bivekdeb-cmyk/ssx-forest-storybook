import{r as e}from"./iframe-DXbzFobU.js";import{T as a}from"./Timestamp-BNG3uWrL.js";import{R as p,S as n,a as z}from"./story-layout-Dyssaz6G.js";import{T as c}from"./Text-BF6xVqE8.js";import{S as N}from"./StatusDot-DIG72mJ0.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";const F=["absolute","relative","both","date"],I=["default","primary","warning","danger"],B=()=>new Date(Date.now()-2*3600*1e3),q={title:"Molecules/Timestamp",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A moment in time in the form the reader needs, always in a `<time dateTime>`, with tabular figures.","Relative for recency in a feed; absolute for anything auditable. Never relative alone on a record","someone may have to quote back.","","**SSR.** The server (and the client’s first render) print the absolute text; the relative text","replaces it after mount, so hydration never mismatches. Pass `now` (e.g. the request time) to render","relative on the server too. `en-IN` + `Asia/Kolkata` by default, so a UTC server and an IST browser","agree. Relative text ticks (30s under an hour, 60s under a day) unless `live={false}`."].join(`
`)}}},args:{date:"2026-03-04T23:42:00+05:30",format:"absolute",tone:"default",locale:"en-IN",timeZone:"Asia/Kolkata",live:!0},argTypes:{date:{control:"text",description:"ISO string with an offset, a Date, or epoch ms."},format:{control:"select",options:F},tone:{control:"select",options:I},locale:{control:"text"},timeZone:{control:"select",options:["Asia/Kolkata","UTC","America/New_York"]},live:{control:"boolean"},now:{control:!1},className:{control:"text"},children:{control:"text",description:"Replaces the visible text."}}},s={},r={parameters:{controls:{disable:!0}},render:()=>{const t=B();return e.createElement(p,{align:"start"},e.createElement(n,{label:"absolute"},e.createElement(a,{date:t})),e.createElement(n,{label:"relative"},e.createElement(a,{date:t,format:"relative"})),e.createElement(n,{label:"relative + absolute (preferred)"},e.createElement(a,{date:t,format:"both"})),e.createElement(n,{label:"date only"},e.createElement(a,{date:t,format:"date"})))}},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(p,{align:"start"},e.createElement(n,{label:"due — comfortable"},e.createElement("span",null,e.createElement(c,{as:"span",size:"sm",tone:"secondary"},"Due"," "),e.createElement(a,{date:"2026-03-31T23:59:00+05:30"}))),e.createElement(n,{label:"due — soon · tone=warning"},e.createElement("span",null,e.createElement(c,{as:"span",size:"sm",tone:"secondary"},"Due in"," "),e.createElement(a,{date:"2026-03-06T23:59:00+05:30",tone:"warning"},"6 hours · 6 Mar 2026, 11:59 PM"))),e.createElement(n,{label:"overdue · tone=danger"},e.createElement("span",null,e.createElement(c,{as:"span",size:"sm",tone:"secondary"},"Overdue by"," "),e.createElement(a,{date:"2026-02-28T23:59:00+05:30",tone:"danger"},"4 days · 28 Feb 2026, 11:59 PM"))))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(z,{gap:0},[{dot:"success",label:"Data Structures & Algorithms — Week 6",date:"2026-03-04T23:42:00+05:30",text:"Submitted 4 Mar 2026, 11:42 PM",tone:"default"},{dot:"danger",label:"Operating Systems — Lab 3",date:"2026-02-28T23:59:00+05:30",text:"Overdue since 28 Feb 2026, 11:59 PM",tone:"danger"}].map(t=>e.createElement("div",{key:t.label,style:{display:"flex",alignItems:"center",gap:"var(--space-3)",padding:"var(--space-3) 0",borderBottom:"1px solid var(--border-decorative)",maxWidth:720}},e.createElement(N,{tone:t.dot}),e.createElement(c,{as:"span",size:"sm",style:{flex:1}},t.label),e.createElement(a,{date:t.date,tone:t.tone},t.text))))},o={parameters:{controls:{disable:!0}},render:()=>{const t=B();return e.createElement(z,{gap:12},I.map(d=>e.createElement(p,{key:d},F.map(i=>e.createElement(n,{key:i,label:`${d} · ${i}`},e.createElement(a,{date:t,format:i,tone:d}))))))}},U=["Playground","Forms","Deadlines","InContext","Matrix"];var u,b,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(g=(b=s.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var T,S,x,f,v;r.parameters={...r.parameters,docs:{...(T=r.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const moment = twoHoursAgo();
    return <Row align="start">
        <Spec label="absolute">
          <Timestamp date={moment} />
        </Spec>
        <Spec label="relative">
          <Timestamp date={moment} format="relative" />
        </Spec>
        <Spec label="relative + absolute (preferred)">
          <Timestamp date={moment} format="both" />
        </Spec>
        <Spec label="date only">
          <Timestamp date={moment} format="date" />
        </Spec>
      </Row>;
  }
}`,...(x=(S=r.parameters)==null?void 0:S.docs)==null?void 0:x.source},description:{story:"The HTML's `#timestamp` section.",...(v=(f=r.parameters)==null?void 0:f.docs)==null?void 0:v.description}}};var y,E,h;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row align="start">
      <Spec label="due — comfortable">
        <span>
          <Text as="span" size="sm" tone="secondary">
            Due{' '}
          </Text>
          <Timestamp date="2026-03-31T23:59:00+05:30" />
        </span>
      </Spec>
      <Spec label="due — soon · tone=warning">
        <span>
          <Text as="span" size="sm" tone="secondary">
            Due in{' '}
          </Text>
          <Timestamp date="2026-03-06T23:59:00+05:30" tone="warning">
            6 hours · 6 Mar 2026, 11:59 PM
          </Timestamp>
        </span>
      </Spec>
      <Spec label="overdue · tone=danger">
        <span>
          <Text as="span" size="sm" tone="secondary">
            Overdue by{' '}
          </Text>
          <Timestamp date="2026-02-28T23:59:00+05:30" tone="danger">
            4 days · 28 Feb 2026, 11:59 PM
          </Timestamp>
        </span>
      </Spec>
    </Row>
}`,...(h=(E=l.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var w,k,M;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={0}>
      {[{
      dot: 'success' as const,
      label: 'Data Structures & Algorithms — Week 6',
      date: '2026-03-04T23:42:00+05:30',
      text: 'Submitted 4 Mar 2026, 11:42 PM',
      tone: 'default' as const
    }, {
      dot: 'danger' as const,
      label: 'Operating Systems — Lab 3',
      date: '2026-02-28T23:59:00+05:30',
      text: 'Overdue since 28 Feb 2026, 11:59 PM',
      tone: 'danger' as const
    }].map(row => <div key={row.label} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3) 0',
      borderBottom: '1px solid var(--border-decorative)',
      maxWidth: 720
    }}>
          <StatusDot tone={row.dot} />
          <Text as="span" size="sm" style={{
        flex: 1
      }}>
            {row.label}
          </Text>
          <Timestamp date={row.date} tone={row.tone}>
            {row.text}
          </Timestamp>
        </div>)}
    </Stack>
}`,...(M=(k=m.parameters)==null?void 0:k.docs)==null?void 0:M.source}}};var D,R,A,O,P;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const moment = twoHoursAgo();
    return <Stack gap={12}>
        {TONES.map(tone => <Row key={tone}>
            {FORMATS.map(format => <Spec key={format} label={\`\${tone} · \${format}\`}>
                <Timestamp date={moment} format={format} tone={tone} />
              </Spec>)}
          </Row>)}
      </Stack>;
  }
}`,...(A=(R=o.parameters)==null?void 0:R.docs)==null?void 0:A.source},description:{story:"Every tone and format, for the brand × theme review.",...(P=(O=o.parameters)==null?void 0:O.docs)==null?void 0:P.description}}};export{l as Deadlines,r as Forms,m as InContext,o as Matrix,s as Playground,U as __namedExportsOrder,q as default};
