import React, { useMemo, useState } from "react";     
const starterProducts = [
  { name: "Athena Pro Bloom", brand: "Athena", category: "Base Nutrient", size: 25, unit: "lb", price: 92.99 },
  { name: "Athena Pro Grow", brand: "Athena", category: "Base Nutrient", size: 25, unit: "lb", price: 92.99 },
  { name: "Athena Pro Core", brand: "Athena", category: "Base Nutrient", size: 25, unit: "lb", price: 92.99 },
  { name: "Athena Bloom A", brand: "Athena", category: "Base Nutrient", size: 1, unit: "gal", price: 44.99 },
  { name: "Athena Bloom B", brand: "Athena", category: "Base Nutrient", size: 1, unit: "gal", price: 44.99 },
  { name: "Athena CaMg", brand: "Athena", category: "Cal-Mag", size: 1, unit: "gal", price: 39.99 },
  { name: "Power Si Original", brand: "Power Si", category: "Silica / Additive", size: 1000, unit: "mL", price: 79.99 },
  { name: "Power Si Bloom", brand: "Power Si", category: "Silica / Additive", size: 1000, unit: "mL", price: 59.99 },
  { name: "Jacks 321 Part A", brand: "Jacks", category: "Base Nutrient", size: 25, unit: "lb", price: 89.99 },
  { name: "Jacks 321 Part B", brand: "Jacks", category: "Calcium Nitrate", size: 25, unit: "lb", price: 69.99 },
  { name: "Jacks 321 Epsom Salt", brand: "Jacks", category: "Magnesium Sulfate", size: 25, unit: "lb", price: 39.99 },
  { name: "Front Row Ag Part A", brand: "Front Row Ag", category: "Base Nutrient", size: 25, unit: "lb", price: 119.99 },
  { name: "Front Row Ag Part B", brand: "Front Row Ag", category: "Base Nutrient", size: 25, unit: "lb", price: 119.99 },
  { name: "Front Row Ag Bloom", brand: "Front Row Ag", category: "Bloom Booster", size: 25, unit: "lb", price: 129.99 },
  { name: "Canna Coco A", brand: "Canna", category: "Base Nutrient", size: 1000, unit: "mL", price: 18.99 },
  { name: "Canna Coco B", brand: "Canna", category: "Base Nutrient", size: 1000, unit: "mL", price: 18.99 },
  { name: "Botanicare Cal-Mag Plus", brand: "Botanicare", category: "Cal-Mag", size: 946, unit: "mL", price: 24.99 },
  { name: "General Hydroponics FloraMicro", brand: "General Hydroponics", category: "Base Nutrient", size: 1, unit: "gal", price: 42.99 },
  { name: "General Hydroponics FloraBloom", brand: "General Hydroponics", category: "Base Nutrient", size: 1, unit: "gal", price: 42.99 },
  { name: "General Hydroponics FloraGro", brand: "General Hydroponics", category: "Base Nutrient", size: 1, unit: "gal", price: 42.99 },
  { name: "Mammoth P", brand: "Mammoth", category: "Microbes", size: 500, unit: "mL", price: 79.99 },
  { name: "Recharge", brand: "Real Growers", category: "Microbes", size: 16, unit: "oz", price: 49.99 },
  { name: "Fish Sh!t", brand: "Fish Head Farms", category: "Microbes", size: 1000, unit: "mL", price: 89.99 },
  { name: "Rootwise Mycrobe Complete", brand: "Rootwise", category: "Microbes", size: 8, unit: "oz", price: 54.99 },
  { name: "BuildASoil Craft Blend", brand: "BuildASoil", category: "Dry Amendment", size: 44, unit: "lb", price: 119.99 },
  { name: "Gaia Green Power Bloom", brand: "Gaia Green", category: "Dry Amendment", size: 10, unit: "kg", price: 69.99 },
  { name: "Gaia Green All Purpose", brand: "Gaia Green", category: "Dry Amendment", size: 10, unit: "kg", price: 69.99 },
  { name: "pH Down", brand: "General Hydroponics", category: "pH Control", size: 1, unit: "gal", price: 34.99 },
  { name: "pH Up", brand: "General Hydroponics", category: "pH Control", size: 1, unit: "gal", price: 34.99 }
];

const today = new Date().toISOString().slice(0, 10);

function createId(prefix) {
  return prefix + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value || 0));
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(Number(value || 0));
}

