import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as i}from"./iframe-x0Jblw-q.js";import{f,o,t}from"./reference-primitives-Dou5L4az.js";import{c,d,n as s,u}from"./trading-components-Cj8enram.js";var l,a,r,e,p,m;function h(){return(h=n((()=>{f(),d(),l=i(),a=[{symbol:`GOLD JUN FUT`,side:`Long`,quantity:`2 lots`,average:`72,235.00`,pnl:`+1,220.00`,pnlDirection:`up`},{symbol:`SILVER MAY FUT`,side:`Short`,quantity:`1 lot`,average:`86,710.00`,pnl:`−290.00`,pnlDirection:`down`}],r=[{id:`symbol`,label:`Instrument`,render:n=>n.symbol},{id:`side`,label:`Side`,render:n=>l.jsx(t,{tone:n.side===`Long`?`positive`:`negative`,children:n.side})},{id:`quantity`,label:`Net quantity`,align:`end`,render:n=>n.quantity},{id:`average`,label:`Average price`,align:`end`,render:n=>l.jsx(`span`,{className:`aetram-number`,children:n.average})},{id:`pnl`,label:`Unrealized P&L`,align:`end`,render:n=>l.jsx(`span`,{className:n.pnlDirection===`up`?`aetram-market-positive`:`aetram-market-negative`,children:n.pnl})}],e={title:`Patterns/Trading/Portfolio & Risk`,parameters:{docs:{description:{component:`Synthetic portfolio pattern combining exposure summaries, risk context, and accessible position data. Values are not account data.`}}}},p={render:()=>l.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gap:16},children:[l.jsxs(`header`,{children:[l.jsx(`h1`,{style:{marginBottom:4,fontSize:24},children:`Positions & risk`}),l.jsx(`p`,{className:`aetram-help`,style:{marginBottom:0},children:`Indicative specimen · INR · as of 14:32:08`})]}),l.jsxs(`section`,{"aria-label":`Portfolio summary`,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:12},children:[l.jsx(o,{label:`Day P&L`,value:`+930.00`,change:`+0.42%`,changeTone:`positive`,detail:`INR · indicative`}),l.jsx(o,{label:`Open exposure`,value:`2.84L`,detail:`INR · gross`,accent:`gold`}),l.jsx(o,{label:`Available margin`,value:`₹32,000`,change:`68% utilized`,changeTone:`neutral`})]}),l.jsx(s,{tone:`warning`,title:`Margin utilization is elevated`,children:`Estimated available margin may change with market movement and broker rules. Check the live account before placing additional orders.`}),l.jsxs(`section`,{className:`aetram-card`,"aria-labelledby":`risk-heading`,style:{display:`grid`,gap:14,padding:18},children:[l.jsxs(`div`,{children:[l.jsx(`h2`,{id:`risk-heading`,style:{marginBottom:4,fontSize:15},children:`Risk utilization`}),l.jsx(`p`,{className:`aetram-help`,style:{marginBottom:0},children:`Label the metric, current amount, limit, and severity in addition to the visual meter.`})]}),l.jsx(c,{label:`Used margin`,value:68,detail:`₹68,000 used of ₹100,000 available`})]}),l.jsx(u,{caption:`Open positions · synthetic rows`,columns:r,rows:a,getRowKey:n=>n.symbol})]})},m=[`PositionOverview`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ display: 'grid', gap: 16 }}>
      <header>
        <h1 style={{ marginBottom: 4, fontSize: 24 }}>Positions & risk</h1>
        <p className="aetram-help" style={{ marginBottom: 0 }}>
          Indicative specimen · INR · as of 14:32:08
        </p>
      </header>

      <section
        aria-label="Portfolio summary"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: 12,
        }}
      >
        <MetricCard label="Day P&L" value="+930.00" change="+0.42%" changeTone="positive" detail="INR · indicative" />
        <MetricCard label="Open exposure" value="2.84L" detail="INR · gross" accent="gold" />
        <MetricCard label="Available margin" value="₹32,000" change="68% utilized" changeTone="neutral" />
      </section>

      <InlineAlert tone="warning" title="Margin utilization is elevated">
        Estimated available margin may change with market movement and broker rules. Check the live
        account before placing additional orders.
      </InlineAlert>

      <section
        className="aetram-card"
        aria-labelledby="risk-heading"
        style={{ display: 'grid', gap: 14, padding: 18 }}
      >
        <div>
          <h2 id="risk-heading" style={{ marginBottom: 4, fontSize: 15 }}>
            Risk utilization
          </h2>
          <p className="aetram-help" style={{ marginBottom: 0 }}>
            Label the metric, current amount, limit, and severity in addition to the visual meter.
          </p>
        </div>
        <RiskMeter label="Used margin" value={68} detail="₹68,000 used of ₹100,000 available" />
      </section>

      <TradingTable
        caption="Open positions · synthetic rows"
        columns={columns}
        rows={positions}
        getRowKey={(position) => position.symbol}
      />
    </main>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as PositionOverview,m as __namedExportsOrder,e as default};