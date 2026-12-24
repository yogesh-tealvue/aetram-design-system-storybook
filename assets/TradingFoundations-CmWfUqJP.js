import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-x0Jblw-q.js";import{A as e,a,j as i,o}from"./blocks--dzni7Ip.js";function r(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Foundations/Trading`}),`
`,c.jsx(t.h1,{id:`trading-foundations`,children:`Trading foundations`}),`
`,c.jsx(t.p,{children:`Rules for presenting live, delayed, and user-entered financial data in the Trade Mode interface.
This page defines documentation guidance; it does not authorize a product-screen change.`}),`
`,c.jsx(t.h2,{id:`information-hierarchy`,children:`Information hierarchy`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instrument identity`}),` — display name, exchange, contract/expiry, and product type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quote`}),` — last price with currency/unit and an explicit freshness state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Action`}),` — buy/sell side, quantity, order type, and any required price.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Risk`}),` — available funds, margin requirement, exposure, and warning state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Confirmation`}),` — a final, readable summary before a consequential submission.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Never put a price or action in isolation if its instrument, unit, or freshness could be ambiguous.`}),`
`,c.jsx(t.h2,{id:`financial-number-formatting`,children:`Financial number formatting`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Use tabular numerals and align prices/quantities to the right in dense tables.`}),`
`,c.jsx(t.li,{children:`Preserve the exchange's valid tick precision. Do not round order-entry values for visual neatness.`}),`
`,c.jsxs(t.li,{children:[`Show the unit/currency at the point of use: for example `,c.jsx(t.code,{children:`INR`}),`, `,c.jsx(t.code,{children:`USD / troy oz`}),`, `,c.jsx(t.code,{children:`kg`}),`, `,c.jsx(t.code,{children:`lots`}),`, or
`,c.jsx(t.code,{children:`shares`}),` as applicable.`]}),`
`,c.jsxs(t.li,{children:[`Use a minus sign for losses (`,c.jsx(t.code,{children:`−`}),`) and show a leading plus for gains (`,c.jsx(t.code,{children:`+`}),`). A direction symbol is
supplementary, never the only signal.`]}),`
`,c.jsx(t.li,{children:`Keep quantity and total distinct. Do not rely on red/green to explain side or status.`}),`
`]}),`
`,c.jsx(t.h2,{id:`quote-freshness-and-market-state`,children:`Quote freshness and market state`}),`
`,c.jsx(t.p,{children:`Always communicate whether values are live, delayed, stale, unavailable, or indicative. Keep
connection and exchange state separate: a connected client does not imply an open market.`}),`
`,c.jsx(t.p,{children:`| State | Required treatment |
| --- | --- |
| Live | Show a concise live/updated cue and update timestamp where the context requires it |
| Delayed | Label as delayed with source/time when known; never imply executable pricing |
| Stale | Keep the last value visibly marked stale and block or re-confirm price-sensitive actions |
| Unavailable | Preserve layout and show a recoverable empty/error state; never invent a quote |
| Indicative | Label as indicative and explain that it is not a guaranteed fill price |`}),`
`,c.jsx(t.h2,{id:`buy-sell-and-market-movement`,children:`Buy, sell, and market movement`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Buy and Sell always have visible text labels.`}),`
`,c.jsx(t.li,{children:`Buy/sell action color may reinforce intent but must not be the only distinction.`}),`
`,c.jsx(t.li,{children:`Positive/negative colors describe price or P&L direction, not account health or recommendation.`}),`
`,c.jsx(t.li,{children:`Gold is the Aetram brand/action accent. It never means “profitable,” “safe,” or “buy.”`}),`
`,c.jsx(t.li,{children:`Pair color with signs, text labels, accessible names, or another non-color cue.`}),`
`]}),`
`,c.jsx(t.h2,{id:`dense-terminal-layout`,children:`Dense terminal layout`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Use compact density for watchlists, market depth, orders, and positions; keep primary controls
large enough to identify and operate.`}),`
`,c.jsx(t.li,{children:`Prefer persistent column headers, stable numeric alignment, and row-level hover/focus over heavy
separators.`}),`
`,c.jsx(t.li,{children:`Preserve important context when panels collapse or when the viewport narrows.`}),`
`,c.jsx(t.li,{children:`Keep toolbars and chart controls logically grouped; keyboard order follows visual order.`}),`
`]}),`
`,c.jsx(t.h2,{id:`trading-interaction-safety`,children:`Trading interaction safety`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Validate quantity, tick size, price range, funds, and order-type requirements before review.`}),`
`,c.jsx(t.li,{children:`Keep inline validation adjacent to the field and describe how to correct it.`}),`
`,c.jsx(t.li,{children:`A review step summarizes instrument, side, quantity, order type, price, and estimated value.`}),`
`,c.jsx(t.li,{children:`Final submission is a distinct action from review. Do not make a click or keypress silently submit.`}),`
`,c.jsx(t.li,{children:`Disable unavailable actions with a visible reason; do not use disabled styling as the only explanation.`}),`
`,c.jsx(t.li,{children:`Provide deterministic cancel/close behavior and keyboard focus restoration for dialogs.`}),`
`]}),`
`,c.jsx(t.h2,{id:`operational-states-are-part-of-the-design`,children:`Operational states are part of the design`}),`
`,c.jsx(t.p,{children:`Document each component in default, hover, focus, pressed/selected, disabled, loading, empty, stale,
error, and recovery states where applicable. An error must not erase user-entered values unless that
is required for safety.`}),`
`,c.jsx(t.h2,{id:`accessibility-baseline`,children:`Accessibility baseline`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Target WCAG 2.2 AA, including contrast and visible focus.`}),`
`,c.jsx(t.li,{children:`Support keyboard-only use and announce changing order/connection states without overwhelming
assistive technology with market ticks.`}),`
`,c.jsx(t.li,{children:`Use semantic tables for tabular data, including captions and scoped headers.`}),`
`,c.jsxs(t.li,{children:[`Associate input hints/errors with the relevant field; use `,c.jsx(t.code,{children:`aria-invalid`}),` for validation errors.`]}),`
`,c.jsx(t.li,{children:`Respect reduced motion and avoid animation as the only way to communicate live updates.`}),`
`]}),`
`,c.jsx(t.p,{children:`All figures in this Storybook are synthetic. Do not add credentials, account details, broker
responses, or production market feeds to stories.`})]})}function s(n={}){let{wrapper:t}={...i(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(r,{...n})}):r(n)}var c;function l(){return(l=n((()=>{c=t(),e(),o()})))()}l();export{s as default};