function costPerUnit(product) {
  const price = Number(product.price || 0);
  const size = Number(product.size || 0);
  return size > 0 ? price / size : 0;
}

function calculateCosts(run, products, feedLogs, pots, lights, materials) {
  let nutrientCost = 0;
  const spendByProduct = {};

  feedLogs.forEach((log) => {
    const product = products.find((item) => item.id === log.productId);
    if (!product) return;
    const cost = Number(log.amountUsed || 0) * costPerUnit(product);
    nutrientCost += cost;
    spendByProduct[product.name] = (spendByProduct[product.name] || 0) + cost;
  });

  const potCost = pots.reduce((sum, pot) => {
    const uses = Math.max(Number(pot.expectedUses || 1), 1);
    return sum + (Number(pot.quantity || 0) * Number(pot.costEach || 0)) / uses;
  }, 0);

  const lightEquipmentCost = lights.reduce((sum, light) => {
    const runs = Math.max(Number(light.expectedRuns || 1), 1);
    return sum + (Number(light.quantity || 0) * Number(light.purchasePriceEach || 0)) / runs;
  }, 0);

  const lightElectricityCost = lights.reduce((sum, light) => {
    const kwh = (Number(light.watts || 0) * Number(light.quantity || 0) * Number(light.hoursPerDay || 0) * Number(light.daysUsed || 0)) / 1000;
    return sum + kwh * Number(light.electricityRate || 0);
  }, 0);

  const materialCost = materials.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.costEach || 0), 0);
  const totalRunCost = nutrientCost + potCost + lightEquipmentCost + lightElectricityCost + materialCost;
  const plantCount = Number(run.plantCount || 0);
  const projectedYieldGrams = Number(run.projectedYieldGrams || 0);

  return {
    nutrientCost,
    potCost,
    lightEquipmentCost,
    lightElectricityCost,
    materialCost,
    totalRunCost,
    costPerPlant: plantCount > 0 ? totalRunCost / plantCount : 0,
    costPerGram: projectedYieldGrams > 0 ? totalRunCost / projectedYieldGrams : 0,
    spendByProduct
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState("run");
  const [runs, setRuns] = useState([
    {
      id: "run1",
      name: "Room A - First Cost Run",
      cultivar: "Permanent Marker",
      room: "Room A",
      startDate: today,
      stage: "Flower",
      plantCount: 120,
      projectedYieldGrams: 12000
    }
  ]);
  const [activeRunId, setActiveRunId] = useState("run1");
  const run = runs.find((item) => item.id === activeRunId) || runs[0];

  const [products, setProducts] = useState([
    { id: "p1", name: "Athena Pro Bloom", brand: "Athena", category: "Base Nutrient", size: 25, unit: "lb", price: 92.99, source: "starter" },
    { id: "p2", name: "Power Si Bloom", brand: "Power Si", category: "Silica / Additive", size: 1000, unit: "mL", price: 59.99, source: "starter" }
  ]);

  const [feedLogs, setFeedLogs] = useState([
    { id: "f1", date: today, productId: "p1", amountUsed: 2.5, unit: "lb", gallonsMixed: 100, plantsFed: 120, notes: "Base bloom feed" },
    { id: "f2", date: today, productId: "p2", amountUsed: 250, unit: "mL", gallonsMixed: 100, plantsFed: 120, notes: "Bloom additive" }
  ]);

  const [pots, setPots] = useState([{ id: "pot1", name: "3-gallon fabric pot", quantity: 120, costEach: 2.4, expectedUses: 4 }]);
  const [lights, setLights] = useState([{ id: "light1", name: "650W LED Bar Light", quantity: 10, watts: 650, purchasePriceEach: 650, expectedRuns: 20, hoursPerDay: 18, daysUsed: 60, electricityRate: 0.15 }]);
  const [materials, setMaterials] = useState([{ id: "m1", name: "Coco / Media", category: "Medium", quantity: 120, costEach: 8.5 }]);

  const summary = useMemo(() => calculateCosts(run, products, feedLogs, pots, lights, materials), [run, products, feedLogs, pots, lights, materials]);

  const portfolioSummary = useMemo(() => {
    return runs.reduce((totals, currentRun) => {
      const runSummary = calculateCosts(currentRun, products, feedLogs, pots, lights, materials);
      return {
        totalRunCost: totals.totalRunCost + runSummary.totalRunCost,
        nutrientCost: totals.nutrientCost + runSummary.nutrientCost,
        plantCount: totals.plantCount + Number(currentRun.plantCount || 0),
        projectedYieldGrams: totals.projectedYieldGrams + Number(currentRun.projectedYieldGrams || 0)
      };
    }, { totalRunCost: 0, nutrientCost: 0, plantCount: 0, projectedYieldGrams: 0 });
  }, [runs, products, feedLogs, pots, lights, materials]);

  function setRun(updatedRun) {
    setRuns((prev) => prev.map((item) => item.id === activeRunId ? { ...item, ...updatedRun } : item));
  }

  function addRun() {
    const newRun = {
      id: createId("run"),
      name: "New Crop Run",
      cultivar: "",
      room: "",
      startDate: today,
      stage: "Veg",
      plantCount: 0,
      projectedYieldGrams: 0
    };
    setRuns((prev) => [newRun, ...prev]);
    setActiveRunId(newRun.id);
    setActiveTab("run");
  }

  function deleteRun(id) {
    setRuns((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (remaining.length === 0) {
        const fallback = { id: createId("run"), name: "New Crop Run", cultivar: "", room: "", startDate: today, stage: "Veg", plantCount: 0, projectedYieldGrams: 0 };
        setActiveRunId(fallback.id);
        return [fallback];
      }
      if (id === activeRunId) setActiveRunId(remaining[0].id);
      return remaining;
    });
  }

  function addProduct(product) { setProducts((prev) => [{ ...product, id: createId("product") }, ...prev]); }
  function updateProduct(id, updated) { setProducts((prev) => prev.map((item) => item.id === id ? { ...item, ...updated } : item)); }
  function deleteProduct(id) {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setFeedLogs((prev) => prev.filter((log) => log.productId !== id));
  }

  function addFeedLog(log) { setFeedLogs((prev) => [{ ...log, id: createId("feed") }, ...prev]); }
  function updateFeedLog(id, updated) { setFeedLogs((prev) => prev.map((item) => item.id === id ? { ...item, ...updated } : item)); }
  function deleteFeedLog(id) { setFeedLogs((prev) => prev.filter((item) => item.id !== id)); }

  function addPot(pot) { setPots((prev) => [{ ...pot, id: createId("pot") }, ...prev]); }
  function updatePot(id, updated) { setPots((prev) => prev.map((item) => item.id === id ? { ...item, ...updated } : item)); }
  function deletePot(id) { setPots((prev) => prev.filter((item) => item.id !== id)); }

  function addLight(light) { setLights((prev) => [{ ...light, id: createId("light") }, ...prev]); }
  function updateLight(id, updated) { setLights((prev) => prev.map((item) => item.id === id ? { ...item, ...updated } : item)); }
  function deleteLight(id) { setLights((prev) => prev.filter((item) => item.id !== id)); }

  function addMaterial(material) { setMaterials((prev) => [{ ...material, id: createId("material") }, ...prev]); }
  function updateMaterial(id, updated) { setMaterials((prev) => prev.map((item) => item.id === id ? { ...item, ...updated } : item)); }
  function deleteMaterial(id) { setMaterials((prev) => prev.filter((item) => item.id !== id)); }

  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Grow Cost AI</p>
          <h1 style={styles.title}>Crop Run Cost Control</h1>
          <p style={styles.subtitle}>A streamlined dashboard for owners and master growers to track true crop run spending.</p>
        </div>
        <div style={styles.badge}>Working MVP</div>
      </section>

      <section style={styles.statGrid}>
        <StatCard label="Selected Run Cost" value={formatMoney(summary.totalRunCost)} />
        <StatCard label="Cost Per Plant" value={formatMoney(summary.costPerPlant)} />
        <StatCard label="Cost Per Gram" value={formatMoney(summary.costPerGram)} />
        <StatCard label="All Runs Total" value={formatMoney(portfolioSummary.totalRunCost)} />
      </section>

      <section style={styles.navRow}>
        <Tab id="run" activeTab={activeTab} setActiveTab={setActiveTab}>Run Setup</Tab>
        <Tab id="products" activeTab={activeTab} setActiveTab={setActiveTab}>Products</Tab>
        <Tab id="feeding" activeTab={activeTab} setActiveTab={setActiveTab}>Feed Log</Tab>
        <Tab id="costs" activeTab={activeTab} setActiveTab={setActiveTab}>Pots / Lights / Materials</Tab>
        <Tab id="summary" activeTab={activeTab} setActiveTab={setActiveTab}>Summary</Tab>
      </section>

      {activeTab === "run" && (
        <section style={styles.oneCol}>
          <Card title="Crop Run Setup">
            <RunSelector runs={runs} activeRunId={activeRunId} setActiveRunId={setActiveRunId} addRun={addRun} deleteRun={deleteRun} />
            <RunForm run={run} setRun={setRun} />
          </Card>
        </section>
      )}

      {activeTab === "products" && (
        <section style={styles.twoColWideLeft}>
          <Card title="Add Product">
            <ProductModule products={products} onAddProduct={addProduct} />
          </Card>
          <Card title="Saved Product Library">
            <ProductLibrary products={products} onUpdate={updateProduct} onDelete={deleteProduct} />
          </Card>
        </section>
      )}

      {activeTab === "feeding" && (
        <section style={styles.twoCol}>
          <Card title="Log Feeding">
            <FeedLogForm products={products} run={run} onAddFeedLog={addFeedLog} />
          </Card>
          <Card title="Feed History">
            <FeedLogTable logs={feedLogs} products={products} onUpdate={updateFeedLog} onDelete={deleteFeedLog} />
          </Card>
        </section>
      )}

      {activeTab === "costs" && (
        <section style={styles.oneCol}>
          <Card title="Run Cost Items">
            <CostItemsPanel
              pots={pots}
              lights={lights}
              materials={materials}
              onAddPot={addPot}
              onUpdatePot={updatePot}
              onDeletePot={deletePot}
              onAddLight={addLight}
              onUpdateLight={updateLight}
              onDeleteLight={deleteLight}
              onAddMaterial={addMaterial}
              onUpdateMaterial={updateMaterial}
              onDeleteMaterial={deleteMaterial}
            />
          </Card>
        </section>
      )}

      {activeTab === "summary" && (
        <section style={styles.twoCol}>
          <Card title="Owner / Grow Lead Summary">
            <SummaryTable summary={summary} />
          </Card>
          <Card title="Spend By Product">
            <ProductSpendTable spendByProduct={summary.spendByProduct} />
          </Card>
        </section>
      )}
    </main>
  );
}

