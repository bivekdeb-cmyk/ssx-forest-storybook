import{r as e}from"./iframe-DXbzFobU.js";import{m as z}from"./Buildings.es-D3IBjFS7.js";import{p as F}from"./GraduationCap.es-BqTVPNPY.js";import{n as b}from"./House.es-C1U555Ae.js";import{B as K,a as R,b as G,c as i,d as n,e as r}from"./Breadcrumbs-DD5Hf5xi.js";import{a as h,S as t}from"./story-layout-Dyssaz6G.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./cn-HysEarNk.js";import"./Menu-Cp-IUcqN.js";import"./index-Df4SqoBz.js";import"./index-DNOizJem.js";import"./index-BtJw9XcP.js";import"./index-BkbCPGKe.js";import"./index-CVTTHD0u.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./index-hXZ0xJ5K.js";import"./index-BGvnaNgq.js";import"./index-DpMICyTS.js";import"./index-CNnu-d54.js";import"./index-BrxRfeP6.js";import"./Combination-oqio8wj7.js";import"./index-CB2VXmIQ.js";import"./index-DBs_2VGA.js";import"./index-DXKGQdte.js";import"./index-CI2-t_Le.js";import"./index-M2RG5F6j.js";import"./scale.generated-CBk-dfEc.js";import"./Button-lBOCrm8L.js";import"./Spinner-CMYmeqP6.js";import"./Kbd-CRDoznV_.js";import"./Link-C5hg4LH2.js";const a=[{label:"Home",href:"#home"},{label:"Programmes",href:"#programmes"},{label:"B.Sc CS & AI",href:"#bsc"},{label:"Year 2",href:"#year-2"},{label:"Semester 4",href:"#semester-4"},{label:"Data Structures & Algorithms — Week 6: Balanced Trees and Amortised Analysis"}],p=[{label:"Home",href:"#home",icon:e.createElement(b,null)},{label:"Programmes",href:"#programmes",icon:e.createElement(F,null)},{label:"B.Sc CS & AI",href:"#bsc",icon:e.createElement(z,null)},{label:"Data Structures & Algorithms — Week 6"}],He={title:"Molecules/Breadcrumbs",component:r,subcomponents:{BreadcrumbsItem:n,BreadcrumbsLink:i,BreadcrumbsSeparator:G,BreadcrumbsIconLabel:R,BreadcrumbsEllipsis:K},tags:["autodocs"],parameters:{docs:{description:{component:['The path from the root to where you are, the current page marked (`aria-current="page"`) and','unlinked. A `<nav aria-label="Breadcrumb">` around an `<ol>`; separators are `aria-hidden`.','`maxItems` collapses the middle into a Menu behind a "…" named for what it hides; `truncate`',"caps crumbs at 22ch with the full text kept in the DOM and a `title`. Server component.","Routing: `BreadcrumbsLink asChild` or `linkAs`.","",'`display="icons"` / `"icons-text"` swap every level but the current page for its `icon` (label',"kept as the accessible name and hover title); `homeIcon` swaps just the first level, independent","of `display`. The current page always shows its full label."].join(`
`)}}},args:{items:a,maxItems:4,itemsBeforeCollapse:1,itemsAfterCollapse:2,truncate:!1,display:"text","aria-label":"Breadcrumb"},argTypes:{items:{control:"object"},maxItems:{control:{type:"number",min:2,max:10}},autoCollapse:{control:"boolean",description:'Without maxItems: collapse the middle into "…" when the container is under 480px.',table:{defaultValue:{summary:"true"}}},itemsBeforeCollapse:{control:{type:"number",min:0,max:4}},itemsAfterCollapse:{control:{type:"number",min:1,max:4}},truncate:{control:"boolean"},display:{control:"inline-radio",options:["text","icons","icons-text"]},homeIcon:{control:!1},"aria-label":{control:"text"},linkAs:{control:!1}}},u={render:d=>e.createElement("div",{style:{paddingBottom:200}},e.createElement(r,{...d}))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:200}},e.createElement(h,null,e.createElement(t,{label:"3 levels",wide:!0},e.createElement(r,{items:a.slice(0,2).concat({label:"B.Sc CS & AI"})})),e.createElement(t,{label:"5 levels · aria-current on the last",wide:!0},e.createElement(r,{items:a.slice(0,4).concat({label:"Data Structures & Algorithms"})})),e.createElement(t,{label:"truncated middle · 6 levels collapsed to 4",wide:!0},e.createElement(r,{maxItems:4,items:a.map((d,Y)=>Y===a.length-1?{...d,truncate:!0}:d)})),e.createElement(t,{label:"every crumb capped · truncate",wide:!0},e.createElement(r,{truncate:!0,items:[{label:"Admissions operations console",href:"#ops"},{label:"Batch of 2029 — January intake",href:"#batch"},{label:"Aarav Krishnan — SST-2029-0416, scholarship review pending"}]})),e.createElement(t,{label:"two levels · minimum useful depth",wide:!0},e.createElement(r,{items:[{label:"Admissions ops",href:"#ops"},{label:"Application SST-2029-0416"}]}))))},l={parameters:{controls:{disable:!0}},name:"Icon variants",render:()=>e.createElement(h,null,e.createElement(t,{label:'display="text" (default)',wide:!0},e.createElement(r,{items:p})),e.createElement(t,{label:'display="icons" — label kept as the accessible name + hover title',wide:!0},e.createElement(r,{items:p,display:"icons"})),e.createElement(t,{label:'display="icons-text"',wide:!0},e.createElement(r,{items:p,display:"icons-text"})),e.createElement(t,{label:"homeIcon — just Home as a glyph, every other level stays text",wide:!0},e.createElement(r,{items:a,homeIcon:e.createElement(b,null)})),e.createElement(t,{label:'homeIcon + display="icons-text" — Home stays icon-only, the rest are icon+text',wide:!0},e.createElement(r,{items:p,display:"icons-text",homeIcon:e.createElement(b,null)})))},o={parameters:{controls:{disable:!0}},name:"Icon variants · composed",render:()=>e.createElement("div",{style:{paddingBottom:200}},e.createElement(r,{"aria-label":"Course path"},e.createElement(n,null,e.createElement(i,{asChild:!0},e.createElement("a",{href:"#home"},e.createElement(R,{label:"Home"},e.createElement(b,null))))),e.createElement(n,null,e.createElement(i,{href:"#programmes"},"Programmes")),e.createElement(n,{current:!0},"B.Sc CS & AI")))},m={parameters:{controls:{disable:!0}},render:()=>e.createElement("div",{style:{paddingBottom:200}},e.createElement(r,{"aria-label":"Course path"},e.createElement(n,null,e.createElement(i,{asChild:!0},e.createElement("a",{href:"#home"},"Home"))),e.createElement(K,{items:[{label:"Programmes",href:"#programmes"},{label:"B.Sc CS & AI",href:"#bsc"}]}),e.createElement(n,null,e.createElement(i,{href:"#semester-4"},"Semester 4")),e.createElement(n,{current:!0},"Data Structures & Algorithms")))},c={parameters:{controls:{disable:!0}},name:"Collapses by container width",render:()=>e.createElement("div",{style:{paddingBottom:200}},e.createElement(h,null,e.createElement(t,{label:"wide container: every level",wide:!0},e.createElement(r,{items:a})),e.createElement(t,{label:"a 360px panel: the middle collapses into …",wide:!0},e.createElement("div",{className:"w-full max-w-[360px] rounded-md border border-border-decorative p-3"},e.createElement(r,{items:a})))))},Le=["Playground","Depths","IconVariants","IconVariantsComposed","Composed","AutoCollapse"];var S,B,y;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <div style={{
    paddingBottom: 200
  }}>
      <Breadcrumbs {...args} />
    </div>
}`,...(y=(B=u.parameters)==null?void 0:B.docs)==null?void 0:y.source}}};var I,f,v,E,g;s.parameters={...s.parameters,docs:{...(I=s.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 200
  }}>
      <Stack>
        <Spec label="3 levels" wide>
          <Breadcrumbs items={SIX.slice(0, 2).concat({
          label: 'B.Sc CS & AI'
        })} />
        </Spec>
        <Spec label="5 levels · aria-current on the last" wide>
          <Breadcrumbs items={SIX.slice(0, 4).concat({
          label: 'Data Structures & Algorithms'
        })} />
        </Spec>
        <Spec label="truncated middle · 6 levels collapsed to 4" wide>
          <Breadcrumbs maxItems={4} items={SIX.map((item, i) => i === SIX.length - 1 ? {
          ...item,
          truncate: true
        } : item)} />
        </Spec>
        <Spec label="every crumb capped · truncate" wide>
          <Breadcrumbs truncate items={[{
          label: 'Admissions operations console',
          href: '#ops'
        }, {
          label: 'Batch of 2029 — January intake',
          href: '#batch'
        }, {
          label: 'Aarav Krishnan — SST-2029-0416, scholarship review pending'
        }]} />
        </Spec>
        <Spec label="two levels · minimum useful depth" wide>
          <Breadcrumbs items={[{
          label: 'Admissions ops',
          href: '#ops'
        }, {
          label: 'Application SST-2029-0416'
        }]} />
        </Spec>
      </Stack>
    </div>
}`,...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:"The HTML's depths: 3 levels, 5 levels, 6 collapsed to 4, and every crumb capped.",...(g=(E=s.parameters)==null?void 0:E.docs)==null?void 0:g.description}}};var w,x,C,k,A;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Icon variants',
  render: () => <Stack>
      <Spec label="display=&quot;text&quot; (default)" wide>
        <Breadcrumbs items={WITH_ICONS} />
      </Spec>
      <Spec label="display=&quot;icons&quot; — label kept as the accessible name + hover title" wide>
        <Breadcrumbs items={WITH_ICONS} display="icons" />
      </Spec>
      <Spec label="display=&quot;icons-text&quot;" wide>
        <Breadcrumbs items={WITH_ICONS} display="icons-text" />
      </Spec>
      <Spec label="homeIcon — just Home as a glyph, every other level stays text" wide>
        <Breadcrumbs items={SIX} homeIcon={<House />} />
      </Spec>
      <Spec label="homeIcon + display=&quot;icons-text&quot; — Home stays icon-only, the rest are icon+text" wide>
        <Breadcrumbs items={WITH_ICONS} display="icons-text" homeIcon={<House />} />
      </Spec>
    </Stack>
}`,...(C=(x=l.parameters)==null?void 0:x.docs)==null?void 0:C.source},description:{story:'"Only the current page has full text": `display="icons"` swaps every other\nlevel for its `icon` alone — the label survives as the accessible name and\nthe hover `title` — and `"icons-text"` keeps both. A full icon-only trail\npast one level reads poorly on its own, which is why `homeIcon` (below) is\nusually the better default: "just Home as a glyph" is instantly\nrecognisable without needing a row of unlabelled icons to learn.',...(A=(k=l.parameters)==null?void 0:k.docs)==null?void 0:A.description}}};var H,L,T,N,q;o.parameters={...o.parameters,docs:{...(H=o.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Icon variants · composed',
  render: () => <div style={{
    paddingBottom: 200
  }}>
      <Breadcrumbs aria-label="Course path">
        <BreadcrumbsItem>
          <BreadcrumbsLink asChild>
            {/* In Next.js: <NextLink href="/"> */}
            <a href="#home">
              <BreadcrumbsIconLabel label="Home">
                <House />
              </BreadcrumbsIconLabel>
            </a>
          </BreadcrumbsLink>
        </BreadcrumbsItem>
        <BreadcrumbsItem>
          <BreadcrumbsLink href="#programmes">Programmes</BreadcrumbsLink>
        </BreadcrumbsItem>
        <BreadcrumbsItem current>B.Sc CS &amp; AI</BreadcrumbsItem>
      </Breadcrumbs>
    </div>
}`,...(T=(L=o.parameters)==null?void 0:L.docs)==null?void 0:T.source},description:{story:"Compound API: `BreadcrumbsIconLabel` is the icon + accessible-name part.",...(q=(N=o.parameters)==null?void 0:N.docs)==null?void 0:q.description}}};var D,O,P,j,W;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    paddingBottom: 200
  }}>
      <Breadcrumbs aria-label="Course path">
        <BreadcrumbsItem>
          <BreadcrumbsLink asChild>
            {/* In Next.js: <NextLink href="/">Home</NextLink> */}
            <a href="#home">Home</a>
          </BreadcrumbsLink>
        </BreadcrumbsItem>
        <BreadcrumbsEllipsis items={[{
        label: 'Programmes',
        href: '#programmes'
      }, {
        label: 'B.Sc CS & AI',
        href: '#bsc'
      }]} />
        <BreadcrumbsItem>
          <BreadcrumbsLink href="#semester-4">Semester 4</BreadcrumbsLink>
        </BreadcrumbsItem>
        <BreadcrumbsItem current>Data Structures &amp; Algorithms</BreadcrumbsItem>
      </Breadcrumbs>
    </div>
}`,...(P=(O=m.parameters)==null?void 0:O.docs)==null?void 0:P.source},description:{story:"The parts, for a router link (`asChild`) or a hand-built trail.",...(W=(j=m.parameters)==null?void 0:j.docs)==null?void 0:W.description}}};var X,_,V,M,J;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Collapses by container width',
  render: () => <div style={{
    paddingBottom: 200
  }}>
      <Stack>
        <Spec label="wide container: every level" wide>
          <Breadcrumbs items={SIX} />
        </Spec>
        <Spec label="a 360px panel: the middle collapses into …" wide>
          <div className="w-full max-w-[360px] rounded-md border border-border-decorative p-3">
            <Breadcrumbs items={SIX} />
          </div>
        </Spec>
      </Stack>
    </div>
}`,...(V=(_=c.parameters)==null?void 0:_.docs)==null?void 0:V.source},description:{story:"No `maxItems`: the trail collapses by itself when its CONTAINER is under\n480px (a container query), so the same six levels show in full in a wide\ncolumn and as Home / … / Semester 4 / current in a side panel or on a phone.",...(J=(M=c.parameters)==null?void 0:M.docs)==null?void 0:J.description}}};export{c as AutoCollapse,m as Composed,s as Depths,l as IconVariants,o as IconVariantsComposed,u as Playground,Le as __namedExportsOrder,He as default};
