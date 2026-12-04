import{r as e}from"./iframe-DXbzFobU.js";import{s as h}from"./FileCode.es-CdCCqlC9.js";import{a as X,T as r,n as E}from"./TreeList-BJkASw2C.js";import{R as i,a as t,b as l}from"./ResizeHandle-DghQkpkq.js";import{S as O}from"./story-layout-Dyssaz6G.js";import{S as n}from"./Stack-CoRfRXVN.js";import{T as a}from"./Text-BF6xVqE8.js";import{B as K}from"./Badge-P2GY3A_H.js";import{c as g}from"./Code-Cdy01-zo.js";import{S as _}from"./StatusDot-DIG72mJ0.js";import"./preload-helper-Dp1pzeXC.js";import"./IconBase.es-CGWPJQ8M.js";import"./index-gHuZECcj.js";import"./index-qTS608xz.js";import"./cn-HysEarNk.js";import"./use-composed-refs-Bfr16Ixt.js";import"./compose-refs-B25YpYSj.js";import"./use-id-BpLVeQzg.js";import"./index-DNOizJem.js";const ve={title:"Layout/ResizeHandle",component:l,subcomponents:{ResizePane:t,ResizeHandle:i},tags:["autodocs"],parameters:{docs:{description:{component:["A draggable divider that rebalances two adjacent panes. Use it only where the right split","genuinely differs per person or per task (the capstone editor, the admissions reviewer), never","as a substitute for choosing a good default. Markup order is load-bearing: `ResizePane`,","`ResizeHandle`, `ResizePane`, as direct children of `ResizeGroup`. `value` is the start pane’s","share in percent, clamped to 20–80 by default.","","The handle is a WAI-ARIA window splitter and owns all of its ARIA; you write only an","`aria-label` saying what is resized. Keys: ← / → (↑ / ↓ when stacked) move 2%, Shift ± 10%,","Home / End jump to the clamps, Enter collapses and restores when `collapsible`. Pointer drags","use pointer capture; on touch the 8px handle has a 44px hit area."].join(`
`)}}},args:{direction:"horizontal",defaultValue:32,min:20,max:80,step:2,largeStep:10,collapsible:!1,disabled:!1},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},onValueChange:{action:"valueChange",table:{category:"Events"}},onValueCommit:{action:"valueCommit",table:{category:"Events"}}}},J=`void update(int node, int lo, int hi, int l, int r, long add) {
  push(node, lo, hi);
  if (r < lo || hi < l) return;
  if (l <= lo && hi <= r) { lazy[node] += add; push(node, lo, hi); return; }
  int mid = (lo + hi) >>> 1;
  update(2 * node, lo, mid, l, r, add);
  update(2 * node + 1, mid + 1, hi, l, r, add);
  tree[node] = tree[2 * node] + tree[2 * node + 1];
}`,Q=()=>e.createElement("div",{className:"p-4"},e.createElement(X,{"aria-label":"Capstone repository",defaultExpanded:["src","graphs"],defaultSelected:"seg"},e.createElement(r,{value:"src",label:"src",icon:e.createElement(E,null)},e.createElement(r,{value:"graphs",label:"graphs",icon:e.createElement(E,null)},e.createElement(r,{value:"dijkstra",label:"Dijkstra.java",icon:e.createElement(h,null)}),e.createElement(r,{value:"seg",label:"SegmentTreeLazyPropagation.java",icon:e.createElement(h,null)})),e.createElement(r,{value:"main",label:"Main.java",icon:e.createElement(h,null)})),e.createElement(r,{value:"tests",label:"tests",icon:e.createElement(E,null)},e.createElement(r,{value:"dtest",label:"DijkstraTest.java",icon:e.createElement(h,null)})))),Y=()=>e.createElement("div",{className:"p-4"},e.createElement(n,null,e.createElement(n,{direction:"horizontal",gap:"2",wrap:!0},e.createElement(K,{tone:"brand"},"SegmentTreeLazyPropagation.java"),e.createElement(a,{as:"span",size:"xs",tone:"secondary"},"Autosaved 4 Mar 2026, 11:42 PM")),e.createElement(g,{"aria-label":"SegmentTreeLazyPropagation.java"},J),e.createElement(n,{direction:"horizontal",gap:"2"},e.createElement(_,{tone:"success"}),e.createElement(a,{as:"span",size:"sm",tone:"secondary"},"14 of 14 tests passing · submitted for Week 11 review")))),c={render:s=>e.createElement(l,{...s},e.createElement(t,null,e.createElement(Q,null)),e.createElement(i,{"aria-label":"Resize the capstone file tree"}),e.createElement(t,null,e.createElement(Y,null)))},d={args:{direction:"vertical",defaultValue:55},render:s=>e.createElement(l,{...s,className:"h-[26rem]"},e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(n,{gap:"2"},e.createElement(n,{direction:"horizontal",gap:"2",wrap:!0},e.createElement(K,{tone:"brand"},"DijkstraTest.java"),e.createElement(a,{as:"span",size:"xs",tone:"secondary"},"Run 6 Mar 2026, 01:15 AM")),e.createElement(g,{"aria-label":"DijkstraTest.java"},`@Test void shortestPathAcrossDisconnectedComponents() {
  Graph g = Graph.of(6);
  g.edge(0, 1, 4); g.edge(1, 2, 3);
  assertEquals(Long.MAX_VALUE, Dijkstra.run(g, 0)[5]);
}`)))),e.createElement(i,{"aria-label":"Resize the test console"}),e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(n,{gap:"2"},e.createElement(n,{direction:"horizontal",gap:"2"},e.createElement(_,{tone:"success"}),e.createElement(a,{as:"span",size:"sm",tone:"secondary"},"14 of 14 tests passing in 0.41s")),e.createElement(g,{"aria-label":"Test output"},`BUILD SUCCESSFUL in 2s
14 tests completed, 0 failed
> Task :capstone:test`)))))},m={args:{collapsible:!0,defaultValue:40},render:s=>e.createElement(l,{...s},e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(n,{gap:"2",as:"ul","aria-label":"Round 2 applicants"},["Aarav Krishnan","Meera Subramaniam","Kabir Malhotra","Ishita Rao"].map(o=>e.createElement(a,{as:"li",key:o,size:"sm"},o))))),e.createElement(i,{"aria-label":"Resize the applicant list"}),e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(n,{gap:"2"},e.createElement(a,null,"Aarav Krishnan · NSET 91"),e.createElement(a,{size:"sm",tone:"secondary"},"Interview scheduled for 12 Mar 2026. Needs-based aid requested; documents with the registrar.")))))},p={parameters:{controls:{disable:!0}},render:function(){const[o,q]=e.useState(35),[F,W]=e.useState(35);return e.createElement(n,null,e.createElement(a,{size:"sm",tone:"secondary",role:"status"},"Live: ",Math.round(o),"% · saved for this reviewer: ",Math.round(F),"%"),e.createElement(l,{value:o,onValueChange:q,onValueCommit:W},e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(a,{size:"sm"},"Applicant list"))),e.createElement(i,{"aria-label":"Resize the applicant list"}),e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(a,{size:"sm"},"Application detail")))))}},u={args:{disabled:!0},render:s=>e.createElement(O,{label:"disabled · a locked review layout",wide:!0},e.createElement(l,{...s},e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(a,{size:"sm"},"Rubric"))),e.createElement(i,{"aria-label":"Resize the rubric"}),e.createElement(t,null,e.createElement("div",{className:"p-4"},e.createElement(a,{size:"sm"},"Submission")))))},ze=["Playground","RowSplitter","Collapsible","Controlled","Disabled"];var v,z,b,R,S;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: args => <ResizeGroup {...args}>
      <ResizePane>
        <FileTree />
      </ResizePane>
      <ResizeHandle aria-label="Resize the capstone file tree" />
      <ResizePane>
        <EditorPane />
      </ResizePane>
    </ResizeGroup>
}`,...(b=(z=c.parameters)==null?void 0:z.docs)==null?void 0:b.source},description:{story:"Drag the divider, or Tab to it and use ← / →. The file tree genuinely widens.",...(S=(R=c.parameters)==null?void 0:R.docs)==null?void 0:S.description}}};var f,T,k,y,x;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    direction: 'vertical',
    defaultValue: 55
  },
  render: args => <ResizeGroup {...args} className="h-[26rem]">
      <ResizePane>
        <div className="p-4">
          <Stack gap="2">
            <Stack direction="horizontal" gap="2" wrap>
              <Badge tone="brand">DijkstraTest.java</Badge>
              <Text as="span" size="xs" tone="secondary">
                Run 6 Mar 2026, 01:15 AM
              </Text>
            </Stack>
            <CodeBlock aria-label="DijkstraTest.java">{\`@Test void shortestPathAcrossDisconnectedComponents() {
  Graph g = Graph.of(6);
  g.edge(0, 1, 4); g.edge(1, 2, 3);
  assertEquals(Long.MAX_VALUE, Dijkstra.run(g, 0)[5]);
}\`}</CodeBlock>
          </Stack>
        </div>
      </ResizePane>
      <ResizeHandle aria-label="Resize the test console" />
      <ResizePane>
        <div className="p-4">
          <Stack gap="2">
            <Stack direction="horizontal" gap="2">
              <StatusDot tone="success" />
              <Text as="span" size="sm" tone="secondary">
                14 of 14 tests passing in 0.41s
              </Text>
            </Stack>
            <CodeBlock aria-label="Test output">{\`BUILD SUCCESSFUL in 2s
14 tests completed, 0 failed
> Task :capstone:test\`}</CodeBlock>
          </Stack>
        </div>
      </ResizePane>
    </ResizeGroup>
}`,...(k=(T=d.parameters)==null?void 0:T.docs)==null?void 0:k.source},description:{story:'`direction="vertical"`: an editor above a test console. Drag the bar, or focus it and press ↑ / ↓.',...(x=(y=d.parameters)==null?void 0:y.docs)==null?void 0:x.description}}};var P,w,C,N,A;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    collapsible: true,
    defaultValue: 40
  },
  render: args => <ResizeGroup {...args}>
      <ResizePane>
        <div className="p-4">
          <Stack gap="2" as="ul" aria-label="Round 2 applicants">
            {['Aarav Krishnan', 'Meera Subramaniam', 'Kabir Malhotra', 'Ishita Rao'].map(n => <Text as="li" key={n} size="sm">
                {n}
              </Text>)}
          </Stack>
        </div>
      </ResizePane>
      <ResizeHandle aria-label="Resize the applicant list" />
      <ResizePane>
        <div className="p-4">
          <Stack gap="2">
            <Text>Aarav Krishnan · NSET 91</Text>
            <Text size="sm" tone="secondary">
              Interview scheduled for 12 Mar 2026. Needs-based aid requested; documents with the registrar.
            </Text>
          </Stack>
        </div>
      </ResizePane>
    </ResizeGroup>
}`,...(C=(w=m.parameters)==null?void 0:w.docs)==null?void 0:C.source},description:{story:"`collapsible`: focus the handle and press Enter to collapse the applicant list; Enter again restores it.",...(A=(N=m.parameters)==null?void 0:N.docs)==null?void 0:A.description}}};var j,M,D,G,L;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [value, setValue] = React.useState(35);
    const [saved, setSaved] = React.useState(35);
    return <Stack>
        <Text size="sm" tone="secondary" role="status">
          Live: {Math.round(value)}% · saved for this reviewer: {Math.round(saved)}%
        </Text>
        <ResizeGroup value={value} onValueChange={setValue} onValueCommit={setSaved}>
          <ResizePane>
            <div className="p-4">
              <Text size="sm">Applicant list</Text>
            </div>
          </ResizePane>
          <ResizeHandle aria-label="Resize the applicant list" />
          <ResizePane>
            <div className="p-4">
              <Text size="sm">Application detail</Text>
            </div>
          </ResizePane>
        </ResizeGroup>
      </Stack>;
  }
}`,...(D=(M=p.parameters)==null?void 0:M.docs)==null?void 0:D.source},description:{story:"Controlled: the split lives in your state, here shown as a readout and committed on release.",...(L=(G=p.parameters)==null?void 0:G.docs)==null?void 0:L.description}}};var V,B,I,H,U;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <Spec label="disabled · a locked review layout" wide>
      <ResizeGroup {...args}>
        <ResizePane>
          <div className="p-4">
            <Text size="sm">Rubric</Text>
          </div>
        </ResizePane>
        <ResizeHandle aria-label="Resize the rubric" />
        <ResizePane>
          <div className="p-4">
            <Text size="sm">Submission</Text>
          </div>
        </ResizePane>
      </ResizeGroup>
    </Spec>
}`,...(I=(B=u.parameters)==null?void 0:B.docs)==null?void 0:I.source},description:{story:"`disabled`: the split is fixed, the handle leaves the tab order and ignores the pointer.",...(U=(H=u.parameters)==null?void 0:H.docs)==null?void 0:U.description}}};export{m as Collapsible,p as Controlled,u as Disabled,c as Playground,d as RowSplitter,ze as __namedExportsOrder,ve as default};