function Tab({ id, activeTab, setActiveTab, children }) {
  const active = activeTab === id;
  return <button type="button" style={active ? styles.activeTab : styles.tab} onClick={() => setActiveTab(id)}>{children}</button>;
}

function Card({ title, children }) {
  return <section style={styles.card}><h2 style={styles.cardTitle}>{title}</h2>{children}</section>;
}

function StatCard({ label, value }) {
  return <div style={styles.statCard}><p style={styles.statLabel}>{label}</p><strong style={styles.statValue}>{value}</strong></div>;
}

function RunSelector({ runs, activeRunId, setActiveRunId, addRun, deleteRun }) {
  return <div style={styles.runSelector}>
    <label style={styles.label}>
      <span style={styles.labelText}>Selected Run</span>
      <select value={activeRunId} onChange={(event) => setActiveRunId(event.target.value)} style={styles.input}>
        {runs.map((run) => <option key={run.id} value={run.id}>{run.name}</option>)}
      </select>
    </label>
    <button type="button" style={styles.primaryButton} onClick={addRun}>Add Run</button>
    {runs.length > 1 && <button type="button" style={styles.dangerButton} onClick={() => deleteRun(activeRunId)}>Delete Run</button>}
    <p style={styles.muted}>Totals update instantly when you add, delete, or edit runs and cost items.</p>
  </div>;
}

