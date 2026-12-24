import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-x0Jblw-q.js";import{A as e,a,j as i,o}from"./blocks--dzni7Ip.js";function r(n){let t={h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Start here/Governance`}),`
`,c.jsx(t.h1,{id:`system-governance`,children:`System governance`}),`
`,c.jsx(t.p,{children:`The system is curated and reviewed; the component count is not the measure of quality. Product teams
keep their runtime components independent and adopt approved rules deliberately.`}),`
`,c.jsx(t.h2,{id:`maturity-labels`,children:`Maturity labels`}),`
`,c.jsx(t.p,{children:`| Label | Meaning |
| --- | --- |
| Observed | Exists in a current code theme, screen, or reviewed source |
| Proposed | A documented system direction awaiting design and engineering review |
| Verified | Rendered and checked in the intended product context, with accessibility evidence |
| Approved | Design and engineering owners have accepted it for product adoption |
| Deprecated | No longer recommended; migration guidance is documented |`}),`
`,c.jsxs(t.p,{children:[`Storybook examples in this first trading catalog are `,c.jsx(t.strong,{children:`proposed reference specimens`}),`, not approved
production components. Source-derived token values remain `,c.jsx(t.strong,{children:`observed`}),` until reconciled and approved.`]}),`
`,c.jsx(t.h2,{id:`change-process`,children:`Change process`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`State the problem, affected product/surface, and users.`}),`
`,c.jsx(t.li,{children:`Check whether an existing token, component, or pattern can cover it.`}),`
`,c.jsx(t.li,{children:`Propose the semantics, states, accessibility behavior, and product-specific exceptions.`}),`
`,c.jsx(t.li,{children:`Add or update a Storybook example with empty/loading/error/disabled states where applicable.`}),`
`,c.jsx(t.li,{children:`Review with design and engineering owners; verify contrast, keyboard use, and responsive behavior.`}),`
`,c.jsx(t.li,{children:`Mark the guidance approved only after product-context validation. Migrate app implementations
separately and gradually.`}),`
`]}),`
`,c.jsx(t.h2,{id:`contribution-rules`,children:`Contribution rules`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Never import a sibling app's UI into this docs workspace.`}),`
`,c.jsx(t.li,{children:`Never make Storybook reference components a shared runtime package by accident.`}),`
`,c.jsx(t.li,{children:`Keep Trade Mode density and interaction needs distinct from Invest Mode.`}),`
`,c.jsx(t.li,{children:`Use synthetic market/account data only.`}),`
`,c.jsx(t.li,{children:`Preserve user appearance and density preferences when adopting guidance.`}),`
`,c.jsx(t.li,{children:`Document why a new token or component is needed and list its supported states.`}),`
`,c.jsx(t.li,{children:`Prefer semantic tokens over one-off hex values. Document intentional exceptions.`}),`
`]}),`
`,c.jsx(t.h2,{id:`review-ownership`,children:`Review ownership`}),`
`,c.jsx(t.p,{children:`Design and engineering owners review changes to tokens, component APIs, financial meaning,
accessibility behavior, and maturity status. Product teams remain responsible for their separate
implementations and rollout.`})]})}function s(n={}){let{wrapper:t}={...i(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(r,{...n})}):r(n)}var c;function l(){return(l=n((()=>{c=t(),e(),o()})))()}l();export{s as default};