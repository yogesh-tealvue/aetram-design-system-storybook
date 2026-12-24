import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-x0Jblw-q.js";import{A as e,a,j as i,o}from"./blocks--dzni7Ip.js";function r(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Foundations/Cross-platform parity`}),`
`,c.jsx(t.h1,{id:`cross-platform-parity`,children:`Cross-platform parity`}),`
`,c.jsxs(t.p,{children:[`This Storybook is the visual and interaction reference for the web specimens. It can show narrow
screen adaptations, but it does `,c.jsx(t.strong,{children:`not`}),` render Flutter widgets. Flutter remains a separate runtime
implementation.`]}),`
`,c.jsx(t.h2,{id:`keep-the-design-contract-uniform`,children:`Keep the design contract uniform`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Reuse semantic token roles for surfaces, text, borders, focus, brand emphasis, market movement, and
action states. Platform code may express them as CSS variables or Dart constants, but the meaning
and reviewed values should match.`}),`
`,c.jsx(t.li,{children:`Keep typography roles, number alignment, spacing scale, corner radii, and control states aligned.`}),`
`,c.jsx(t.li,{children:`Keep interaction contracts consistent: labels, validation timing, disabled reasons, confirmation
steps, and loading/error/empty recovery should not change just because the implementation changes.`}),`
`,c.jsx(t.li,{children:`Use the same synthetic scenarios in web and Flutter reviews so the same state can be compared.`}),`
`,c.jsx(t.li,{children:`A Flutter widget should be implemented with Flutter-native controls and semantics. Do not import
or attempt to wrap React components as runtime Flutter UI.`}),`
`]}),`
`,c.jsx(t.h2,{id:`adapt-the-layout-do-not-just-shrink-it`,children:`Adapt the layout; do not just shrink it`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.code,{children:`Mobile reference`}),` stories to inspect intended information priority at phone width.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Collapse multi-column workspaces into a deliberate reading order. Keep the active instrument and
market freshness visible near the relevant data.`}),`
`,c.jsx(t.li,{children:`Reflow filters and toolbars into a clear vertical sequence; avoid clipped controls.`}),`
`,c.jsx(t.li,{children:`Keep dense tables horizontally scrollable only when columns must remain comparable. Otherwise,
prefer an explicitly designed row/card summary.`}),`
`,c.jsx(t.li,{children:`Keep charts legible with fewer labels and persistent summary values. Preserve an accessible data
table or text summary for the plotted values.`}),`
`,c.jsx(t.li,{children:`Preserve all key values and text cues when color, hover, or desktop-only layout is unavailable.`}),`
`,c.jsx(t.li,{children:`Use comfortable platform-appropriate touch targets (generally 44–48 logical pixels) and account
for safe areas, software keyboards, and device text scaling in the Flutter implementation.`}),`
`]}),`
`,c.jsx(t.h2,{id:`parity-review-checklist`,children:`Parity review checklist`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Review the same story in desktop and phone-width layouts.`}),`
`,c.jsx(t.li,{children:`Compare semantic token values and text hierarchy with the Flutter build.`}),`
`,c.jsx(t.li,{children:`Verify keyboard/focus behavior on web and screen-reader/touch semantics on each platform.`}),`
`,c.jsx(t.li,{children:`Check representative default, selected, disabled, loading, empty, error, and recovery states.`}),`
`,c.jsx(t.li,{children:`Capture Flutter golden tests or screenshots at matching sizes for visual regression; Storybook
screenshots alone cannot prove Flutter parity.`}),`
`]}),`
`,c.jsx(t.p,{children:`The mobile specimens are layout references, not a promise that a production Flutter screen has
already been implemented or validated.`})]})}function s(n={}){let{wrapper:t}={...i(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(r,{...n})}):r(n)}var c;function l(){return(l=n((()=>{c=t(),e(),o()})))()}l();export{s as default};