function RunForm({ run, setRun }) {
  function update(event) {
    const name = event.target.name;
    const value = event.target.type === "number" ? Number(event.target.value) : event.target.value;
    setRun({ ...run, [name]: value });
  }

  return <div style={styles.formGrid}>
    <Input label="Run Name" name="name" value={run.name} onChange={update} />
    <Input label="Cultivar / Crop" name="cultivar" value={run.cultivar} onChange={update} />
    <Input label="Room / Zone" name="room" value={run.room} onChange={update} />
    <Input label="Start Date" name="startDate" type="date" value={run.startDate} onChange={update} />
    <Input label="Stage" name="stage" value={run.stage} onChange={update} />
    <Input label="Plant Count" name="plantCount" type="number" value={run.plantCount} onChange={update} />
    <Input label="Projected Yield, grams" name="projectedYieldGrams" type="number" value={run.projectedYieldGrams} onChange={update} />
  </div>;
}

function ProductModule({ onAddProduct }) {
  const [query, setQuery] = useState("");
  const [manual, setManual] = useState({ name: "", brand: "", category: "Base Nutrient", size: 1, unit: "mL", price: 0, source: "manual" });
  const results = starterProducts.filter((product) => (product.name + " " + product.brand + " " + product.category).toLowerCase().includes(query.toLowerCase())).slice(0, 9);

  function updateManual(field, value) { setManual({ ...manual, [field]: value }); }
  function saveManual() {
    if (!manual.name) return;
    onAddProduct(manual);
    setManual({ name: "", brand: "", category: "Base Nutrient", size: 1, unit: "mL", price: 0, source: "manual" });
  }

  return <div style={styles.stack}>
    <Input label="Search Common Grow Products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Athena, Jacks, Canna, Power Si, Cal-Mag..." />
    {query.length > 0 && <div style={styles.results}>{results.length === 0 && <p style={styles.muted}>No starter match. Add it manually below.</p>}{results.map((product) => <button type="button" key={product.name} style={styles.resultButton} onClick={() => onAddProduct({ ...product, source: "search" })}><span>{product.brand} - {product.name}</span><span>{product.size} {product.unit} / {formatMoney(product.price)}</span></button>)}</div>}
    <h3 style={styles.smallHeading}>Manual Product Entry</h3>
    <div style={styles.formGridCompact}>
      <Input label="Product" value={manual.name} onChange={(event) => updateManual("name", event.target.value)} />
      <Input label="Brand / Vendor" value={manual.brand} onChange={(event) => updateManual("brand", event.target.value)} />
      <Input label="Category" value={manual.category} onChange={(event) => updateManual("category", event.target.value)} />
      <Input label="Size" type="number" value={manual.size} onChange={(event) => updateManual("size", Number(event.target.value))} />
      <Input label="Unit" value={manual.unit} onChange={(event) => updateManual("unit", event.target.value)} />
      <Input label="Price" type="number" value={manual.price} onChange={(event) => updateManual("price", Number(event.target.value))} />
    </div>
    <button type="button" style={styles.primaryButton} onClick={saveManual}>Save Product</button>
  </div>;
}

