import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n as e}from"./iframe-x0Jblw-q.js";import{a,d,f,i,l,n as c,u}from"./reference-primitives-Dou5L4az.js";function s(){let[n,t]=o.useState(!0),[e,a]=o.useState(!0);return r.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gap:20,maxWidth:720},children:[r.jsxs(`section`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(220px, 1fr))`,gap:16},"aria-label":`Labeled form controls`,children:[r.jsx(l,{id:`control-order-type`,label:`Order type`,defaultValue:`limit`,options:[{value:`limit`,label:`Limit`},{value:`market`,label:`Market`},{value:`stop-limit`,label:`Stop limit`},{value:`stop-market`,label:`Stop market`}],hint:`Available order types depend on the instrument.`}),r.jsx(d,{id:`control-limit-price`,label:`Limit price (INR)`,type:`number`,defaultValue:`72845`,step:`0.05`})]}),r.jsxs(`section`,{className:`aetram-card`,style:{display:`grid`,gap:16,padding:16},children:[r.jsx(i,{id:`control-confirm-warning`,label:`Acknowledge price warning`,description:`Required before continuing with this illustrative flow.`,defaultChecked:!0}),r.jsx(u,{id:`control-price-alerts`,label:`Price alerts`,description:n?`Alerts are enabled for this specimen.`:`Alerts are paused.`,checked:n,onChange:n=>t(n.target.checked)}),r.jsx(u,{id:`control-order-confirmation`,label:`Confirm before submission`,description:`Keep consequential actions explicit.`,checked:e,onChange:n=>a(n.target.checked)})]})]})}var o,r,p,m,h,g;function _(){return(_=n((()=>{o=t(),f(),r=e(),p={title:`Components/Controls`,parameters:{docs:{description:{component:`Control API and interaction specimens for forms. Inputs remain native, labeled, keyboard-operable, and isolated from product services.`}}}},m={render:()=>r.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gap:18,maxWidth:820},children:[r.jsxs(`section`,{children:[r.jsx(`h1`,{style:{marginBottom:8,fontSize:22},children:`Button hierarchy and size`}),r.jsx(`p`,{className:`aetram-help`,children:`One primary action per local decision area. Use clear labels; icon-only actions require an accessible name.`}),r.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:10,alignItems:`center`},children:[r.jsx(c,{size:`small`,variant:`secondary`,children:`Compact`}),r.jsx(c,{children:`Default`}),r.jsx(c,{size:`large`,children:`High emphasis`}),r.jsx(a,{label:`Add instrument`,title:`Add instrument`,children:`+`}),r.jsx(a,{label:`More order actions`,title:`More order actions`,children:`⋯`})]})]}),r.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:10},children:[r.jsx(c,{side:`buy`,children:`Buy`}),r.jsx(c,{side:`sell`,children:`Sell`}),r.jsx(c,{variant:`outline`,children:`Add alert`}),r.jsx(c,{variant:`ghost`,children:`Cancel`}),r.jsx(c,{disabled:!0,children:`Unavailable`})]})]})},h={render:()=>r.jsx(s,{})},g=[`ButtonsAndIconActions`,`FormControls`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ display: 'grid', gap: 18, maxWidth: 820 }}>
      <section>
        <h1 style={{ marginBottom: 8, fontSize: 22 }}>Button hierarchy and size</h1>
        <p className="aetram-help">
          One primary action per local decision area. Use clear labels; icon-only actions require an
          accessible name.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <Button size="small" variant="secondary">
            Compact
          </Button>
          <Button>Default</Button>
          <Button size="large">High emphasis</Button>
          <IconButton label="Add instrument" title="Add instrument">
            +
          </IconButton>
          <IconButton label="More order actions" title="More order actions">
            ⋯
          </IconButton>
        </div>
      </section>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <Button side="buy">Buy</Button>
        <Button side="sell">Sell</Button>
        <Button variant="outline">Add alert</Button>
        <Button variant="ghost">Cancel</Button>
        <Button disabled>Unavailable</Button>
      </div>
    </main>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <InputControls />,
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as ButtonsAndIconActions,h as FormControls,g as __namedExportsOrder,p as default};