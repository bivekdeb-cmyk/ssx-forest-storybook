import{r as e}from"./iframe-DXbzFobU.js";import{P as a}from"./Pagination-C-c5UfG7.js";import{a as d,S as t}from"./story-layout-Dyssaz6G.js";import"./preload-helper-Dp1pzeXC.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";const{useArgs:V}=__STORYBOOK_MODULE_PREVIEW_API__,Z={title:"Molecules/Pagination",component:a,tags:["autodocs"],parameters:{docs:{description:{component:["Numbered movement through a result set whose size is known: prev / next, page numbers, and an","ellipsis where a run is elided. Not for a feed. The rail keeps a constant slot count as you page","(`paginationRange`, exported for DataTable), numbers are tabular, and each carries a full name",'("Page 18, current page"). Buttons by default; `hrefTemplate` / `getHref` (+ `linkAs`) make links.',"Prev / next at an end are `aria-disabled`, so focus is not dropped."].join(`
`)}}},args:{count:42,page:1,variant:"default",adaptive:!0,siblingCount:1,boundaryCount:1,disabled:!1,"aria-label":"Submissions pages",previousLabel:"Previous page",nextLabel:"Next page",pageLabel:"Page {page}",currentPageLabel:"Page {page}, current page",readoutLabel:"Page {page} of {count}"},argTypes:{count:{control:{type:"number",min:1,max:500},description:"Total pages."},page:{control:{type:"number",min:1},description:"Current page (two-way bound in this story)."},defaultPage:{control:{type:"number",min:1}},variant:{control:"inline-radio",options:["default","compact"]},adaptive:{control:"boolean",description:"Fit the container: drop sibling pages, then go compact, when the rail does not fit.",table:{defaultValue:{summary:"true"}}},siblingCount:{control:{type:"number",min:0,max:3}},boundaryCount:{control:{type:"number",min:0,max:3}},disabled:{control:"boolean"},hrefTemplate:{control:"text"},"aria-label":{control:"text"},previousLabel:{control:"text"},nextLabel:{control:"text"},pageLabel:{control:"text"},currentPageLabel:{control:"text"},readoutLabel:{control:"text"},onPageChange:{action:"pageChange",table:{category:"Events"}},getHref:{control:!1},linkAs:{control:!1}}},r={render:function(c){const[,G]=V();return e.createElement(a,{...c,onPageChange:u=>{var m;G({page:u}),(m=c.onPageChange)==null||m.call(c,u)}})}},o={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,e.createElement(t,{label:"page 1 of many · prev disabled"},e.createElement(a,{count:42,defaultPage:1,"aria-label":"Submissions pages"})),e.createElement(t,{label:"middle page · ellipsis both sides"},e.createElement(a,{count:128,defaultPage:18,"aria-label":"Applicant pages"})),e.createElement(t,{label:"last page · next disabled"},e.createElement(a,{count:7,defaultPage:7,"aria-label":"Fee receipt pages"})),e.createElement(t,{label:"last of many"},e.createElement(a,{count:42,defaultPage:42,"aria-label":"Roster pages"})))},s={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,e.createElement(t,{label:"compact · prev / readout / next"},e.createElement(a,{variant:"compact",count:42,defaultPage:3,"aria-label":"Graded submissions pages, compact"})),e.createElement(t,{label:"compact · single page, both ends disabled"},e.createElement(a,{variant:"compact",count:1,"aria-label":"Hostel allotment pages, compact"})))},l={parameters:{controls:{disable:!0}},render:()=>e.createElement(t,{label:"links · hrefTemplate='#submissions-{page}'"},e.createElement(a,{count:12,defaultPage:5,hrefTemplate:"#submissions-{page}","aria-label":"Submissions pages"}))},p={parameters:{controls:{disable:!0}},render:()=>e.createElement(d,null,e.createElement(t,{label:"siblingCount 2 · boundaryCount 2"},e.createElement(a,{count:200,defaultPage:100,siblingCount:2,boundaryCount:2,"aria-label":"Wide pages"})),e.createElement(t,{label:"siblingCount 0"},e.createElement(a,{count:200,defaultPage:100,siblingCount:0,"aria-label":"Narrow pages"})),e.createElement(t,{label:"disabled · while the next page loads"},e.createElement(a,{count:42,defaultPage:3,disabled:!0,"aria-label":"Loading pages"})))},i={parameters:{controls:{disable:!0}},name:"Fits its container",render:()=>e.createElement(d,null,[480,280,200].map(n=>e.createElement(t,{key:n,label:`${n}px container`},e.createElement("div",{className:"w-full rounded-md border border-border-decorative p-2",style:{maxWidth:n}},e.createElement(a,{count:128,defaultPage:18,"aria-label":`Pages, ${n}px`})))))},ee=["Playground","Positions","Compact","Links","Density","FitsItsContainer"];var g,b,f,P,h;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: function Render(args) {
    const [, updateArgs] = useArgs<PaginationProps>();
    return <Pagination {...args} onPageChange={page => {
      updateArgs({
        page
      });
      args.onPageChange?.(page);
    }} />;
  }
}`,...(f=(b=r.parameters)==null?void 0:b.docs)==null?void 0:f.source},description:{story:"Every control is live; `page` is bound both ways, so clicking the rail updates the control.",...(h=(P=r.parameters)==null?void 0:P.docs)==null?void 0:h.description}}};var S,x,y,E,v;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="page 1 of many · prev disabled">
        <Pagination count={42} defaultPage={1} aria-label="Submissions pages" />
      </Spec>
      <Spec label="middle page · ellipsis both sides">
        <Pagination count={128} defaultPage={18} aria-label="Applicant pages" />
      </Spec>
      <Spec label="last page · next disabled">
        <Pagination count={7} defaultPage={7} aria-label="Fee receipt pages" />
      </Spec>
      <Spec label="last of many">
        <Pagination count={42} defaultPage={42} aria-label="Roster pages" />
      </Spec>
    </Stack>
}`,...(y=(x=o.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"The HTML's three positions: first page (prev off), middle (ellipsis both sides), last page (next off).",...(v=(E=o.parameters)==null?void 0:E.docs)==null?void 0:v.description}}};var C,k,w,L,T;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="compact · prev / readout / next">
        <Pagination variant="compact" count={42} defaultPage={3} aria-label="Graded submissions pages, compact" />
      </Spec>
      <Spec label="compact · single page, both ends disabled">
        <Pagination variant="compact" count={1} aria-label="Hostel allotment pages, compact" />
      </Spec>
    </Stack>
}`,...(w=(k=s.parameters)==null?void 0:k.docs)==null?void 0:w.source},description:{story:"prev / readout / next, for a drawer, a card or a mobile roster.",...(T=(L=s.parameters)==null?void 0:L.docs)==null?void 0:T.description}}};var A,B,_,R,F;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Spec label="links · hrefTemplate='#submissions-{page}'">
      <Pagination count={12} defaultPage={5} hrefTemplate="#submissions-{page}" aria-label="Submissions pages" />
    </Spec>
}`,...(_=(B=l.parameters)==null?void 0:B.docs)==null?void 0:_.source},description:{story:"`hrefTemplate` renders links (RSC- and CMS-safe); `linkAs` takes your router link.",...(F=(R=l.parameters)==null?void 0:R.docs)==null?void 0:F.description}}};var N,I,H;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="siblingCount 2 · boundaryCount 2">
        <Pagination count={200} defaultPage={100} siblingCount={2} boundaryCount={2} aria-label="Wide pages" />
      </Spec>
      <Spec label="siblingCount 0">
        <Pagination count={200} defaultPage={100} siblingCount={0} aria-label="Narrow pages" />
      </Spec>
      <Spec label="disabled · while the next page loads">
        <Pagination count={42} defaultPage={3} disabled aria-label="Loading pages" />
      </Spec>
    </Stack>
}`,...(H=(I=p.parameters)==null?void 0:I.docs)==null?void 0:H.source}}};var O,W,D,M,$;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: 'Fits its container',
  render: () => <Stack>
      {[480, 280, 200].map(w => <Spec key={w} label={\`\${w}px container\`}>
          <div className="w-full rounded-md border border-border-decorative p-2" style={{
        maxWidth: w
      }}>
            <Pagination count={128} defaultPage={18} aria-label={\`Pages, \${w}px\`} />
          </div>
        </Spec>)}
    </Stack>
}`,...(D=(W=i.parameters)==null?void 0:W.docs)==null?void 0:D.source},description:{story:`\`adaptive\` (on by default): the same Pagination in three containers. It
measures its container, not the viewport, and steps down only as far as it
must: the full rail, then no sibling pages, then the compact readout. It
never wraps, so no arrow is left alone on a second row.`,...($=(M=i.parameters)==null?void 0:M.docs)==null?void 0:$.description}}};export{s as Compact,p as Density,i as FitsItsContainer,l as Links,r as Playground,o as Positions,ee as __namedExportsOrder,Z as default};
