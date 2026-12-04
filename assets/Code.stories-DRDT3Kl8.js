import{r as e}from"./iframe-DXbzFobU.js";import{C as r,a as p,b as m,c as l,d as n}from"./Code-Cdy01-zo.js";import{C as q}from"./CopyButton-C04sUVIk.js";import{a as k,S as t,R}from"./story-layout-Dyssaz6G.js";import{T as u}from"./Text-BF6xVqE8.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-HysEarNk.js";import"./IconButton-BV-lyKSZ.js";import"./Button-lBOCrm8L.js";import"./index-DNOizJem.js";import"./Spinner-CMYmeqP6.js";const V={title:"Atoms/Code",component:r,tags:["autodocs"],parameters:{docs:{description:{component:["A literal identifier, value or snippet the user might copy. `Code` sits in a sentence (light","sunken fill, on purpose); `CodeBlock` takes a snippet on the code surface, dark in both","themes. A filename bar is `CodeBlockHeader`, joined to its block by `CodeBlockGroup`.","The block does not highlight: pass `CodeToken`s. `CopyButton` is the client leaf."].join(`
`)}}},args:{children:"applicant_id",tone:"default"},argTypes:{tone:{control:"inline-radio",options:["default","danger","success"]}}},s={},c={parameters:{controls:{disable:!0}},render:()=>e.createElement(k,null,e.createElement(t,{label:"inside a sentence",wide:!0},e.createElement(u,{tone:"secondary"},"Every applicant record is keyed by ",e.createElement(r,null,"applicant_id"),", formatted as ",e.createElement(r,null,"SST-2029-0416"),"; the LMS resolves a student’s active enrolment from ",e.createElement(r,null,"GET /v2/cohorts/7/students")," and caches it for sixty seconds. If the call returns ",e.createElement(r,null,"409 COHORT_LOCKED"),", the admissions ops console has frozen the roster for the intake and no writes will land.")),e.createElement(R,null,e.createElement(t,{label:"failing identifier"},e.createElement(u,{size:"sm"},"Submission rejected: ",e.createElement(r,{tone:"danger"},"solution.py")," exceeded the 2s limit.")),e.createElement(t,{label:"passing identifier"},e.createElement(u,{size:"sm"},"All tests green for ",e.createElement(r,{tone:"success"},"test_bfs.py"),"."))))},E=`def longest_streak(submitted: list[bool]) -> int:
    """Longest run of consecutive days a student shipped DSA work."""
    best = run = 0
    for day in submitted:
        run = run + 1 if day else 0
        best = max(best, run)
    return best


assert longest_streak([True, True, False, True, True, True]) == 3`,H=`type Enrolment = { studentId: string; cohort: number; credits: number };

export function overloaded(roster: Enrolment[], cap = 24): Enrolment[] {
  return roster.filter((e) => e.credits > cap);
}`,d={parameters:{controls:{disable:!0}},render:()=>e.createElement(k,null,e.createElement(t,{label:"header + copy · Python",wide:!0},e.createElement(p,null,e.createElement(m,null,e.createElement("span",null,"services/lms/analytics/streaks.py"),e.createElement(q,{value:E,"aria-label":"Copy streaks.py to the clipboard"})),e.createElement(l,null,E))),e.createElement(t,{label:"header + meta · TypeScript",wide:!0},e.createElement(p,null,e.createElement(m,null,e.createElement("span",null,"apps/faculty-portal/src/roster/overloaded.ts"),e.createElement("span",{className:"tabular-nums"},"TypeScript · 5 lines")),e.createElement(l,null,H))),e.createElement(t,{label:"no header",wide:!0},e.createElement(l,null,"npm install @vectord/ssx-ui")))},o=({children:a})=>e.createElement(n,{kind:"keyword"},a),A=[["keyword","keyword — text-code-keyword"],["function","function — text-code-function"],["string","string — text-code-string"],["number","number — text-code-number"],["comment","comment — text-code-comment"]],i={parameters:{controls:{disable:!0}},render:()=>e.createElement(k,null,e.createElement(t,{label:"the five kinds, against the code surface (`text-content-code` for anything left plain)",wide:!0},e.createElement(p,null,e.createElement(m,null,e.createElement("span",null,"tokens")),e.createElement(l,null,A.map(([a,K],G)=>e.createElement(e.Fragment,{key:a},G>0?`
`:null,e.createElement(n,{kind:a},a),"  ",e.createElement(n,{kind:"comment"},"# ",K)))))),e.createElement(t,{label:"pre-tokenised children, in a real snippet",wide:!0},e.createElement(p,null,e.createElement(m,null,e.createElement("span",null,"bfs.py"),e.createElement("span",null,"Week 6 · Graphs")),e.createElement(l,null,e.createElement(n,{kind:"comment"},"# shortest unweighted path"),`
`,e.createElement(o,null,"def")," ",e.createElement(n,{kind:"function"},"bfs"),`(graph, start):
    seen = {start}
    queue = deque([(start, `,e.createElement(n,{kind:"number"},"0"),`)])
    `,e.createElement(o,null,"while"),` queue:
        node, dist = queue.popleft()
        `,e.createElement(o,null,"yield"),` node, dist
        `,e.createElement(o,null,"for")," ","nxt ",e.createElement(o,null,"in"),` graph[node]:
            `,e.createElement(o,null,"if")," ","nxt ",e.createElement(o,null,"not in"),` seen:
                seen.add(nxt)
                queue.append((nxt, dist + `,e.createElement(n,{kind:"number"},"1"),`))
    label = `,e.createElement(n,{kind:"string"},'"visited"')))))},W=["Playground","Inline","Block","SyntaxTokens"];var C,f,b;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:"{}",...(b=(f=s.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var h,y,S;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="inside a sentence" wide>
        <Text tone="secondary">
          Every applicant record is keyed by <Code>applicant_id</Code>, formatted as <Code>SST-2029-0416</Code>;
          the LMS resolves a student&rsquo;s active enrolment from <Code>GET /v2/cohorts/7/students</Code> and
          caches it for sixty seconds. If the call returns <Code>409 COHORT_LOCKED</Code>, the admissions ops
          console has frozen the roster for the intake and no writes will land.
        </Text>
      </Spec>
      <Row>
        <Spec label="failing identifier">
          <Text size="sm">
            Submission rejected: <Code tone="danger">solution.py</Code> exceeded the 2s limit.
          </Text>
        </Spec>
        <Spec label="passing identifier">
          <Text size="sm">
            All tests green for <Code tone="success">test_bfs.py</Code>.
          </Text>
        </Spec>
      </Row>
    </Stack>
}`,...(S=(y=c.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var T,g,B;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="header + copy · Python" wide>
        <CodeBlockGroup>
          <CodeBlockHeader>
            <span>services/lms/analytics/streaks.py</span>
            <CopyButton value={STREAKS} aria-label="Copy streaks.py to the clipboard" />
          </CodeBlockHeader>
          <CodeBlock>{STREAKS}</CodeBlock>
        </CodeBlockGroup>
      </Spec>
      <Spec label="header + meta · TypeScript" wide>
        <CodeBlockGroup>
          <CodeBlockHeader>
            <span>apps/faculty-portal/src/roster/overloaded.ts</span>
            <span className="tabular-nums">TypeScript · 5 lines</span>
          </CodeBlockHeader>
          <CodeBlock>{OVERLOADED}</CodeBlock>
        </CodeBlockGroup>
      </Spec>
      <Spec label="no header" wide>
        <CodeBlock>{'npm install @vectord/ssx-ui'}</CodeBlock>
      </Spec>
    </Stack>
}`,...(B=(g=d.parameters)==null?void 0:g.docs)==null?void 0:B.source}}};var x,w,v;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <Spec label="the five kinds, against the code surface (\`text-content-code\` for anything left plain)" wide>
        <CodeBlockGroup>
          <CodeBlockHeader>
            <span>tokens</span>
          </CodeBlockHeader>
          <CodeBlock>
            {KINDS.map(([kind, label], i) => <React.Fragment key={kind}>
                {i > 0 ? '\\n' : null}
                <CodeToken kind={kind}>{kind}</CodeToken>
                {'  '}
                <CodeToken kind="comment"># {label}</CodeToken>
              </React.Fragment>)}
          </CodeBlock>
        </CodeBlockGroup>
      </Spec>
      <Spec label="pre-tokenised children, in a real snippet" wide>
        <CodeBlockGroup>
          <CodeBlockHeader>
            <span>bfs.py</span>
            <span>Week 6 · Graphs</span>
          </CodeBlockHeader>
          <CodeBlock>
            <CodeToken kind="comment"># shortest unweighted path</CodeToken>
            {'\\n'}
            <K>def</K> <CodeToken kind="function">bfs</CodeToken>
            {'(graph, start):\\n    seen = {start}\\n    queue = deque([(start, '}
            <CodeToken kind="number">0</CodeToken>
            {')])\\n    '}
            <K>while</K>
            {' queue:\\n        node, dist = queue.popleft()\\n        '}
            <K>yield</K>
            {' node, dist\\n        '}
            <K>for</K> {'nxt '}
            <K>in</K>
            {' graph[node]:\\n            '}
            <K>if</K> {'nxt '}
            <K>not in</K>
            {' seen:\\n                seen.add(nxt)\\n                queue.append((nxt, dist + '}
            <CodeToken kind="number">1</CodeToken>
            {'))\\n    label = '}
            <CodeToken kind="string">&quot;visited&quot;</CodeToken>
          </CodeBlock>
        </CodeBlockGroup>
      </Spec>
    </Stack>
}`,...(v=(w=i.parameters)==null?void 0:w.docs)==null?void 0:v.source}}};export{d as Block,c as Inline,s as Playground,i as SyntaxTokens,W as __namedExportsOrder,V as default};
