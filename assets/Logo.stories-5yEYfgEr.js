import{r as e}from"./iframe-DXbzFobU.js";import{L as g,a as r}from"./Logo-DGHzMDQF.js";import{a as t,S as h,R as u,L as f}from"./story-layout-Dyssaz6G.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./Spinner-CMYmeqP6.js";const b=["sst","ssb"],k=["light","dark"],Q={sst:"SST — Scaler School of Technology",ssb:"SSB — Scaler School of Business"},v=({brand:a,mode:o,children:n,label:s})=>e.createElement("div",{"data-brand":a,"data-theme":o,style:{background:"var(--surface-page)",color:"var(--content-primary)",border:"1px solid var(--border-decorative)",borderRadius:"var(--radius-lg)",padding:"var(--space-5)",display:"flex",flexDirection:"column",gap:"var(--space-3)",minWidth:"min(220px, 100%)"}},s?e.createElement(f,null,s):null,e.createElement("div",{style:{display:"flex",alignItems:"center",gap:"var(--space-5)",flexWrap:"wrap"}},n)),re={title:"Brand/Logo",component:r,subcomponents:{LogoLoader:g},tags:["autodocs"],parameters:{docs:{description:{component:["The SST and SSB logos, inline SVG generated from the approved artwork in `assets/{sst,ssb}/logos`","(`npm run sync:logos`). Use it for every Scaler logo: the TopNav brand renders it by default, and","the Spinner traces the same monogram. Partner and employer logos are images, not this.","","- **brand** `auto` (default) follows the nearest `data-brand`; pin `sst` / `ssb` when the page is","  about the other school.","- **variant** `full` is the combination mark; `monogram` the mark alone.","- **tone** `color` is the artwork's colours; `mono` is one colour, in `currentColor`.","- **surface** `auto` (default) follows `data-theme`, or the OS when nothing pins it — the same rule","  as the tokens: Color / Mono on light, Inverse Color / Inverse Mono on dark. Pin `dark` for a surface","  that is dark in both modes (brand-filled, a photo, a dark footer), `light` for a white card in a","  dark page. `surface-inverse` flips with the theme, so pin against the colour it has, not its name.","- **size** `sm` 24px, `md` 32px, `lg` 40px (the artwork's own height). A `className` height replaces","  it; the width always follows the artwork.",'- **label** / **decorative**: named "Scaler School of Technology" / "…Business" by default.',"","`auto` needs no JavaScript: brand.css sets the logo colours as custom properties under the tokens'","own selectors, and they inherit, so the nearest ancestor decides. Flip the toolbar to see it.","","**Usage.** No clear-space or minimum-size rule is specified anywhere in this repository (`docs/`,","`assets/`); ask the brand team before publishing one. What the system does fix: the monogram is","traced as a loader only at 24px and up (below that, the solid silhouette inks in), and there is no","stacked lockup — only the horizontal combination mark and the monogram exist. SSB's Inverse Color","artwork is all white (it drops the green), while SST's keeps the blue glyph; both are drawn as supplied."].join(`
`)}}},args:{brand:"auto",variant:"full",tone:"color",surface:"auto",size:"md",decorative:!1},argTypes:{brand:{control:"select",options:["auto","sst","ssb"]},variant:{control:"inline-radio",options:["full","monogram"]},tone:{control:"inline-radio",options:["color","mono"]},surface:{control:"inline-radio",options:["auto","light","dark"]},size:{control:"inline-radio",options:["sm","md","lg"]},label:{control:"text"},decorative:{control:"boolean"},className:{control:"text"}}},l={},i={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{gap:32},b.map(a=>e.createElement(t,{key:a,gap:12},e.createElement(f,null,Q[a]),e.createElement(u,{align:"start"},k.map(o=>e.createElement(v,{key:o,brand:a,mode:o,label:`${o} surface · surface="${o}"`},e.createElement(t,{gap:16},["color","mono"].map(n=>e.createElement("div",{key:n,style:{display:"flex",alignItems:"center",gap:24}},e.createElement(r,{brand:a,tone:n,surface:o,size:"lg"}),e.createElement(r,{brand:a,tone:n,surface:o,variant:"monogram",size:"lg"}),e.createElement(f,null,n))))))))))},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{gap:24},e.createElement(h,{label:"following the toolbar — <Logo />, variant monogram, tone mono"},e.createElement("div",{style:{display:"flex",alignItems:"center",gap:24,flexWrap:"wrap"}},e.createElement(r,{size:"lg"}),e.createElement(r,{size:"lg",variant:"monogram"}),e.createElement(r,{size:"lg",tone:"mono"}),e.createElement(r,{size:"lg",variant:"monogram",tone:"mono"}))),e.createElement(u,{align:"start"},b.flatMap(a=>k.map(o=>e.createElement(v,{key:`${a}-${o}`,brand:a,mode:o,label:`data-brand="${a}" data-theme="${o}"`},e.createElement(r,null),e.createElement(r,{variant:"monogram"}),e.createElement(r,{tone:"mono",variant:"monogram"}))))))},d={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,null,["full","monogram"].map(a=>e.createElement(u,{key:a},["sm","md","lg"].map(o=>e.createElement(h,{key:o,label:`${a} · ${o} — ${{sm:24,md:32,lg:40}[o]}px`},e.createElement(r,{variant:a,size:o}))),e.createElement(h,{label:`${a} · className="h-control-xs" (TopNav)`},e.createElement(r,{variant:a,className:"h-control-xs"})))))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{gap:24},e.createElement(h,{label:"following the toolbar — <LogoLoader />, sm · md · lg · xl"},e.createElement("div",{style:{display:"flex",alignItems:"center",gap:24}},["sm","md","lg","xl"].map(a=>e.createElement(g,{key:a,size:a})))),e.createElement(u,{align:"start"},b.flatMap(a=>k.map(o=>e.createElement(v,{key:`${a}-${o}`,brand:a,mode:o,label:`${a} · ${o}`},e.createElement(t,{gap:16},["color","mono"].map(n=>e.createElement("div",{key:n,style:{display:"flex",alignItems:"center",gap:20}},["sm","md","lg","xl"].map(s=>e.createElement(g,{key:s,brand:a,tone:n,surface:o,size:s})),e.createElement(f,null,n)))))))))},p={name:"On a fixed dark surface",parameters:{controls:{disable:!0}},render:()=>e.createElement(u,{align:"start"},e.createElement("div",{style:{background:"var(--color-neutral-light-12)",padding:"var(--space-5)",borderRadius:"var(--radius-lg)",display:"flex",gap:24,alignItems:"center"}},e.createElement(r,{surface:"dark",size:"lg"}),e.createElement(g,{surface:"dark",size:"lg"})),e.createElement("div",{style:{background:"var(--surface-brand-solid)",padding:"var(--space-5)",borderRadius:"var(--radius-lg)",display:"flex",gap:24,alignItems:"center"}},e.createElement(r,{surface:"dark",tone:"mono",size:"lg"}),e.createElement(g,{surface:"dark",tone:"mono",size:"lg"})))},ne=["Playground","Overview","Auto","Sizes","Loading","OnDarkSurface"];var y,S,x,E,w;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:"{}",...(x=(S=l.parameters)==null?void 0:S.docs)==null?void 0:x.source},description:{story:"Driven by the controls. `auto` brand and surface follow the toolbar.",...(w=(E=l.parameters)==null?void 0:E.docs)==null?void 0:w.description}}};var L,z,$,T,R;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={32}>
      {BRANDS.map(brand => <Stack key={brand} gap={12}>
          <Label>{BRAND_TITLE[brand]}</Label>
          <Row align="start">
            {MODES.map(mode => <Tile key={mode} brand={brand} mode={mode} label={\`\${mode} surface · surface="\${mode}"\`}>
                <Stack gap={16}>
                  {(['color', 'mono'] as const).map(tone => <div key={tone} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24
            }}>
                      <Logo brand={brand} tone={tone} surface={mode} size="lg" />
                      <Logo brand={brand} tone={tone} surface={mode} variant="monogram" size="lg" />
                      <Label>{tone}</Label>
                    </div>)}
                </Stack>
              </Tile>)}
          </Row>
        </Stack>)}
    </Stack>
}`,...($=(z=i.parameters)==null?void 0:z.docs)==null?void 0:$.source},description:{story:`Every artwork: both schools × full and monogram × colour and mono × a light
and a dark surface. Surfaces are pinned here, so this grid looks the same in
every toolbar combination.`,...(R=(T=i.parameters)==null?void 0:T.docs)==null?void 0:R.description}}};var B,I,D,N,O;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={24}>
      <Spec label="following the toolbar — <Logo />, variant monogram, tone mono">
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        flexWrap: 'wrap'
      }}>
          <Logo size="lg" />
          <Logo size="lg" variant="monogram" />
          <Logo size="lg" tone="mono" />
          <Logo size="lg" variant="monogram" tone="mono" />
        </div>
      </Spec>
      <Row align="start">
        {BRANDS.flatMap(brand => MODES.map(mode => <Tile key={\`\${brand}-\${mode}\`} brand={brand} mode={mode} label={\`data-brand="\${brand}" data-theme="\${mode}"\`}>
              <Logo />
              <Logo variant="monogram" />
              <Logo tone="mono" variant="monogram" />
            </Tile>))}
      </Row>
    </Stack>
}`,...(D=(I=c.parameters)==null?void 0:I.docs)==null?void 0:D.source},description:{story:'`brand="auto"` and `surface="auto"`, the defaults: nothing is pinned, so each\nlogo takes its brand and mode from the nearest ancestor. The first row\nfollows the toolbar; the tiles each set their own `data-brand` /\n`data-theme`, and the same `<Logo />` re-themes inside them with no JS.',...(O=(N=c.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};var A,M,C,W,P;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      {(['full', 'monogram'] as const).map(variant => <Row key={variant}>
          {(['sm', 'md', 'lg'] as const).map(size => <Spec key={size} label={\`\${variant} · \${size} — \${{
        sm: 24,
        md: 32,
        lg: 40
      }[size]}px\`}>
              <Logo variant={variant} size={size} />
            </Spec>)}
          <Spec label={\`\${variant} · className="h-control-xs" (TopNav)\`}>
            <Logo variant={variant} className="h-control-xs" />
          </Spec>
        </Row>)}
    </Stack>
}`,...(C=(M=d.parameters)==null?void 0:M.docs)==null?void 0:C.source},description:{story:"Height is the size; width follows the artwork. The TopNav draws it at 28px (22px in the sm bar).",...(P=(W=d.parameters)==null?void 0:W.docs)==null?void 0:P.description}}};var _,J,U,j,F;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack gap={24}>
      <Spec label="following the toolbar — <LogoLoader />, sm · md · lg · xl">
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24
      }}>
          {(['sm', 'md', 'lg', 'xl'] as const).map(size => <LogoLoader key={size} size={size} />)}
        </div>
      </Spec>
      <Row align="start">
        {BRANDS.flatMap(brand => MODES.map(mode => <Tile key={\`\${brand}-\${mode}\`} brand={brand} mode={mode} label={\`\${brand} · \${mode}\`}>
              <Stack gap={16}>
                {(['color', 'mono'] as const).map(tone => <div key={tone} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20
          }}>
                    {(['sm', 'md', 'lg', 'xl'] as const).map(size => <LogoLoader key={size} brand={brand} tone={tone} surface={mode} size={size} />)}
                    <Label>{tone}</Label>
                  </div>)}
              </Stack>
            </Tile>))}
      </Row>
    </Stack>
}`,...(U=(J=m.parameters)==null?void 0:J.docs)==null?void 0:U.source},description:{story:"The loading monograms. `LogoLoader` is the Spinner's monogram draw — the same\nelement and keyframes — in the logo's colours: the brand colour on light,\nwhite on dark (as the Inverse Color shield is), or mono. `sm` (16px) inks the\nsolid silhouette upward, because the trace has no room; `Spinner size=\"sm\"`\nitself stays the six-dot grid.",...(F=(j=m.parameters)==null?void 0:j.docs)==null?void 0:F.description}}};var G,H,V,q,K;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'On a fixed dark surface',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Row align="start">
      <div style={{
      background: 'var(--color-neutral-light-12)',
      padding: 'var(--space-5)',
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      gap: 24,
      alignItems: 'center'
    }}>
        <Logo surface="dark" size="lg" />
        <LogoLoader surface="dark" size="lg" />
      </div>
      <div style={{
      background: 'var(--surface-brand-solid)',
      padding: 'var(--space-5)',
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      gap: 24,
      alignItems: 'center'
    }}>
        <Logo surface="dark" tone="mono" size="lg" />
        <LogoLoader surface="dark" tone="mono" size="lg" />
      </div>
    </Row>
}`,...(V=(H=p.parameters)==null?void 0:H.docs)==null?void 0:V.source},description:{story:'A logo on a surface whose darkness does not follow the theme — a brand-filled\nhero, a photo, a footer that is dark in both modes: pin `surface="dark"`.\n(Do not pin against `surface-inverse`: it flips to light in dark mode.)',...(K=(q=p.parameters)==null?void 0:q.docs)==null?void 0:K.description}}};export{c as Auto,m as Loading,p as OnDarkSurface,i as Overview,l as Playground,d as Sizes,ne as __namedExportsOrder,re as default};
