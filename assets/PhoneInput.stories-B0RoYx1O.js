import{r as e}from"./iframe-DXbzFobU.js";import{P as a}from"./PhoneInput-B9fk73le.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./Select-36tuMolq.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-PSDHuchY.js";import"./index-Df4SqoBz.js";import"./index-BGvnaNgq.js";import"./index-BtJw9XcP.js";import"./index-DNOizJem.js";import"./index-DpMICyTS.js";import"./index-CNnu-d54.js";import"./index-hXZ0xJ5K.js";import"./index-BrxRfeP6.js";import"./Combination-oqio8wj7.js";import"./index-M2RG5F6j.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./index-B6xCJ3On.js";import"./scale.generated-CBk-dfEc.js";const Fe={title:"Atoms/PhoneInput",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["A mobile number and its dial code captured as **one** value (E.164, `+919845021174`),","through `value` / `onValueChange`. With `name`, a hidden input submits the E.164 string.","","The country picker **is** the Select atom (same trigger, listbox, check column, keyboard and",'type-ahead) sitting with a `type="tel"` field inside one bordered group: hover, focus and',"invalid are states of the group. India is the default country.","","The number groups itself from the country’s mask as you type (caret held on its digit);",'switching country re-groups rather than clears; a leading "+" parses the dial code and moves','the selector (type `+971501234567`). `flag="auto"` probes for flag-emoji support and falls',"back to an ISO chip (Windows has no flag glyphs); the trigger is named in words either way."].join(`
`)}}},args:{"aria-label":"Guardian mobile",size:"md",flag:"auto",defaultCountry:"IN"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},flag:{control:"inline-radio",options:["auto","emoji","iso"]},defaultCountry:{control:"select",options:["IN","US","AE","SG","GB","AU"]},disabled:{control:"boolean"},readOnly:{control:"boolean"},"aria-invalid":{control:"boolean",name:"aria-invalid"}},decorators:[t=>e.createElement("div",{style:{maxWidth:360}},e.createElement(t,null))]},b=({children:t})=>e.createElement("div",{style:{display:"grid",gap:28,gridTemplateColumns:"repeat(auto-fill, minmax(min(300px, 100%), 1fr))",width:"min(1100px, 90vw)",alignItems:"start"}},t),i=({tag:t,label:n,htmlFor:l,children:r})=>e.createElement("div",{style:{display:"grid",gap:8,alignContent:"start"}},e.createElement("span",{style:{font:"600 11px/1 var(--font-family-mono)",color:"var(--content-secondary)",textTransform:"uppercase"}},t),e.createElement("label",{htmlFor:l,style:{font:"var(--font-weight-semibold) var(--font-size-sm)/1.4 var(--font-family-sans)"}},n),r);function o({id:t,label:n,tag:l,...r}){const[g,Y]=e.useState(r.defaultValue??"");return e.createElement(i,{tag:l,label:n,htmlFor:t},e.createElement(a,{id:t,"aria-describedby":`${t}-help`,...r,onValueChange:Z=>Y(Z)}),e.createElement("p",{id:`${t}-help`,className:"text-sm text-content-secondary"},"Saved as ",e.createElement("span",{className:"tabular-nums"},g||"—")))}const s={render:t=>e.createElement(a,{key:`${t.defaultCountry}-${t.defaultValue}`,...t})},d={parameters:{controls:{disable:!0}},decorators:[t=>e.createElement(t,null)],render:()=>e.createElement(b,null,e.createElement(o,{tag:"rest · empty",label:"Guardian mobile *",id:"ph-rest"}),e.createElement(o,{tag:"filled · grouped as you type",label:"Guardian mobile *",id:"ph-fill",defaultValue:"+919845021174"}),e.createElement(i,{tag:"disabled",label:"Guardian mobile",htmlFor:"ph-dis"},e.createElement(a,{id:"ph-dis",defaultValue:"+919845021174",disabled:!0})),e.createElement(i,{tag:"read-only",label:"Guardian mobile",htmlFor:"ph-ro"},e.createElement(a,{id:"ph-ro",defaultValue:"+919845021174",readOnly:!0})),e.createElement(i,{tag:"invalid · aria-invalid + error",label:"Guardian mobile *",htmlFor:"ph-inv"},e.createElement(a,{id:"ph-inv",defaultValue:"+9198450","aria-invalid":!0,"aria-describedby":"ph-inv-err"}),e.createElement("p",{id:"ph-inv-err",className:"text-sm text-danger-content"},"Enter all 10 digits of the mobile number.")))},u={parameters:{controls:{disable:!0}},decorators:[t=>e.createElement(t,null)],render:()=>e.createElement(b,null,e.createElement(o,{tag:"United States · +1",label:"Guardian mobile",id:"ph-us",defaultValue:"+14155550132"}),e.createElement(o,{tag:"United Arab Emirates · +971",label:"Guardian mobile",id:"ph-ae",defaultValue:"+971501234567"}),e.createElement(o,{tag:"United Kingdom · +44",label:"Guardian mobile",id:"ph-gb",defaultValue:"+447700900461"}),e.createElement(o,{tag:"Singapore · +65",label:"Guardian mobile",id:"ph-sg",defaultValue:"+6591234567"}),e.createElement(o,{tag:"Australia · +61",label:"Guardian mobile",id:"ph-au",defaultValue:"+61412345678"}))},c={parameters:{controls:{disable:!0}},decorators:[t=>e.createElement(t,null)],render:()=>e.createElement(b,null,e.createElement(i,{tag:"flag emoji (pinned)",label:"Guardian mobile",htmlFor:"ph-flag-a"},e.createElement(a,{id:"ph-flag-a",flag:"emoji",defaultValue:"+971501234567"})),e.createElement(i,{tag:"ISO chip (pinned) · Windows fallback",label:"Guardian mobile (overseas)",htmlFor:"ph-flag-b"},e.createElement(a,{id:"ph-flag-b",flag:"iso",defaultValue:"+971501234567"})))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{display:"grid",gap:16}},["sm","md","lg"].map(t=>e.createElement(a,{key:t,"aria-label":`Guardian mobile, ${t}`,size:t,defaultValue:"+919845021174"})))},p={parameters:{controls:{disable:!0},a11y:{test:"off"}},render:()=>{const t=()=>{const n=e.useRef(null);return e.useEffect(()=>{var r;const l=(r=n.current)==null?void 0:r.querySelector("[data-slot=phone-input-country]");l==null||l.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0}))},[]),e.createElement("div",{ref:n,style:{minHeight:360}},e.createElement(a,{"aria-label":"Guardian mobile",defaultValue:"+919845021174"}))};return e.createElement(t,null)}},h={parameters:{controls:{disable:!0}},decorators:[t=>e.createElement(t,null)],render:()=>{const t=()=>{const[n,l]=e.useState("+6591234567"),[r,g]=e.useState("SG");return e.createElement(b,null,e.createElement(i,{tag:`controlled · ${n||"''"} · ${r}`,label:"Guardian mobile",htmlFor:"ph-ctl"},e.createElement(a,{id:"ph-ctl",value:n,onValueChange:l,country:r,onCountryChange:g})),e.createElement(o,{tag:"uncontrolled · defaultCountry GB",label:"Guardian mobile",id:"ph-unc",defaultCountry:"GB"}))};return e.createElement(t,null)}},Ie=["Playground","States","GroupingFollowsTheCountry","FlagFallback","Sizes","CountryListOpen","ControlledAndUncontrolled"];var f,y,E,v,S;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:"{\n  // `defaultCountry` and `defaultValue` seed PhoneInput's uncontrolled state\n  // only at mount (via `useControllableState`'s `defaultProp`), so Controls\n  // changing them after the fact does nothing without a remount. `value` and\n  // `country` are the fully-controlled props and already update live.\n  render: args => <PhoneInput key={`${args.defaultCountry}-${args.defaultValue}`} {...args} />\n}",...(E=(y=s.parameters)==null?void 0:y.docs)==null?void 0:E.source},description:{story:"Every prop, live.",...(S=(v=s.parameters)==null?void 0:v.docs)==null?void 0:S.description}}};var G,V,C,x,w;d.parameters={...d.parameters,docs:{...(G=d.parameters)==null?void 0:G.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <Grid>
      <WithReadout tag="rest · empty" label="Guardian mobile *" id="ph-rest" />
      <WithReadout tag="filled · grouped as you type" label="Guardian mobile *" id="ph-fill" defaultValue="+919845021174" />
      <Spec tag="disabled" label="Guardian mobile" htmlFor="ph-dis">
        <PhoneInput id="ph-dis" defaultValue="+919845021174" disabled />
      </Spec>
      <Spec tag="read-only" label="Guardian mobile" htmlFor="ph-ro">
        <PhoneInput id="ph-ro" defaultValue="+919845021174" readOnly />
      </Spec>
      <Spec tag="invalid · aria-invalid + error" label="Guardian mobile *" htmlFor="ph-inv">
        <PhoneInput id="ph-inv" defaultValue="+9198450" aria-invalid aria-describedby="ph-inv-err" />
        <p id="ph-inv-err" className="text-sm text-danger-content">
          Enter all 10 digits of the mobile number.
        </p>
      </Spec>
    </Grid>
}`,...(C=(V=d.parameters)==null?void 0:V.docs)==null?void 0:C.source},description:{story:"Rest, filled, disabled, read-only, invalid. Hover and focus-within are live on the whole group.",...(w=(x=d.parameters)==null?void 0:x.docs)==null?void 0:w.description}}};var F,I,k,B,P;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <Grid>
      <WithReadout tag="United States · +1" label="Guardian mobile" id="ph-us" defaultValue="+14155550132" />
      <WithReadout tag="United Arab Emirates · +971" label="Guardian mobile" id="ph-ae" defaultValue="+971501234567" />
      <WithReadout tag="United Kingdom · +44" label="Guardian mobile" id="ph-gb" defaultValue="+447700900461" />
      <WithReadout tag="Singapore · +65" label="Guardian mobile" id="ph-sg" defaultValue="+6591234567" />
      <WithReadout tag="Australia · +61" label="Guardian mobile" id="ph-au" defaultValue="+61412345678" />
    </Grid>
}`,...(k=(I=u.parameters)==null?void 0:I.docs)==null?void 0:k.source},description:{story:"The mask follows the country: US, UAE, UK, Singapore, Australia.",...(P=(B=u.parameters)==null?void 0:B.docs)==null?void 0:P.description}}};var R,W,O,U,A;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => <Grid>
      <Spec tag="flag emoji (pinned)" label="Guardian mobile" htmlFor="ph-flag-a">
        <PhoneInput id="ph-flag-a" flag="emoji" defaultValue="+971501234567" />
      </Spec>
      <Spec tag="ISO chip (pinned) · Windows fallback" label="Guardian mobile (overseas)" htmlFor="ph-flag-b">
        <PhoneInput id="ph-flag-b" flag="iso" defaultValue="+971501234567" />
      </Spec>
    </Grid>
}`,...(O=(W=c.parameters)==null?void 0:W.docs)==null?void 0:O.source},description:{story:"Flags are decoration: emoji where the platform has them, the ISO chip (what Windows sees) pinned on the right.",...(A=(U=c.parameters)==null?void 0:U.docs)==null?void 0:A.description}}};var $,T,j,z,N;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>
      {(['sm', 'md', 'lg'] as const).map(size => <PhoneInput key={size} aria-label={\`Guardian mobile, \${size}\`} size={size} defaultValue="+919845021174" />)}
    </div>
}`,...(j=(T=m.parameters)==null?void 0:T.docs)==null?void 0:j.source},description:{story:"32 / 40 / 48px.",...(N=(z=m.parameters)==null?void 0:z.docs)==null?void 0:N.description}}};var H,K,D,L,q;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    a11y: {
      test: 'off'
    }
  },
  render: () => {
    const Open = () => {
      const ref = React.useRef<HTMLDivElement>(null);
      React.useEffect(() => {
        const trigger = ref.current?.querySelector<HTMLButtonElement>('[data-slot=phone-input-country]');
        trigger?.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Enter',
          bubbles: true
        }));
      }, []);
      return <div ref={ref} style={{
        minHeight: 360
      }}>
          <PhoneInput aria-label="Guardian mobile" defaultValue="+919845021174" />
        </div>;
    };
    return <Open />;
  }
}`,...(D=(K=p.parameters)==null?void 0:K.docs)==null?void 0:D.source},description:{story:"The country list, held open: the Select listbox with flag, name and trailing dial code.",...(q=(L=p.parameters)==null?void 0:L.docs)==null?void 0:q.description}}};var M,_,J,Q,X;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Story />],
  render: () => {
    const Demo = () => {
      const [value, setValue] = React.useState('+6591234567');
      const [country, setCountry] = React.useState('SG');
      return <Grid>
          <Spec tag={\`controlled · \${value || "''"} · \${country}\`} label="Guardian mobile" htmlFor="ph-ctl">
            <PhoneInput id="ph-ctl" value={value} onValueChange={setValue} country={country} onCountryChange={setCountry} />
          </Spec>
          <WithReadout tag="uncontrolled · defaultCountry GB" label="Guardian mobile" id="ph-unc" defaultCountry="GB" />
        </Grid>;
    };
    return <Demo />;
  }
}`,...(J=(_=h.parameters)==null?void 0:_.docs)==null?void 0:J.source},description:{story:"Controlled E.164 value and country, beside uncontrolled.",...(X=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};export{h as ControlledAndUncontrolled,p as CountryListOpen,c as FlagFallback,u as GroupingFollowsTheCountry,s as Playground,m as Sizes,d as States,Ie as __namedExportsOrder,Fe as default};
