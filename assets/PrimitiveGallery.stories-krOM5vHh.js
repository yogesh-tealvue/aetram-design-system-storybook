import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as l,n as e}from"./iframe-x0Jblw-q.js";import{c,d,f,n as s,o,r,t}from"./reference-primitives-Dou5L4az.js";function u(){return h.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:10,alignItems:`center`},children:[h.jsx(s,{children:`Primary action`}),h.jsx(s,{variant:`secondary`,children:`Secondary`}),h.jsx(s,{variant:`outline`,children:`Gold outline`}),h.jsx(s,{variant:`ghost`,children:`Quiet action`}),h.jsx(s,{side:`buy`,children:`Buy`}),h.jsx(s,{side:`sell`,children:`Sell`}),h.jsx(s,{disabled:!0,children:`Unavailable`})]})}function i(){return h.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8,alignItems:`center`},children:[h.jsx(t,{tone:`gold`,children:`Bullion · XAU`}),h.jsx(t,{children:`Market open`}),h.jsx(t,{tone:`positive`,children:`+1.42%`}),h.jsx(t,{tone:`negative`,children:`−0.48%`}),h.jsx(t,{tone:`info`,children:`Delayed`})]})}function a(){return h.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(210px, 1fr))`,gap:16,maxWidth:680},children:[h.jsx(d,{id:`ds-account-reference`,label:`Account reference`,placeholder:`Enter reference`,hint:`Use the reference shown on your statement.`}),h.jsx(d,{id:`ds-order-quantity`,label:`Quantity`,type:`number`,defaultValue:0,error:`Enter a quantity greater than zero.`}),h.jsx(d,{id:`ds-disabled-field`,label:`Read-only value`,value:`1,245.80`,readOnly:!0})]})}function p(){let[n,l]=m.useState(`day`);return h.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:14,maxWidth:900},children:[h.jsxs(r,{title:`Bullion watch`,eyebrow:`Market overview`,description:`Illustrative component composition; values are synthetic.`,accent:`gold`,children:[h.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8,marginBottom:16},children:[h.jsx(t,{tone:`gold`,children:`Gold · spot`}),h.jsx(t,{children:`USD / troy oz`})]}),h.jsx(c,{label:`Price chart period`,value:n,onChange:l,options:[{value:`day`,label:`1D`},{value:`week`,label:`1W`},{value:`month`,label:`1M`}]})]}),h.jsx(o,{label:`Indicative gold price`,value:`2,341.60`,change:`+0.84%`,changeTone:`positive`,detail:`USD / troy oz · delayed specimen`,accent:`gold`})]})}var m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{m=l(),f(),h=e(),g={title:`Components/Primitives`,parameters:{docs:{description:{component:`Small docs-only reference primitives for the Aetram design language. These are not imported by Trade Mode or Invest Mode and are not a shared runtime UI package.`}}}},_={render:()=>h.jsxs(`section`,{className:`aetram-specimen`,style:{maxWidth:960,margin:`0 auto`},children:[h.jsx(`h1`,{style:{marginBottom:8,fontSize:26},children:`Buttons`}),h.jsx(`p`,{className:`aetram-help`,style:{marginBottom:20},children:`Gold carries primary brand emphasis. Buy and Sell retain explicit labels and market semantics.`}),h.jsx(u,{})]})},v={render:()=>h.jsxs(`section`,{className:`aetram-specimen`,style:{maxWidth:960,margin:`0 auto`},children:[h.jsx(`h1`,{style:{marginBottom:8,fontSize:26},children:`Badges and status`}),h.jsx(`p`,{className:`aetram-help`,style:{marginBottom:20},children:`Use gold for product or instrument identity; reserve positive and negative tones for data.`}),h.jsx(i,{})]})},y={render:()=>h.jsxs(`section`,{className:`aetram-specimen`,style:{maxWidth:960,margin:`0 auto`},children:[h.jsx(`h1`,{style:{marginBottom:8,fontSize:26},children:`Form fields`}),h.jsx(`p`,{className:`aetram-help`,style:{marginBottom:20},children:`Persistent labels, visible helper text, and field-associated validation.`}),h.jsx(a,{})]})},b={render:()=>h.jsxs(`section`,{className:`aetram-specimen`,style:{maxWidth:960,margin:`0 auto`},children:[h.jsx(`h1`,{style:{marginBottom:8,fontSize:26},children:`Surfaces and financial data`}),h.jsx(`p`,{className:`aetram-help`,style:{marginBottom:20},children:`Quiet neutral surfaces let the gold detail and financial values carry the hierarchy.`}),h.jsx(p,{})]})},x=[`Buttons`,`Badges`,`Fields`,`SurfacesAndData`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <section className="aetram-specimen" style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8, fontSize: 26 }}>Buttons</h1>
      <p className="aetram-help" style={{ marginBottom: 20 }}>
        Gold carries primary brand emphasis. Buy and Sell retain explicit labels and market semantics.
      </p>
      <ButtonExamples />
    </section>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <section className="aetram-specimen" style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8, fontSize: 26 }}>Badges and status</h1>
      <p className="aetram-help" style={{ marginBottom: 20 }}>
        Use gold for product or instrument identity; reserve positive and negative tones for data.
      </p>
      <StatusExamples />
    </section>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <section className="aetram-specimen" style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8, fontSize: 26 }}>Form fields</h1>
      <p className="aetram-help" style={{ marginBottom: 20 }}>
        Persistent labels, visible helper text, and field-associated validation.
      </p>
      <FieldExamples />
    </section>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <section className="aetram-specimen" style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8, fontSize: 26 }}>Surfaces and financial data</h1>
      <p className="aetram-help" style={{ marginBottom: 20 }}>
        Quiet neutral surfaces let the gold detail and financial values carry the hierarchy.
      </p>
      <SurfaceExamples />
    </section>
  ),
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Badges,_ as Buttons,y as Fields,b as SurfacesAndData,x as __namedExportsOrder,g as default};