function ProductLibrary({ products, onUpdate, onDelete }) {
  return <div style={styles.tableStack}>{products.map((product) => <ProductRow key={product.id} product={product} onUpdate={onUpdate} onDelete={onDelete} />)}</div>;
}

function ProductRow({ product, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(product);
  const costUnit = costPerUnit(product);

  function save() { onUpdate(product.id, draft); setEditing(false); }
  if (editing) return <div style={styles.editBox}><div style={styles.formGridCompact}><Input label="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /><Input label="Brand" value={draft.brand} onChange={(e) => setDraft({ ...draft, brand: e.target.value })} /><Input label="Category" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /><Input label="Size" type="number" value={draft.size} onChange={(e) => setDraft({ ...draft, size: Number(e.target.value) })} /><Input label="Unit" value={draft.unit} onChange={(e) => setDraft({ ...draft, unit: e.target.value })} /><Input label="Price" type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} /></div><div style={styles.actionRow}><button style={styles.primarySmall} onClick={save}>Save</button><button style={styles.secondarySmall} onClick={() => setEditing(false)}>Cancel</button></div></div>;

  return <div style={styles.tableRow}><div><strong>{product.name}</strong><p style={styles.muted}>{product.brand || "No brand"} • {product.category} • {product.size} {product.unit} • {formatMoney(product.price)} • {formatMoney(costUnit)}/{product.unit}</p></div><div style={styles.actionRow}><button style={styles.secondarySmall} onClick={() => { setDraft(product); setEditing(true); }}>Edit</button><button style={styles.dangerSmall} onClick={() => onDelete(product.id)}>Delete</button></div></div>;
}

function FeedLogForm({ products, run, onAddFeedLog }) {
  const [log, setLog] = useState({ date: today, productId: products[0] ? products[0].id : "", amountUsed: 1, unit: "mL", gallonsMixed: 1, plantsFed: run.plantCount, notes: "" });
  function update(event) { const name = event.target.name; const value = event.target.type === "number" ? Number(event.target.value) : event.target.value; setLog({ ...log, [name]: value }); }
  function submit() { if (!log.productId) return; onAddFeedLog(log); setLog({ ...log, amountUsed: 1, notes: "" }); }

  return <div style={styles.formGridCompact}>
    <label style={styles.label}><span style={styles.labelText}>Product</span><select name="productId" value={log.productId} onChange={update} style={styles.input}>{products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label>
    <Input label="Date" name="date" type="date" value={log.date} onChange={update} />
    <Input label="Amount Used" name="amountUsed" type="number" value={log.amountUsed} onChange={update} />
    <Input label="Unit" name="unit" value={log.unit} onChange={update} />
    <Input label="Gallons" name="gallonsMixed" type="number" value={log.gallonsMixed} onChange={update} />
    <Input label="Plants Fed" name="plantsFed" type="number" value={log.plantsFed} onChange={update} />
    <Input label="Notes" name="notes" value={log.notes} onChange={update} />
    <button type="button" style={styles.primaryButton} onClick={submit}>Log Feeding</button>
  </div>;
}

function FeedLogTable({ logs, products, onUpdate, onDelete }) {
  return <div style={styles.tableStack}>{logs.map((log) => <FeedLogRow key={log.id} log={log} products={products} onUpdate={onUpdate} onDelete={onDelete} />)}</div>;
}

function FeedLogRow({ log, products, onUpdate, onDelete }) {
  const product = products.find((item) => item.id === log.productId);
  const cost = product ? Number(log.amountUsed || 0) * costPerUnit(product) : 0;
  return <div style={styles.tableRow}><div><strong>{product ? product.name : "Unknown Product"}</strong><p style={styles.muted}>{log.date} • {formatNumber(log.amountUsed)} {log.unit} • {log.gallonsMixed} gal • {log.plantsFed} plants • {formatMoney(cost)}</p></div><div style={styles.actionRow}><button style={styles.dangerSmall} onClick={() => onDelete(log.id)}>Delete</button></div></div>;
}

function CostItemsPanel(props) {
  return <div style={styles.costGrid}>
    <CostGroup title="Pots / Containers" type="pot" fields={["name", "quantity", "costEach", "expectedUses"]} items={props.pots} onAdd={props.onAddPot} onUpdate={props.onUpdatePot} onDelete={props.onDeletePot} template={{ name: "", quantity: 1, costEach: 0, expectedUses: 1 }} />
    <CostGroup title="Lights / Electricity" type="light" fields={["name", "quantity", "watts", "purchasePriceEach", "expectedRuns", "hoursPerDay", "daysUsed", "electricityRate"]} items={props.lights} onAdd={props.onAddLight} onUpdate={props.onUpdateLight} onDelete={props.onDeleteLight} template={{ name: "", quantity: 1, watts: 650, purchasePriceEach: 0, expectedRuns: 10, hoursPerDay: 18, daysUsed: 60, electricityRate: 0.15 }} />
    <CostGroup title="Other Materials" type="material" fields={["name", "category", "quantity", "costEach"]} items={props.materials} onAdd={props.onAddMaterial} onUpdate={props.onUpdateMaterial} onDelete={props.onDeleteMaterial} template={{ name: "", category: "Medium", quantity: 1, costEach: 0 }} />
  </div>;
}

function CostGroup({ title, fields, items, onAdd, onUpdate, onDelete, template }) {
  const [draft, setDraft] = useState(template);
  function update(field, rawValue) { const value = typeof draft[field] === "number" ? Number(rawValue) : rawValue; setDraft({ ...draft, [field]: value }); }
  function submit() { if (!draft.name) return; onAdd(draft); setDraft(template); }
  return <div style={styles.innerPanel}><h3 style={styles.smallHeading}>{title}</h3><div style={styles.singleFormGrid}>{fields.map((field) => <Input key={field} label={field} type={typeof draft[field] === "number" ? "number" : "text"} value={draft[field]} onChange={(event) => update(field, event.target.value)} />)}<button type="button" style={styles.primaryButton} onClick={submit}>Add</button></div><div style={styles.tableStack}>{items.map((item) => <CostItemRow key={item.id} item={item} fields={fields} onUpdate={onUpdate} onDelete={onDelete} />)}</div></div>;
}

function CostItemRow({ item, fields, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item);
  function save() { onUpdate(item.id, draft); setEditing(false); }
  if (editing) return <div style={styles.editBox}><div style={styles.singleFormGrid}>{fields.map((field) => <Input key={field} label={field} type={typeof draft[field] === "number" ? "number" : "text"} value={draft[field]} onChange={(e) => setDraft({ ...draft, [field]: typeof draft[field] === "number" ? Number(e.target.value) : e.target.value })} />)}</div><div style={styles.actionRow}><button style={styles.primarySmall} onClick={save}>Save</button><button style={styles.secondarySmall} onClick={() => setEditing(false)}>Cancel</button></div></div>;
  return <div style={styles.tableRow}><div><strong>{item.name}</strong><p style={styles.muted}>{Object.entries(item).filter(([key]) => key !== "id" && key !== "name").map(([key, value]) => `${key}: ${value}`).join(" • ")}</p></div><div style={styles.actionRow}><button style={styles.secondarySmall} onClick={() => { setDraft(item); setEditing(true); }}>Edit</button><button style={styles.dangerSmall} onClick={() => onDelete(item.id)}>Delete</button></div></div>;
}

function SummaryTable({ summary }) {
  const rows = [["Nutrients", summary.nutrientCost], ["Pots / Containers", summary.potCost], ["Light Equipment", summary.lightEquipmentCost], ["Light Electricity", summary.lightElectricityCost], ["Other Materials", summary.materialCost], ["Total Run Cost", summary.totalRunCost], ["Cost Per Plant", summary.costPerPlant], ["Cost Per Gram", summary.costPerGram]];
  return <div style={styles.tableStack}>{rows.map((row) => <div key={row[0]} style={styles.tableRow}><span style={styles.tableMuted}>{row[0]}</span><strong style={styles.goldText}>{formatMoney(row[1])}</strong></div>)}</div>;
}

function ProductSpendTable({ spendByProduct }) {
  const rows = Object.entries(spendByProduct);
  return <div style={styles.tableStack}>{rows.length === 0 && <p style={styles.muted}>No product spend yet.</p>}{rows.map(([name, spend]) => <div key={name} style={styles.tableRow}><strong>{name}</strong><span style={styles.goldText}>{formatMoney(spend)}</span></div>)}</div>;
}

function Input({ label, ...props }) {
  return <label style={styles.label}><span style={styles.labelText}>{label}</span><input style={styles.input} {...props} /></label>;
}

const styles = {
  page: { minHeight: "100vh", background: "#0d100c", color: "#f8f3df", padding: "28px", fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" },
  hero: { display: "flex", justifyContent: "space-between", gap: "24px", alignItems: "center", maxWidth: "1180px", margin: "0 auto 20px", padding: "32px", border: "1px solid rgba(248, 243, 223, 0.12)", borderRadius: "28px", background: "linear-gradient(135deg, rgba(212,175,55,.16), rgba(21,26,19,.92))", boxShadow: "0 20px 70px rgba(0,0,0,.3)" },
  eyebrow: { color: "#d4af37", textTransform: "uppercase", letterSpacing: ".18em", fontWeight: 800, fontSize: "12px", margin: "0 0 10px" },
  title: { fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 0.95, margin: 0, fontWeight: 950, letterSpacing: "-0.06em" },
  subtitle: { color: "#bdb59c", maxWidth: "760px", fontSize: "17px", marginTop: "16px" },
  badge: { border: "1px solid #d4af37", color: "#d4af37", padding: "14px 18px", borderRadius: "999px", background: "rgba(212,175,55,.14)", fontWeight: 900, whiteSpace: "nowrap" },
  statGrid: { maxWidth: "1180px", margin: "0 auto 16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" },
  navRow: { maxWidth: "1180px", margin: "0 auto 16px", display: "flex", gap: "10px", flexWrap: "wrap" },
  tab: { cursor: "pointer", border: "1px solid rgba(248,243,223,.14)", color: "#bdb59c", background: "#151a13", borderRadius: "999px", padding: "11px 14px", fontWeight: 800 },
  activeTab: { cursor: "pointer", border: "1px solid #d4af37", color: "#151100", background: "#d4af37", borderRadius: "999px", padding: "11px 14px", fontWeight: 900 },
  oneCol: { maxWidth: "1180px", margin: "0 auto 16px" },
  twoCol: { maxWidth: "1180px", margin: "0 auto 16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "14px" },
  twoColWideLeft: { maxWidth: "1180px", margin: "0 auto 16px", display: "grid", gridTemplateColumns: "minmax(340px, .8fr) minmax(420px, 1.2fr)", gap: "14px" },
  card: { border: "1px solid rgba(248, 243, 223, 0.12)", background: "rgba(21,26,19,.92)", borderRadius: "24px", padding: "20px", boxShadow: "0 14px 42px rgba(0,0,0,.22)" },
  statCard: { border: "1px solid rgba(248, 243, 223, 0.12)", background: "rgba(21,26,19,.92)", borderRadius: "24px", padding: "20px", boxShadow: "0 14px 42px rgba(0,0,0,.22)" },
  statLabel: { color: "#bdb59c", margin: "0 0 8px" },
  statValue: { color: "#d4af37", fontSize: "28px" },
  cardTitle: { fontSize: "18px", margin: "0 0 14px", color: "#f8f3df", fontWeight: 850 },
  smallHeading: { color: "#d4af37", margin: "12px 0 10px", fontSize: "16px" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "12px" },
  formGridCompact: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" },
  singleFormGrid: { display: "grid", gridTemplateColumns: "1fr", gap: "10px" },
  costGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" },
  innerPanel: { background: "rgba(255,255,255,.025)", border: "1px solid rgba(248, 243, 223, 0.10)", borderRadius: "18px", padding: "14px", display: "grid", gap: "12px" },
  stack: { display: "grid", gap: "12px" },
  label: { display: "grid", gap: "6px" },
  labelText: { color: "#bdb59c", fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: ".08em" },
  input: { width: "100%", boxSizing: "border-box", background: "#1d2419", border: "1px solid rgba(248, 243, 223, 0.12)", color: "#f8f3df", borderRadius: "12px", padding: "10px 11px", outline: "none" },
  primaryButton: { cursor: "pointer", border: "1px solid #d4af37", color: "#151100", background: "#d4af37", fontWeight: 900, borderRadius: "12px", padding: "11px 13px" },
  results: { display: "grid", gap: "8px", maxHeight: "260px", overflow: "auto" },
  resultButton: { cursor: "pointer", border: "1px solid rgba(212,175,55,.45)", color: "#f8f3df", background: "#1d2419", fontWeight: 800, borderRadius: "12px", padding: "11px 13px", display: "flex", justifyContent: "space-between", gap: "12px", textAlign: "left" },
  muted: { color: "#bdb59c", margin: "4px 0 0", fontSize: "13px" },
  tableStack: { display: "grid", gap: "8px" },
  tableRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", border: "1px solid rgba(248, 243, 223, 0.12)", borderRadius: "14px", padding: "11px 12px", background: "rgba(255,255,255,.025)", flexWrap: "wrap" },
  editBox: { border: "1px solid rgba(212,175,55,.35)", borderRadius: "14px", padding: "12px", background: "rgba(212,175,55,.06)", display: "grid", gap: "10px" },
  actionRow: { display: "flex", gap: "8px", flexWrap: "wrap" },
  primarySmall: { cursor: "pointer", border: "1px solid #d4af37", color: "#151100", background: "#d4af37", borderRadius: "10px", padding: "8px 10px", fontWeight: 900 },
  secondarySmall: { cursor: "pointer", border: "1px solid rgba(248,243,223,.18)", color: "#f8f3df", background: "#1d2419", borderRadius: "10px", padding: "8px 10px", fontWeight: 800 },
  dangerSmall: { cursor: "pointer", border: "1px solid rgba(255,100,100,.45)", color: "#ffd1d1", background: "rgba(120,20,20,.3)", borderRadius: "10px", padding: "8px 10px", fontWeight: 800 },
  dangerButton: { cursor: "pointer", border: "1px solid rgba(255,100,100,.45)", color: "#ffd1d1", background: "rgba(120,20,20,.3)", borderRadius: "12px", padding: "11px 13px", fontWeight: 900 },
  runSelector: { display: "grid", gridTemplateColumns: "minmax(220px, 1fr) auto auto", gap: "10px", alignItems: "end", marginBottom: "18px" },
  tableMuted: { color: "#bdb59c" },
  goldText: { color: "#d4af37" }
};
