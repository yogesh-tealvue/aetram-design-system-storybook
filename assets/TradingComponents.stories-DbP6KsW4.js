import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as g}from"./iframe-x0Jblw-q.js";import{f,n as p,o,t}from"./reference-primitives-Dou5L4az.js";import{a,c,d,i,l,n as m,o as e,r,s,t as h,u}from"./trading-components-Cj8enram.js";var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{f(),d(),_=g(),v=[{id:`ORD-1042`,instrument:`GOLD JUN FUT`,side:`Buy`,quantity:`2`,price:`72,845.00`,state:`working`},{id:`ORD-1041`,instrument:`SILVER MAY FUT`,side:`Sell`,quantity:`5`,price:`86,420.00`,state:`partial`},{id:`ORD-1038`,instrument:`GOLD MINI JUN`,side:`Buy`,quantity:`1`,price:`72,810.00`,state:`filled`}],y=[{id:`instrument`,label:`Instrument`,render:n=>n.instrument},{id:`side`,label:`Side`,render:n=>_.jsx(t,{tone:n.side===`Buy`?`positive`:`negative`,children:n.side})},{id:`quantity`,label:`Qty`,align:`end`,render:n=>n.quantity},{id:`price`,label:`Limit price`,align:`end`,render:n=>_.jsx(`span`,{className:`aetram-number`,children:n.price})},{id:`status`,label:`Status`,render:n=>_.jsx(a,{state:n.state})}],b={title:`Components/Trading`,parameters:{docs:{description:{component:`Docs-only financial UI primitives. Examples use synthetic values and have no market-data or broker connection.`}}}},x={render:()=>_.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gap:16,maxWidth:1e3},children:[_.jsx(s,{name:`Gold`,symbol:`GOLD JUN FUT`,venue:`MCX · June contract`,last:`72,845.00`,change:`+0.84% · +610.00`,changeDirection:`up`,marketState:`open`}),_.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:10},children:[_.jsx(i,{state:`pre-open`}),_.jsx(i,{state:`closed`}),_.jsx(i,{state:`halted`}),_.jsx(e,{value:`0.00%`,direction:`unchanged`,label:`Session change`})]}),_.jsx(`p`,{className:`aetram-data-note`,children:`Specimen only. Show venue, contract month, unit, and quote freshness alongside live values.`})]})},S={render:()=>_.jsx(`main`,{className:`aetram-specimen`,style:{maxWidth:480},children:_.jsx(h,{lastPrice:`72,845.00`,asks:[{price:`72,850.00`,quantity:`12`,total:`29`,depth:34},{price:`72,849.00`,quantity:`8`,total:`17`,depth:22},{price:`72,848.00`,quantity:`9`,total:`9`,depth:14}],bids:[{price:`72,844.00`,quantity:`10`,total:`10`,depth:18},{price:`72,843.00`,quantity:`6`,total:`16`,depth:28},{price:`72,842.00`,quantity:`14`,total:`30`,depth:42}]})})},C={render:()=>_.jsxs(`main`,{className:`aetram-specimen`,style:{maxWidth:1050},children:[_.jsxs(`header`,{style:{display:`flex`,justifyContent:`space-between`,gap:16,marginBottom:14},children:[_.jsxs(`div`,{children:[_.jsx(`h1`,{style:{marginBottom:4,fontSize:22},children:`Working orders`}),_.jsx(`p`,{className:`aetram-help`,style:{marginBottom:0},children:`Order status is always shown with a text label.`})]}),_.jsx(p,{variant:`secondary`,children:`Refresh`})]}),_.jsx(u,{caption:`Illustrative order book`,columns:y,rows:v,getRowKey:n=>n.id})]})},w={render:()=>_.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(240px, 1fr))`,gap:14,maxWidth:920},children:[_.jsx(o,{label:`Open gold position`,value:`2 lots`,change:`+1,220.00`,changeTone:`positive`,detail:`Unrealized P&L · INR`,accent:`gold`}),_.jsxs(`section`,{className:`aetram-card`,style:{display:`grid`,gap:16,padding:18},children:[_.jsxs(`div`,{children:[_.jsx(`h2`,{style:{marginBottom:4,fontSize:15},children:`Margin utilization`}),_.jsx(`p`,{className:`aetram-help`,style:{marginBottom:0},children:`Explain limits in text; do not rely on the meter color alone.`})]}),_.jsx(c,{label:`Used margin`,value:68,detail:`₹68,000 of ₹100,000`})]})]})},T={render:()=>_.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gap:12,maxWidth:820},children:[_.jsx(m,{tone:`warning`,title:`Price protection`,children:`This indicative price may change before order confirmation.`}),_.jsx(m,{tone:`error`,title:`Order rejected`,children:`Available margin is below the required amount. Review funds or reduce quantity.`}),_.jsx(l,{title:`No open positions`,description:`Positions will appear here after an order is filled.`,action:_.jsx(p,{variant:`outline`,children:`Explore markets`})})]})},E={render:()=>_.jsxs(`main`,{className:`aetram-specimen`,style:{display:`grid`,gap:12,maxWidth:700},children:[_.jsx(`h1`,{style:{marginBottom:0,fontSize:22},children:`Loading market data`}),_.jsx(r,{}),_.jsx(`p`,{className:`aetram-data-note`,children:`Skeletons are temporary structure, not progress indicators. Announce loading once and keep the surrounding workspace stable.`})]})},D={render:()=>_.jsx(`main`,{className:`aetram-specimen`,style:{maxWidth:900},children:_.jsx(u,{caption:`Today's orders`,columns:y,rows:[],getRowKey:n=>n.id,emptyMessage:`No orders for this session.`})})},O=[`QuoteAndMarketState`,`OrderBook`,`OrdersTable`,`PositionAndRisk`,`FeedbackAndEmptyStates`,`LoadingState`,`EmptyTable`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ display: 'grid', gap: 16, maxWidth: 1000 }}>
      <QuoteHeader
        name='Gold'
        symbol="GOLD JUN FUT"
        venue="MCX · June contract"
        last="72,845.00"
        change="+0.84% · +610.00"
        changeDirection="up"
        marketState="open"
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <MarketStatus state="pre-open" />
        <MarketStatus state="closed" />
        <MarketStatus state="halted" />
        <PriceChange value="0.00%" direction="unchanged" label="Session change" />
      </div>
      <p className="aetram-data-note">
        Specimen only. Show venue, contract month, unit, and quote freshness alongside live values.
      </p>
    </main>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ maxWidth: 480 }}>
      <DepthBook
        lastPrice="72,845.00"
        asks={[
          { price: '72,850.00', quantity: '12', total: '29', depth: 34 },
          { price: '72,849.00', quantity: '8', total: '17', depth: 22 },
          { price: '72,848.00', quantity: '9', total: '9', depth: 14 },
        ]}
        bids={[
          { price: '72,844.00', quantity: '10', total: '10', depth: 18 },
          { price: '72,843.00', quantity: '6', total: '16', depth: 28 },
          { price: '72,842.00', quantity: '14', total: '30', depth: 42 },
        ]}
      />
    </main>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ maxWidth: 1050 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 14 }}>
        <div>
          <h1 style={{ marginBottom: 4, fontSize: 22 }}>Working orders</h1>
          <p className="aetram-help" style={{ marginBottom: 0 }}>
            Order status is always shown with a text label.
          </p>
        </div>
        <Button variant="secondary">Refresh</Button>
      </header>
      <TradingTable
        caption="Illustrative order book"
        columns={orderColumns}
        rows={orders}
        getRowKey={(row) => row.id}
      />
    </main>
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main
      className="aetram-specimen"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 14,
        maxWidth: 920,
      }}
    >
      <MetricCard
        label="Open gold position"
        value="2 lots"
        change="+1,220.00"
        changeTone="positive"
        detail="Unrealized P&L · INR"
        accent="gold"
      />
      <section className="aetram-card" style={{ display: 'grid', gap: 16, padding: 18 }}>
        <div>
          <h2 style={{ marginBottom: 4, fontSize: 15 }}>Margin utilization</h2>
          <p className="aetram-help" style={{ marginBottom: 0 }}>
            Explain limits in text; do not rely on the meter color alone.
          </p>
        </div>
        <RiskMeter label="Used margin" value={68} detail="₹68,000 of ₹100,000" />
      </section>
    </main>
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ display: 'grid', gap: 12, maxWidth: 820 }}>
      <InlineAlert tone="warning" title="Price protection">
        This indicative price may change before order confirmation.
      </InlineAlert>
      <InlineAlert tone="error" title="Order rejected">
        Available margin is below the required amount. Review funds or reduce quantity.
      </InlineAlert>
      <StatePanel
        title="No open positions"
        description="Positions will appear here after an order is filled."
        action={<Button variant="outline">Explore markets</Button>}
      />
    </main>
  ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ display: 'grid', gap: 12, maxWidth: 700 }}>
      <h1 style={{ marginBottom: 0, fontSize: 22 }}>Loading market data</h1>
      <LoadingRows />
      <p className="aetram-data-note">
        Skeletons are temporary structure, not progress indicators. Announce loading once and keep
        the surrounding workspace stable.
      </p>
    </main>
  ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <main className="aetram-specimen" style={{ maxWidth: 900 }}>
      <TradingTable
        caption="Today's orders"
        columns={orderColumns}
        rows={[]}
        getRowKey={(row) => row.id}
        emptyMessage="No orders for this session."
      />
    </main>
  ),
}`,...D.parameters?.docs?.source}}}})))()}k();export{D as EmptyTable,T as FeedbackAndEmptyStates,E as LoadingState,S as OrderBook,C as OrdersTable,w as PositionAndRisk,x as QuoteAndMarketState,O as __namedExportsOrder,b as default};