import { useState, useEffect } from "react";

const EMAILJS_SERVICE_ID  = "service_2mp4ist";
const EMAILJS_TEMPLATE_ID = "template_4l4phuh";
const EMAILJS_PUBLIC_KEY  = "YREjE4LN9Cwe8Sqll";

// ─── Pricing Data — Three-component structure (all inc. VAT) ─────────────────
// Product costs per m² (varies by brand/range)
const productCosts = {
  "Amtico": {
    "First Woods/Stones":        { cost: 32, tier: 1, installType: "ws" },
    "First Laying Parquet":      { cost: 41, tier: 1, installType: "lp" },
    "Spacia Woods/Stones":       { cost: 47, tier: 2, installType: "ws" },
    "Spacia Laying Patterns":    { cost: 49, tier: 2, installType: "lp" },
    "Form Woods/Stones":         { cost: 66, tier: 3, installType: "ws" },
    "Form Laying Patterns":      { cost: 68, tier: 3, installType: "lp" },
    "Signature Woods/Stones":    { cost: 77, tier: 4, installType: "ws" },
    "Signature Laying Patterns": { cost: 79, tier: 4, installType: "lp_premium" },
  },
  "Karndean": {
    "Knight Tile Woods/Stones":       { cost: 32, tier: 1, installType: "ws" },
    "Knight Tile Parquet":            { cost: 37, tier: 1, installType: "lp" },
    "Van Gogh Woods/Stones":          { cost: 45, tier: 2, installType: "ws" },
    "Van Gogh Parquet/Herringbone":   { cost: 50, tier: 2, installType: "lp" },
    "Art Select Woods/Stones":        { cost: 62, tier: 3, installType: "ws" },
    "Art Select Parquet/Random Tile": { cost: 80, tier: 3, installType: "lp" },
    "Art Select Basketweave":         { cost: 87, tier: 3, installType: "lp_premium" },
  },
  "Invictus": {
    "Primus Woods/Stones":         { cost: 31, tier: 1, installType: "ws" },
    "Primus Parquet":              { cost: 37, tier: 1, installType: "lp" },
    "Maximus Woods/Stones":        { cost: 40, tier: 2, installType: "ws" },
    "Maximus Parquet/Herringbone": { cost: 45, tier: 2, installType: "lp" },
    "Ultimus Woods":               { cost: 50, tier: 3, installType: "ws" },
    "Ultimus Parquet/Herringbone": { cost: 55, tier: 3, installType: "lp" },
  },
  "J2": {
    "Natural Collection Woods/Stones": { cost: 38, tier: 2, installType: "ws" },
    "Natural Collection Parquet":      { cost: 43, tier: 2, installType: "lp" },
    "Natural Collection Basketweave":  { cost: 60, tier: 2, installType: "lp_premium" },
    "Iconic Collection Plank":                { cost: 38, tier: 2, installType: "ws" },
    "Iconic Collection Herringbone / Parquet": { cost: 43, tier: 2, installType: "lp" },
    "Iconic Collection Basketweave":          { cost: 55, tier: 2, installType: "lp_premium" },
  },
  "Floorify Gluedown": {
    "Planks & Tiles": { cost: 43, tier: 2, installType: "ws" },
    "Herringbone":    { cost: 47, tier: 2, installType: "lp" },
  },
};

// Click LVT products per m² (Floorify Click)
// click_ws = Click Plank/Tile, click_lp = Click Herringbone / Twist, click_chevron = Click Chevron
const clickProductCosts = {
  "Floorify Click": {
    "Planks & Small Tiles (4mm)":   { cost: 40, tier: 2,   installType: "click_ws" },
    "Long Planks (4mm)":            { cost: 45, tier: 2,   installType: "click_ws" },
    "Big Tiles (5.5mm)":            { cost: 53, tier: 3.5, installType: "click_ws" },
    "XL Planks (4.5mm)":            { cost: 55, tier: 3,   installType: "click_ws" },
    "Herringbone / Twist (4.5mm)":  { cost: 55, tier: 3,   installType: "click_lp" },
    "Chevron (6mm)":                { cost: 62, tier: 4,   installType: "click_chevron" },
  },
};

// ─── Click LVT Pricing (all inc. VAT) ────────────────────────────────────────
const clickUnderlays = {
  comfort:     { label: "Comfort Underlay",     cost: 6 },
  performance: { label: "Performance Underlay", cost: 8 },
};
const clickPrepCosts = {
  plyboarding: 20.00,   // Wood subfloor
  screeding:   18.50,   // Concrete subfloor
};
const clickLabourCosts = {
  click_ws:      15,   // Plank / Tile
  click_lp:      30,   // Herringbone / Twist
  click_chevron: 20,   // Chevron
};
const CLICK_MIN_INSTALL_CHARGE = 150;

// Subfloor materials costs per m² (same across all brands)
const materialsCosts = {
  screed:               19,
  gf_ply_screed:        33,
  upstairs_ply_feather: 22,
  grind_dpm_screed:     36,
  dpm_sandwich:         49,
};

// Installation labour costs per m² by install type and scenario
// ws = Woods/Stones, lp = Laying Pattern, lp_premium = Art Select Basketweave / Signature Laying Patterns
const labourCosts = {
  ws: {
    screed: 19, gf_ply_screed: 26, upstairs_ply_feather: 23, grind_dpm_screed: 24, dpm_sandwich: 26,
  },
  lp: {
    screed: 30, gf_ply_screed: 37, upstairs_ply_feather: 34, grind_dpm_screed: 35, dpm_sandwich: 37,
  },
  lp_premium: {
    screed: 35, gf_ply_screed: 42, upstairs_ply_feather: 39, grind_dpm_screed: 40, dpm_sandwich: 42,
  },
};

const MIN_INSTALL_CHARGE = 150;

// ─── Carpet Pricing Data (all inc. VAT) ──────────────────────────────────────
const carpetTiers = {
  "Budget":    { low: 10, high: 15, mid: 12.50 },
  "Economy":   { low: 15, high: 20, mid: 17.50 },
  "Mid Range": { low: 20, high: 30, mid: 25.00 },
  "Premium":   { low: 30, high: 50, mid: 40.00 },
  "Luxury":    { low: 50, high: 100, mid: 75.00 },
};

const carpetUnderlays = {
  "Existing underlay (reuse)": 0,
  "Budget — Super 10 (10mm)":              7,
  "Mid Range — Jazz 9mm / Granduro 11mm":  8,
  "Premium — Chromium 9mm / Dreamwalk 11mm": 10,
};

const carpetDoorBars = {
  "Existing door bars (reuse)": 0,
  "Standard": 10,
  "Premium":  15,
};

const CARPET_GRIPPER_PER_ROOM    = 20;
const CARPET_INSTALL_PER_M2      = 6;
const CARPET_INSTALL_MIN         = 60;
const CARPET_UPLIFT_PER_M2       = 5;
const CARPET_STAIRCASE_SURCHARGE = 60;
const CARPET_MISC_PER_M2         = 0.75;
const CARPET_ADMIN_FEE           = 20;
const CARPET_MATERIALS_DISCOUNT_THRESHOLD = 80;
const CARPET_MATERIALS_DISCOUNT_RATE      = 0.10;

function calculateCarpetEstimate(data) {
  const area = parseFloat(data.room_size_m2) || 0;
  const numRooms = (data.rooms ?? []).length || 1;

  // Carpet cost per m² and confidence
  let carpetLow, carpetHigh, confidence;
  if (data.carpet_price_mode === "exact" && data.carpet_exact_price) {
    const exact = parseFloat(data.carpet_exact_price);
    carpetLow = exact; carpetHigh = exact;
    confidence = "high";
  } else {
    const tier = carpetTiers[data.carpet_tier] ?? carpetTiers["Mid Range"];
    carpetLow = tier.low; carpetHigh = tier.high;
    confidence = "medium";
  }

  const underlayRate = carpetUnderlays[data.carpet_underlay] ?? 7;
  const doorBarRate  = carpetDoorBars[data.carpet_doorbar_type] ?? 10;
  const numDoorBars  = parseInt(data.carpet_doorbar_qty) || 0;
  const numStairs = (data.rooms ?? []).includes("Staircase") ? (parseInt(data.carpet_stair_qty) || 0) : 0;

  // Hidden 10% discount on materials only for jobs 80m² or over
  const materialsDiscount = area >= CARPET_MATERIALS_DISCOUNT_THRESHOLD ? (1 - CARPET_MATERIALS_DISCOUNT_RATE) : 1;

  const gripperCost   = CARPET_GRIPPER_PER_ROOM * numRooms * materialsDiscount;
  const underlayCost  = underlayRate * area * materialsDiscount;
  const doorBarCost   = doorBarRate * numDoorBars * materialsDiscount;
  const rawInstall    = CARPET_INSTALL_PER_M2 * area;
  const installCost   = Math.max(rawInstall, CARPET_INSTALL_MIN);
  const stairsCost    = CARPET_STAIRCASE_SURCHARGE * numStairs;
  const upliftCost    = 0;

  const fixedTotal = gripperCost + underlayCost + doorBarCost + installCost + stairsCost + upliftCost
    + (CARPET_MISC_PER_M2 * area) + CARPET_ADMIN_FEE;

  // Confidence multipliers inline (defined after this function but needed here)
  const multipliers = { high: { low: 0.95, high: 1.05 }, medium: { low: 0.95, high: 1.10 }, low: { low: 0.90, high: 1.30 } };
  const m = multipliers[confidence];

  let total_low  = roundEstimateLow(((carpetLow  * area) + fixedTotal) * m.low);
  let total_high = roundEstimateHigh(((carpetHigh * area) + fixedTotal) * m.high);

  return { total_low, total_high, confidence };
}

const confidenceMultipliers = {
  high:   { low: 0.95, high: 1.05 },
  medium: { low: 0.95, high: 1.10 },
  low:    { low: 0.90, high: 1.30 },
};

const roundEstimateLow  = (val) => Math.floor(val / 50) * 50;
const roundEstimateHigh = (val) => Math.ceil(val / 50) * 50;

const VOLUME_DISCOUNT_THRESHOLD = 50;
const VOLUME_DISCOUNT_RATE = 0.05;

const scenarioLabels = {
  gf_ply_screed:        "Timber Subfloor Preparation (Ground Floor)",
  upstairs_ply_feather: "Timber Subfloor Preparation (Upstairs)",
  mixed_wood:           "Mixed Timber Subfloor Preparation",
  grind_dpm_screed:     "Concrete Subfloor Preparation (New Build)",
  dpm_sandwich:         "Concrete Subfloor Preparation (Pre 1970)",
  screed:               "Concrete Subfloor Preparation (Post 1970)",
  mixed_concrete:       "Mixed Subfloor Preparation",
  mixed_concrete_age:   "Mixed Concrete Subfloor Preparation",
};

const scenarioDescriptions = {
  gf_ply_screed: `Materials supplied include:\n\n• Plywood to provide a suitable base over the existing timber subfloor.\n• Primer suitable for use prior to the application of levelling compounds.\n• Flexible smoothing compound to provide a stable, reinforced and level surface suitable for LVT installation.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  upstairs_ply_feather: `Materials supplied include:\n\n• Plywood to provide a suitable base over the existing timber subfloor.\n• Feather finishing compound for minor surface preparation and smoothing.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  mixed_wood: `Materials supplied include:\n\n• Plywood to provide a suitable base over the existing timber subfloor.\n• Primer and/or feather finishing compound as required for each floor level.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  grind_dpm_screed: `Materials supplied include:\n\n• Abrasive consumables for the mechanical scarification of the existing subfloor to remove surface contaminants and provide a suitable key.\n• Rapid drying waterproof surface membrane for the control of residual moisture.\n• Smoothing compound to provide a smooth, level surface suitable for LVT installation.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  dpm_sandwich: `Materials supplied include:\n\n• Base smoothing compound to regulate the subfloor and provide a suitable surface prior to application of the damp proof membrane.\n• Epoxy resin damp proof membrane for the control of residual moisture.\n• Grip primer suitable for application over cured epoxy DPM to promote adhesion of levelling compounds.\n• Smoothing compound to provide a smooth, level surface suitable for LVT installation.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  screed: `Materials supplied include:\n\n• Primer suitable for use prior to the application of levelling compounds.\n• Smoothing compound to provide a smooth, level surface suitable for LVT installation.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  mixed_concrete_age: `Materials supplied include:\n\n• Base smoothing compound and epoxy resin damp proof membrane as required.\n• Grip primer suitable for application over cured epoxy DPM.\n• Abrasive consumables for mechanical scarification where required.\n• Rapid drying waterproof surface membrane where required.\n• Smoothing compound to provide a smooth, level surface suitable for LVT installation.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
  mixed_concrete: `Materials supplied include:\n\n• Plywood or appropriate subfloor preparation materials as required.\n• Damp proof membrane and/or smoothing compounds as required for each subfloor type.\n• Recommended LVT adhesive suitable for the installation of LVT flooring.\n\nAll materials supplied in accordance with manufacturer recommendations.`,
};

function deriveScenario({ subfloor_type, floor_level, is_new_build, property_age }) {
  if (subfloor_type === "wood") {
    if (floor_level === "mixed")    return { scenario: "mixed_wood",           confidence: "medium" };
    if (floor_level === "upstairs") return { scenario: "upstairs_ply_feather", confidence: "high" };
    return                                 { scenario: "gf_ply_screed",         confidence: "high" };
  }
  if (subfloor_type === "concrete") {
    if (is_new_build)                      return { scenario: "grind_dpm_screed",  confidence: "high" };
    if (property_age === "pre_1970")       return { scenario: "dpm_sandwich",      confidence: "high" };
    if (property_age === "post_1970")      return { scenario: "screed",            confidence: "high" };
    if (property_age === "mixed_age")      return { scenario: "mixed_concrete_age", confidence: "medium" };
  }
  if (subfloor_type === "mixed")    return { scenario: "mixed_concrete",      confidence: "low" };
  return { scenario: "dpm_sandwich", confidence: "low" };
}

// Helper: get total per m² for a given scenario and install type
function getScenarioRate(scenario, installType) {
  const materials = materialsCosts[scenario] ?? 19;
  const labour = labourCosts[installType]?.[scenario] ?? 19;
  return { materials, labour };
}

function calculateEstimate({ room_size_m2, product_brand, product_range, subfloor_type, floor_level, is_new_build, property_age, mix_floor, mix_subfloor, mix_concrete_age }) {
  const { scenario, confidence } = deriveScenario({ subfloor_type, floor_level, is_new_build, property_age });
  const rangeData = productCosts[product_brand]?.[product_range];
  const productCost = rangeData?.cost ?? 40;
  const installType = rangeData?.installType ?? "ws";
  const area = parseFloat(room_size_m2);
  const m = confidenceMultipliers[confidence];
  const volumeDiscount = area > VOLUME_DISCOUNT_THRESHOLD ? (1 - VOLUME_DISCOUNT_RATE) : 1;

  let materialsPerM2, labourPerM2;

  if (scenario === "mixed_wood") {
    const upPct = (mix_floor ?? 50) / 100;
    const gf = getScenarioRate("gf_ply_screed", installType);
    const up = getScenarioRate("upstairs_ply_feather", installType);
    materialsPerM2 = (materialsCosts.gf_ply_screed * (1 - upPct)) + (materialsCosts.upstairs_ply_feather * upPct);
    labourPerM2 = (gf.labour * (1 - upPct)) + (up.labour * upPct);
  } else if (scenario === "mixed_concrete") {
    const concPct = (mix_subfloor ?? 50) / 100;
    const avgWoodMat = (materialsCosts.gf_ply_screed + materialsCosts.upstairs_ply_feather) / 2;
    const avgWoodLab = (labourCosts[installType].gf_ply_screed + labourCosts[installType].upstairs_ply_feather) / 2;
    materialsPerM2 = (avgWoodMat * (1 - concPct)) + (materialsCosts.dpm_sandwich * concPct);
    labourPerM2 = (avgWoodLab * (1 - concPct)) + (labourCosts[installType].dpm_sandwich * concPct);
  } else if (scenario === "mixed_concrete_age") {
    const newerPct = (mix_concrete_age ?? 50) / 100;
    const olderPct = 1 - newerPct;
    materialsPerM2 = (materialsCosts.dpm_sandwich * olderPct) + (materialsCosts.grind_dpm_screed * newerPct * 0.5) + (materialsCosts.screed * newerPct * 0.5);
    labourPerM2 = (labourCosts[installType].dpm_sandwich * olderPct) + (labourCosts[installType].grind_dpm_screed * newerPct * 0.5) + (labourCosts[installType].screed * newerPct * 0.5);
  } else {
    materialsPerM2 = materialsCosts[scenario] ?? 19;
    labourPerM2 = labourCosts[installType]?.[scenario] ?? 19;
  }

  // Calculate components
  const totalProduct   = productCost * area;
  const totalMaterials = materialsPerM2 * area;
  const rawLabour      = labourPerM2 * area;
  const totalLabour    = Math.max(rawLabour, MIN_INSTALL_CHARGE);

  // Total before confidence
  const subtotal = (totalProduct + totalMaterials + totalLabour) * volumeDiscount;

  let total_low  = roundEstimateLow(subtotal * m.low);
  let total_high = roundEstimateHigh(subtotal * m.high);

  return { scenario, confidence, total_low, total_high };
}

// Click LVT: product + underlay + subfloor prep + installation labour (per m²)
function calculateClickEstimate(data) {
  const rangeData = clickProductCosts[data.product_brand]?.[data.product_range];
  const productCost = rangeData?.cost ?? 40;
  const installType = rangeData?.installType ?? "click_ws";
  const area = parseFloat(data.room_size_m2) || 0;

  const underlayPerM2 = clickUnderlays[data.click_underlay]?.cost ?? 0;

  // Prep only if the customer says the subfloor is not in good condition
  let prepPerM2 = 0;
  if (data.click_condition === "no") {
    prepPerM2 = data.click_subfloor === "wood" ? clickPrepCosts.plyboarding
              : data.click_subfloor === "concrete" ? clickPrepCosts.screeding : 0;
  }

  const labourPerM2 = clickLabourCosts[installType] ?? clickLabourCosts.click_ws;
  const totalLabour = Math.max(labourPerM2 * area, CLICK_MIN_INSTALL_CHARGE);

  // Hidden 5% discount on jobs over 50m² (same as gluedown LVT)
  const volumeDiscount = area > VOLUME_DISCOUNT_THRESHOLD ? (1 - VOLUME_DISCOUNT_RATE) : 1;

  const subtotal = ((productCost + underlayPerM2 + prepPerM2) * area + totalLabour) * volumeDiscount;

  // Condition is answered directly by the customer, so treat as high confidence
  const confidence = "high";
  const m = confidenceMultipliers[confidence];
  return {
    confidence,
    total_low:  roundEstimateLow(subtotal * m.low),
    total_high: roundEstimateHigh(subtotal * m.high),
  };
}

// Labels for the Click "Details" line (lead email + summary)
function clickDetailLabel(data) {
  const underlay = clickUnderlays[data.click_underlay]?.label ?? "Underlay not selected";
  let subfloor;
  if (data.click_condition === "yes") subfloor = "Good condition (no prep)";
  else if (data.click_subfloor === "wood") subfloor = "Wood — plyboarding";
  else if (data.click_subfloor === "concrete") subfloor = "Concrete — screeding";
  else subfloor = "Not specified";
  return `Underlay: ${underlay}; Subfloor: ${subfloor}`;
}

// ─── Design tokens — from logo: teal #3dbcb4, charcoal #1e2427, white ─────────
const C = {
  teal:        "#3dbcb4",
  tealDark:    "#2ea39c",
  tealLight:   "#e8f8f7",
  charcoal:    "#1e2427",
  charcoalMid: "#3a4448",
  text:        "#1e2427",
  muted:       "#6b7c80",
  border:      "#dde3e4",
  bg:          "#f4f6f6",
  card:        "#ffffff",
  inputBg:     "#f9fafa",
};

const stepsLVT    = ["Material", "Type", "Area", "Product", "Subfloor", "Contact", "Estimate"];
const stepsClick  = ["Material", "Type", "Area", "Product", "Details", "Contact", "Estimate"];
const stepsCarpet = ["Material", "Area", "Carpet", "Options", "Contact", "Estimate"];

const roomOptionsLVT = [
  "Kitchen", "Living Room", "Hallway", "Landing", "Bathroom",
  "Bedroom", "Dining Room", "Utility Room", "Conservatory",
  "Study", "Commercial / Office", "Other",
];

const roomOptionsCarpet = [
  "Kitchen", "Living Room", "Hallway", "Landing", "Staircase",
  "Bathroom", "Bedroom", "Dining Room", "Utility Room", "Conservatory",
  "Study", "Commercial / Office", "Other",
];

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ current, steps }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
        {steps.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i < current ? C.teal : i === current ? C.charcoal : C.border,
            transition: "background 0.3s",
          }} />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {steps.map((label, i) => (
          <span key={label} style={{
            fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
            fontFamily: "'Montserrat', sans-serif", fontWeight: 600,
            color: i === current ? C.charcoal : i < current ? C.teal : "#bbb",
          }}>{label}</span>
        ))}
      </div>
    </div>
  );
}

function Label({ children }) {
  return (
    <label style={{
      display: "block", fontSize: 11, letterSpacing: "0.12em",
      textTransform: "uppercase", color: C.muted,
      fontFamily: "'Montserrat', sans-serif", fontWeight: 600, marginBottom: 8,
    }}>{children}</label>
  );
}

function Input({ value, onChange, type = "text", placeholder, min }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type} value={value} min={min} placeholder={placeholder}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%", background: C.inputBg,
        border: `1.5px solid ${focused ? C.teal : C.border}`,
        borderRadius: 6, color: C.text,
        fontFamily: "'Montserrat', sans-serif", fontSize: 15,
        padding: "12px 14px", outline: "none", boxSizing: "border-box",
        transition: "border-color 0.2s",
      }}
    />
  );
}

function Select({ value, onChange, options, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%", background: C.inputBg,
          border: `1.5px solid ${focused ? C.teal : C.border}`,
          borderRadius: 6, color: value ? C.text : C.muted,
          fontFamily: "'Montserrat', sans-serif", fontSize: 15,
          padding: "12px 40px 12px 14px", outline: "none", boxSizing: "border-box",
          appearance: "none", cursor: "pointer", transition: "border-color 0.2s",
        }}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <div style={{
        position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
        pointerEvents: "none", color: C.muted, fontSize: 11,
      }}>▼</div>
    </div>
  );
}

function OptionCard({ label, sub, selected, onClick }) {
  return (
    <div onClick={onClick} style={{
      border: `1.5px solid ${selected ? C.teal : C.border}`,
      borderRadius: 8, padding: "14px 16px", cursor: "pointer",
      background: selected ? C.tealLight : C.inputBg,
      transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12,
    }}>
      <div style={{
        width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
        border: `2px solid ${selected ? C.teal : C.border}`,
        background: selected ? C.teal : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s",
      }}>
        {selected && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />}
      </div>
      <div>
        <div style={{ color: C.charcoal, fontSize: 14, fontFamily: "'Montserrat', sans-serif", fontWeight: selected ? 600 : 400 }}>{label}</div>
        {sub && <div style={{ color: C.muted, fontSize: 12, fontFamily: "'Montserrat', sans-serif", marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}

function Btn({ onClick, disabled, children, secondary }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: secondary ? "transparent" : disabled ? "#c8d4d5" : hov ? C.tealDark : C.teal,
        color: secondary ? C.muted : disabled ? "#8fa6a8" : "#fff",
        border: secondary ? `1.5px solid ${C.border}` : "none",
        borderRadius: 6, padding: "13px 28px",
        fontFamily: "'Montserrat', sans-serif", fontSize: 12,
        letterSpacing: "0.1em", textTransform: "uppercase",
        cursor: disabled ? "not-allowed" : "pointer",
        fontWeight: 700, transition: "all 0.2s",
      }}
    >{children}</button>
  );
}

function MixSlider({ leftLabel, rightLabel, value, onChange }) {
  return (
    <div style={{ marginTop: 16, marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontFamily: "'Montserrat', sans-serif", color: C.charcoal, fontWeight: 600 }}>
          {leftLabel}: <span style={{ color: C.teal }}>{100 - value}%</span>
        </span>
        <span style={{ fontSize: 12, fontFamily: "'Montserrat', sans-serif", color: C.charcoal, fontWeight: 600 }}>
          {rightLabel}: <span style={{ color: C.teal }}>{value}%</span>
        </span>
      </div>
      <input
        type="range" min="0" max="100" step="5" value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: C.teal, cursor: "pointer" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 10, color: C.muted, fontFamily: "'Montserrat', sans-serif" }}>100% {leftLabel}</span>
        <span style={{ fontSize: 10, color: C.muted, fontFamily: "'Montserrat', sans-serif" }}>100% {rightLabel}</span>
      </div>
    </div>
  );
}
const sh = { fontFamily: "'Montserrat', sans-serif", fontSize: 22, fontWeight: 700, color: C.charcoal, margin: "0 0 6px 0", letterSpacing: "-0.01em" };
const sp = { fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: C.muted, margin: "0 0 28px 0", lineHeight: 1.6, fontWeight: 400 };

// ─── Steps ────────────────────────────────────────────────────────────────────
function StepMaterial({ data, setData, onNext }) {
  const valid = data.material_type;
  return (
    <div>
      <h2 style={sh}>What are you looking for?</h2>
      <p style={sp}>Choose the type of flooring you'd like an estimate for.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        {[
          { value: "lvt",    label: "Luxury Vinyl Tile (LVT)", sub: "Karndean, Amtico, Invictus & more" },
          { value: "carpet", label: "Carpet",                  sub: "All ranges from budget to luxury" },
        ].map(o => (
          <OptionCard key={o.value} label={o.label} sub={o.sub}
            selected={data.material_type === o.value}
            onClick={() => setData(d => d.material_type === o.value ? d : ({
              ...d, material_type: o.value, rooms: [],
              lvt_type: "", product_brand: "", product_range: "",
              subfloor_type: "", floor_level: "", is_new_build: false, property_age: "",
              click_underlay: "", click_condition: "", click_subfloor: "",
              carpet_tier: "", carpet_exact_price: "",
              carpet_underlay: "", carpet_doorbar_type: "", carpet_doorbar_qty: "", carpet_stair_qty: "",
            }))} />
        ))}
      </div>
      <div style={{ textAlign: "right" }}>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

function StepRoom({ data, setData, onNext, onBack }) {
  const isCarpet = data.material_type === "carpet";
  const roomOptions = isCarpet ? roomOptionsCarpet : roomOptionsLVT;
  const area = parseFloat(data.room_size_m2);
  const validArea = area >= 1;
  const validRooms = (data.rooms ?? []).length > 0;
  const valid = validArea && validRooms;
  const isLarge = area > 100;

  const toggleRoom = (room) => {
    setData(d => {
      const current = d.rooms ?? [];
      return { ...d, rooms: current.includes(room) ? current.filter(r => r !== room) : [...current, room] };
    });
  };

  return (
    <div>
      <h2 style={sh}>What's the total area?</h2>
      <p style={sp}>Enter the total floor area you need covered — this can span more than one room.</p>
      <div style={{ marginBottom: 16 }}>
        <Label>Total area (m²)</Label>
        <Input type="number" min="1" value={data.room_size_m2}
          onChange={v => setData(d => ({ ...d, room_size_m2: v }))} placeholder="e.g. 25" />
      </div>
      {isLarge && (
        <div style={{
          background: "#fff8e6", border: "1.5px solid #f0c040",
          borderRadius: 8, padding: "12px 16px", marginBottom: 16,
          fontSize: 13, color: "#7a5c00", fontFamily: "'Montserrat', sans-serif", lineHeight: 1.6,
        }}>
          <strong>Large area detected.</strong> For areas over 100m² we recommend calling us directly on <strong>01926 833 363</strong> for a more tailored estimate. You're welcome to continue if you'd like a rough guide.
        </div>
      )}

      <div style={{ marginBottom: 20 }}>
        <Label>Which room(s)? (select all that apply)</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {roomOptions.map(room => {
            const selected = (data.rooms ?? []).includes(room);
            return (
              <div key={room} onClick={() => toggleRoom(room)} style={{
                padding: "8px 14px", borderRadius: 20, cursor: "pointer",
                border: `1.5px solid ${selected ? C.teal : C.border}`,
                background: selected ? C.tealLight : C.inputBg,
                fontSize: 12, fontFamily: "'Montserrat', sans-serif",
                fontWeight: selected ? 600 : 400, color: C.charcoal,
                transition: "all 0.2s",
              }}>
                {selected && <span style={{ color: C.teal, marginRight: 5 }}>✓</span>}
                {room}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

function StarRating({ tier }) {
  const full = Math.floor(tier);
  const half = tier - full >= 0.5 ? 1 : 0;
  const empty = 4 - full - half;
  return (
    <span style={{ color: C.teal, fontSize: 12, letterSpacing: 1, display: "inline-flex", alignItems: "center" }} aria-label={`${tier} out of 4 stars`}>
      {"★".repeat(full)}
      {half > 0 && (
        <span style={{ position: "relative", display: "inline-block" }}>
          <span>☆</span>
          <span style={{ position: "absolute", left: 0, top: 0, width: "50%", overflow: "hidden" }}>★</span>
        </span>
      )}
      {"☆".repeat(empty)}
    </span>
  );
}

// Gluedown vs Click choice (LVT only), shown before brand/product selection
function StepLvtType({ data, setData, onNext, onBack }) {
  const valid = data.lvt_type;
  const choose = (value) => setData(d => d.lvt_type === value ? d : ({
    ...d,
    lvt_type: value,
    // Switching between Gluedown and Click clears the other type's selections (and pre-selects Floorify Click)
    product_brand: value === "click" ? "Floorify Click" : "", product_range: "",
    subfloor_type: "", floor_level: "", is_new_build: false, property_age: "",
    mix_floor: 50, mix_subfloor: 50, mix_concrete_age: 50,
    click_underlay: "", click_condition: "", click_subfloor: "",
  }));
  return (
    <div>
      <h2 style={sh}>Gluedown or Click LVT?</h2>
      <p style={sp}>There are two ways LVT can be installed. Choose the one you're interested in, or pick whichever you'd like us to price — we're happy to talk it through at your free home survey.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        {[
          { value: "gluedown", label: "Gluedown LVT", sub: "Individual planks or tiles bonded to the floor with adhesive. Gives a solid, stable feel underfoot and suits most rooms." },
          { value: "click",    label: "Click LVT",    sub: "Planks or tiles that lock together and 'float' over an underlay, without being glued to the floor." },
        ].map(o => (
          <OptionCard key={o.value} label={o.label} sub={o.sub}
            selected={data.lvt_type === o.value}
            onClick={() => choose(o.value)} />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

function StepProduct({ data, setData, onNext, onBack }) {
  const catalog = data.lvt_type === "click" ? clickProductCosts : productCosts;
  const brands = Object.keys(catalog);
  const ranges = data.product_brand && catalog[data.product_brand] ? Object.keys(catalog[data.product_brand]) : [];
  const valid = data.product_brand && data.product_range;
  return (
    <div>
      <h2 style={sh}>Choose your product</h2>
      <p style={sp}>{data.lvt_type === "click" ? "Select the click range you're interested in." : "Select the brand and range you're interested in."}</p>
      <div style={{ marginBottom: 20 }}>
        <Label>Brand</Label>
        <Select value={data.product_brand}
          onChange={v => setData(d => ({ ...d, product_brand: v, product_range: "" }))}
          options={brands.map(b => ({ value: b, label: b }))} placeholder="Select brand…" />
      </div>
      {data.product_brand && (
        <div style={{ marginBottom: 24 }}>
          <Label>Range</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ranges.map(r => {
              const tier = catalog[data.product_brand][r].tier;
              const selected = data.product_range === r;
              return (
                <div key={r} onClick={() => setData(d => ({ ...d, product_range: r }))} style={{
                  border: `1.5px solid ${selected ? C.teal : C.border}`,
                  borderRadius: 8, padding: "12px 16px", cursor: "pointer",
                  background: selected ? C.tealLight : C.inputBg,
                  transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                      border: `2px solid ${selected ? C.teal : C.border}`,
                      background: selected ? C.teal : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.2s",
                    }}>
                      {selected && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />}
                    </div>
                    <span style={{ color: C.charcoal, fontSize: 14, fontFamily: "'Montserrat', sans-serif", fontWeight: selected ? 600 : 400 }}>{r}</span>
                  </div>
                  <StarRating tier={tier} />
                </div>
              );
            })}
          </div>
        </div>
      )}
      {data.product_brand && (
        <div style={{ fontSize: 11, color: C.muted, fontFamily: "'Montserrat', sans-serif", marginBottom: 24, display: "flex", gap: 16 }}>
          <span>★ Entry level</span>
          <span>★★ Mid range</span>
          <span>★★★ Upper mid</span>
          <span>★★★★ Premium</span>
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

function StepSubfloor({ data, setData, onNext, onBack }) {
  const valid = data.subfloor_type && (
    data.subfloor_type === "mixed" ||
    (data.subfloor_type === "wood" && data.floor_level) ||
    (data.subfloor_type === "concrete" && (data.is_new_build || data.property_age))
  );
  return (
    <div>
      <h2 style={sh}>Tell us about the subfloor</h2>
      <p style={sp}>This helps us estimate preparation costs accurately. The type of subfloor affects the preparation work required, which is included in your estimate.</p>

      <div style={{ marginBottom: 20 }}>
        <Label>Subfloor type</Label>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { value: "wood",     label: "Timber / Wood",  sub: "Floorboards or chipboard" },
            { value: "concrete", label: "Concrete",       sub: "Solid concrete slab" },
            { value: "mixed",    label: "Mixed",          sub: "Combination of timber and concrete" },
          ].map(o => (
            <OptionCard key={o.value} label={o.label} sub={o.sub}
              selected={data.subfloor_type === o.value}
              onClick={() => setData(d => ({ ...d, subfloor_type: o.value, floor_level: "", is_new_build: false, property_age: "" }))} />
          ))}
        </div>
      </div>

      {data.subfloor_type === "wood" && (
        <div style={{ marginBottom: 20 }}>
          <Label>Which floor level?</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { value: "ground",   label: "Ground Floor" },
              { value: "upstairs", label: "Upstairs" },
              { value: "mixed",    label: "Mixed", sub: "Combination of ground floor and upstairs" },
            ].map(o => (
              <OptionCard key={o.value} label={o.label} sub={o.sub} selected={data.floor_level === o.value}
                onClick={() => setData(d => ({ ...d, floor_level: o.value }))} />
            ))}
          </div>
          {data.floor_level === "mixed" && (
            <MixSlider
              leftLabel="Ground Floor" rightLabel="Upstairs"
              value={data.mix_floor ?? 50}
              onChange={v => setData(d => ({ ...d, mix_floor: v }))}
            />
          )}
        </div>
      )}

      {data.subfloor_type === "mixed" && (
        <div style={{ marginBottom: 20 }}>
          <MixSlider
            leftLabel="Timber" rightLabel="Concrete"
            value={data.mix_subfloor ?? 50}
            onChange={v => setData(d => ({ ...d, mix_subfloor: v }))}
          />
        </div>
      )}

      {data.subfloor_type === "concrete" && (
        <div>
          <div style={{ marginBottom: 16 }}>
            <Label>Is this a new build?</Label>
            <div style={{ display: "flex", gap: 10 }}>
              {[{ value: true, label: "Yes" }, { value: false, label: "No" }].map(o => (
                <div key={String(o.value)} style={{ flex: 1 }}>
                  <OptionCard label={o.label} selected={data.is_new_build === o.value}
                    onClick={() => setData(d => ({ ...d, is_new_build: o.value, property_age: o.value ? "" : d.property_age }))} />
                </div>
              ))}
            </div>
          </div>
          {!data.is_new_build && (
            <div style={{ marginBottom: 20 }}>
              <Label>Property age</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { value: "pre_1970",  label: "Before 1970" },
                  { value: "post_1970", label: "1970 or later" },
                  { value: "mixed_age", label: "Mixed", sub: "e.g. older property with newer extension" },
                ].map(o => (
                  <OptionCard key={o.value} label={o.label} sub={o.sub} selected={data.property_age === o.value}
                    onClick={() => setData(d => ({ ...d, property_age: o.value }))} />
                ))}
              </div>
              {data.property_age === "mixed_age" && (
                <MixSlider
                  leftLabel="Pre-1970" rightLabel="Newer"
                  value={data.mix_concrete_age ?? 50}
                  onChange={v => setData(d => ({ ...d, mix_concrete_age: v }))}
                />
              )}
            </div>
          )}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

// Click LVT options: underlay choice + subfloor condition
function StepClickOptions({ data, setData, onNext, onBack }) {
  const valid = !!data.click_underlay && (
    data.click_condition === "yes" ||
    (data.click_condition === "no" && !!data.click_subfloor)
  );
  return (
    <div>
      <h2 style={sh}>Underlay and subfloor</h2>
      <p style={sp}>A few quick questions so we can price your click LVT accurately.</p>

      <div style={{ marginBottom: 20 }}>
        <Label>Choose your underlay</Label>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { value: "comfort",     label: "Comfort Underlay",     sub: "Our standard click underlay, giving a comfortable feel underfoot." },
            { value: "performance", label: "Performance Underlay", sub: "An upgraded click underlay for extra comfort and sound reduction." },
          ].map(o => (
            <OptionCard key={o.value} label={o.label} sub={o.sub}
              selected={data.click_underlay === o.value}
              onClick={() => setData(d => ({ ...d, click_underlay: o.value }))} />
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <Label>In your opinion, is your subfloor in good condition?</Label>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }].map(o => (
            <div key={o.value} style={{ flex: 1 }}>
              <OptionCard label={o.label} selected={data.click_condition === o.value}
                onClick={() => setData(d => ({ ...d, click_condition: o.value, click_subfloor: o.value === "yes" ? "" : d.click_subfloor }))} />
            </div>
          ))}
        </div>
      </div>

      {data.click_condition === "no" && (
        <div style={{ marginBottom: 20 }}>
          <Label>Is your subfloor wood or concrete?</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { value: "wood",     label: "Wood",     sub: "Floorboards or chipboard" },
              { value: "concrete", label: "Concrete", sub: "Solid concrete slab" },
            ].map(o => (
              <OptionCard key={o.value} label={o.label} sub={o.sub}
                selected={data.click_subfloor === o.value}
                onClick={() => setData(d => ({ ...d, click_subfloor: o.value }))} />
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

function StepCarpet({ data, setData, onNext, onBack }) {
  const mode = data.carpet_price_mode ?? "tier";
  const valid = mode === "tier" ? !!data.carpet_tier : (parseFloat(data.carpet_exact_price) > 0);
  return (
    <div>
      <h2 style={sh}>Choose your carpet</h2>
      <p style={sp}>Select a price band, or enter an exact price per m² if you already know the product.</p>

      <div style={{ marginBottom: 20 }}>
        <Label>How would you like to choose?</Label>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ value: "tier", label: "By price band" }, { value: "exact", label: "Exact price per m²" }].map(o => (
            <div key={o.value} style={{ flex: 1 }}>
              <OptionCard label={o.label} selected={mode === o.value}
                onClick={() => setData(d => ({ ...d, carpet_price_mode: o.value }))} />
            </div>
          ))}
        </div>
      </div>

      {mode === "tier" && (
        <div style={{ marginBottom: 24 }}>
          <Label>Price band</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.entries(carpetTiers).map(([name, t]) => {
              const selected = data.carpet_tier === name;
              return (
                <div key={name} onClick={() => setData(d => ({ ...d, carpet_tier: name }))} style={{
                  border: `1.5px solid ${selected ? C.teal : C.border}`,
                  borderRadius: 8, padding: "12px 16px", cursor: "pointer",
                  background: selected ? C.tealLight : C.inputBg,
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  transition: "all 0.2s",
                }}>
                  <span style={{ color: C.charcoal, fontSize: 14, fontFamily: "'Montserrat', sans-serif", fontWeight: selected ? 600 : 400 }}>{name}</span>
                  <span style={{ color: C.muted, fontSize: 12, fontFamily: "'Montserrat', sans-serif" }}>£{t.low}–£{t.high}/m²</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === "exact" && (
        <div style={{ marginBottom: 24 }}>
          <Label>Exact price per m² (£)</Label>
          <Input type="number" min="1" value={data.carpet_exact_price ?? ""}
            onChange={v => setData(d => ({ ...d, carpet_exact_price: v }))} placeholder="e.g. 24.99" />
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

// Brand-free underlay descriptions for the carpet "What's included" list
const carpetUnderlayIncluded = {
  "Existing underlay (reuse)":                          "Existing (reused)",
  "Budget — Super 10 (10mm)":                           "Budget",
  "Mid Range — Jazz 9mm / Granduro 11mm":               "Mid range",
  "Premium — Chromium 9mm / Dreamwalk 11mm":            "Premium",
};

function StepCarpetOptions({ data, setData, onNext, onBack }) {
  const hasStaircase = (data.rooms ?? []).includes("Staircase");
  const doorBarValid = data.carpet_doorbar_type === "Existing door bars (reuse)" ||
    (data.carpet_doorbar_type && data.carpet_doorbar_qty !== "");
  const stairValid = !hasStaircase || (hasStaircase && parseInt(data.carpet_stair_qty) > 0);
  const valid = data.carpet_underlay && doorBarValid && stairValid;
  return (
    <div>
      <h2 style={sh}>A few more details</h2>
      <p style={sp}>These help us give you an accurate estimate.</p>

      <div style={{ marginBottom: 20 }}>
        <Label>Underlay</Label>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {Object.entries(carpetUnderlays).map(([name, rate]) => {
            const selected = data.carpet_underlay === name;
            return (
              <div key={name} onClick={() => setData(d => ({ ...d, carpet_underlay: name }))} style={{
                border: `1.5px solid ${selected ? C.teal : C.border}`,
                borderRadius: 8, padding: "12px 16px", cursor: "pointer",
                background: selected ? C.tealLight : C.inputBg,
                display: "flex", alignItems: "center", justifyContent: "space-between",
                transition: "all 0.2s",
              }}>
                <span style={{ color: C.charcoal, fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: selected ? 600 : 400 }}>{name}</span>
                <span style={{ color: C.muted, fontSize: 12, fontFamily: "'Montserrat', sans-serif" }}>{rate === 0 ? "No cost" : `£${rate}/m²`}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <Label>Door bars</Label>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 10 }}>
          {Object.entries(carpetDoorBars).map(([name, price]) => {
            const selected = data.carpet_doorbar_type === name;
            return (
              <div key={name} onClick={() => setData(d => ({ ...d, carpet_doorbar_type: name }))} style={{
                border: `1.5px solid ${selected ? C.teal : C.border}`,
                borderRadius: 8, padding: "12px 16px", cursor: "pointer",
                background: selected ? C.tealLight : C.inputBg,
                display: "flex", alignItems: "center", justifyContent: "space-between",
                transition: "all 0.2s",
              }}>
                <span style={{ color: C.charcoal, fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: selected ? 600 : 400 }}>{name}</span>
                <span style={{ color: C.muted, fontSize: 12, fontFamily: "'Montserrat', sans-serif" }}>{price === 0 ? "No cost" : `£${price} each`}</span>
              </div>
            );
          })}
        </div>
        {data.carpet_doorbar_type && data.carpet_doorbar_type !== "Existing door bars (reuse)" && (
          <div>
            <Label>How many door bars?</Label>
            <Input type="number" min="0" value={data.carpet_doorbar_qty ?? ""}
              onChange={v => setData(d => ({ ...d, carpet_doorbar_qty: v }))} placeholder="e.g. 3" />
          </div>
        )}
      </div>

      {hasStaircase && (
        <div style={{ marginBottom: 20 }}>
          <Label>How many staircases?</Label>
          <Input type="number" min="1" value={data.carpet_stair_qty ?? ""}
            onChange={v => setData(d => ({ ...d, carpet_stair_qty: v }))} placeholder="e.g. 1" />
          <p style={{ fontSize: 11, color: C.muted, fontFamily: "'Montserrat', sans-serif", marginTop: 6 }}>
            A £60 surcharge applies per staircase.
          </p>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>Next →</Btn>
      </div>
    </div>
  );
}

function StepContact({ data, setData, onNext, onBack }) {
  const isValidName     = data.name.trim().split(" ").filter(w => w.length > 0).length >= 2;
  const isValidEmail    = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email);
  const isValidPhone    = /^0\d{10}$/.test(data.phone.replace(/\s/g, ""));
  const isValidPostcode = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(data.postcode.trim());
  const valid = isValidName && isValidEmail && isValidPhone && isValidPostcode && data.dataConsent;
  return (
    <div>
      <h2 style={sh}>Almost there</h2>
      <p style={sp}>Enter your details to view your estimate. We'll send a copy to your email for your records.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 16 }}>
        <div>
          <Label>Full name</Label>
          <Input value={data.name} onChange={v => setData(d => ({ ...d, name: v }))} placeholder="Jane Smith" />
          {data.name.length > 0 && !isValidName && <p style={{ fontSize: 11, color: "#c0392b", fontFamily: "'Montserrat', sans-serif", marginTop: 4 }}>Please enter your first and last name</p>}
        </div>
        <div>
          <Label>Email address</Label>
          <Input value={data.email} onChange={v => setData(d => ({ ...d, email: v }))} placeholder="jane@example.com" />
          {data.email.length > 0 && !isValidEmail && <p style={{ fontSize: 11, color: "#c0392b", fontFamily: "'Montserrat', sans-serif", marginTop: 4 }}>Please enter a valid email address</p>}
        </div>
        <div>
          <Label>Phone number</Label>
          <Input value={data.phone} onChange={v => setData(d => ({ ...d, phone: v }))} placeholder="07700 900000" />
          {data.phone.length > 0 && !isValidPhone && <p style={{ fontSize: 11, color: "#c0392b", fontFamily: "'Montserrat', sans-serif", marginTop: 4 }}>Please enter a valid UK phone number starting with 0</p>}
        </div>
        <div>
          <Label>Postcode</Label>
          <Input value={data.postcode} onChange={v => setData(d => ({ ...d, postcode: v }))} placeholder="CV32 4AB" />
          {data.postcode.length > 0 && !isValidPostcode && <p style={{ fontSize: 11, color: "#c0392b", fontFamily: "'Montserrat', sans-serif", marginTop: 4 }}>Please enter a valid UK postcode</p>}
        </div>
        <div>
          <Label>Additional notes <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0, color: C.muted }}>(optional)</span></Label>
          <textarea
            value={data.notes ?? ""}
            onChange={e => setData(d => ({ ...d, notes: e.target.value }))}
            placeholder="e.g. target fitting dates, existing flooring to remove, or any questions for us..."
            rows={3}
            style={{
              width: "100%", padding: "12px 14px", borderRadius: 6,
              border: `1.5px solid ${C.border}`, fontSize: 14,
              fontFamily: "'Montserrat', sans-serif", color: C.charcoal,
              background: C.white, outline: "none", resize: "vertical",
              boxSizing: "border-box", lineHeight: 1.5,
            }}
          />
        </div>
      </div>
      <div style={{ marginBottom: 20, display: "flex", flexDirection: "column", gap: 14 }}>
        <div onClick={() => setData(d => ({ ...d, dataConsent: !d.dataConsent }))} style={{
          display: "flex", alignItems: "flex-start", gap: 12, cursor: "pointer",
        }}>
          <div style={{
            width: 20, height: 20, borderRadius: 4, flexShrink: 0, marginTop: 1,
            border: `1.5px solid ${data.dataConsent ? C.teal : C.border}`,
            background: data.dataConsent ? C.teal : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}>
            {data.dataConsent && <span style={{ color: "#fff", fontSize: 13, lineHeight: 1 }}>✓</span>}
          </div>
          <span style={{ fontSize: 12, color: C.charcoal, fontFamily: "'Montserrat', sans-serif", lineHeight: 1.5 }}>
            I consent to Priory Carpets & Flooring processing my data to provide this estimate and contact me regarding my enquiry. <span style={{ color: "#c0392b" }}>*</span>
          </span>
        </div>
        <div onClick={() => setData(d => ({ ...d, marketing: !d.marketing }))} style={{
          display: "flex", alignItems: "flex-start", gap: 12, cursor: "pointer",
        }}>
          <div style={{
            width: 20, height: 20, borderRadius: 4, flexShrink: 0, marginTop: 1,
            border: `1.5px solid ${data.marketing ? C.teal : C.border}`,
            background: data.marketing ? C.teal : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}>
            {data.marketing && <span style={{ color: "#fff", fontSize: 13, lineHeight: 1 }}>✓</span>}
          </div>
          <span style={{ fontSize: 12, color: C.muted, fontFamily: "'Montserrat', sans-serif", lineHeight: 1.5 }}>
            I'm happy to receive occasional marketing communications from Priory Carpets & Flooring. You can unsubscribe at any time.
          </span>
        </div>
      </div>
      <p style={{ fontSize: 11, color: "#aaa", fontFamily: "'Montserrat', sans-serif", marginBottom: 24, lineHeight: 1.6 }}>
        Your details are used solely to send your estimate and arrange a survey. We do not share your data.
      </p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Btn onClick={onBack} secondary>← Back</Btn>
        <Btn onClick={onNext} disabled={!valid}>View Estimate →</Btn>
      </div>
    </div>
  );
}

const confBadge = {
  high:   { label: "High Confidence",   bg: "#e6f6f0", color: "#2a7a52", border: "#a8dfc5" },
  medium: { label: "Medium Confidence", bg: "#fef6e6", color: "#8a6010", border: "#f0d080" },
  low:    { label: "Lower Confidence",  bg: "#fdecea", color: "#a03020", border: "#f4b0a8" },
};

function StepEstimate({ data, onRestart }) {
  const isCarpet = data.material_type === "carpet";
  const isClick = !isCarpet && data.lvt_type === "click";
  const result = isCarpet ? calculateCarpetEstimate(data)
    : isClick ? calculateClickEstimate(data)
    : calculateEstimate(data);
  const badge = confBadge[result.confidence];
  const fmt = n => `£${n.toLocaleString()}`;
  const [emailSent, setEmailSent] = useState(false);

  // Build product label and subfloor/details label depending on material
  const productLabel = isCarpet
    ? (data.carpet_price_mode === "exact"
        ? `Carpet — £${data.carpet_exact_price}/m² (exact)`
        : `Carpet — ${data.carpet_tier}`)
    : isClick
    ? `Click LVT – ${data.product_brand} – ${data.product_range}`
    : `Gluedown LVT – ${data.product_brand} – ${data.product_range}`;

  const detailLabel = isCarpet
    ? `Underlay: ${data.carpet_underlay}`
    : isClick ? clickDetailLabel(data)
    : (scenarioLabels[result.scenario] ?? result.scenario);

  useEffect(() => {
    const sendEmail = async () => {
      try {
        const ejs = window.emailjs;
        if (!ejs) { console.error("EmailJS not loaded"); return; }
        await ejs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          name:          data.name,
          message:       `New ${isCarpet ? "carpet" : isClick ? "click LVT" : "gluedown LVT"} estimate lead from ${data.name}`,
          from_name:     data.name,
          from_email:    data.email,
          phone:         data.phone,
          postcode:      data.postcode,
          product:       productLabel,
          area:          data.room_size_m2,
          rooms:         (data.rooms ?? []).join(", "),
          estimate_low:  fmt(result.total_low),
          estimate_high: fmt(result.total_high),
          subfloor:      detailLabel,
          notes:         (data.notes ?? "").trim() || "None",
          marketing:     data.marketing ? "Yes — opted in" : "No — not opted in",
        }, EMAILJS_PUBLIC_KEY);
        setEmailSent(true);
        console.log("Email sent successfully");
      } catch (err) {
        console.error("EmailJS error:", err);
      }
    };
    sendEmail();
  }, []);

  // Build the "what's included" content
  const carpetIncluded = [
    "Materials supplied include:",
    "",
    `• Your chosen carpet${data.carpet_price_mode === "exact" ? "" : ` (${data.carpet_tier} range)`}.`,
    `• ${carpetUnderlayIncluded[data.carpet_underlay] ?? "Selected"} underlay.`,
    "• Gripper rods.",
    `• ${data.carpet_doorbar_type} door bars${data.carpet_doorbar_qty ? ` (x${data.carpet_doorbar_qty})` : ""}.`,
    (data.rooms ?? []).includes("Staircase") ? `• Staircase installation (x${parseInt(data.carpet_stair_qty) || 1}).` : null,
    "• Professional installation.",
    "",
    "All materials supplied in accordance with manufacturer recommendations.",
  ].filter(l => l !== null);

  // Click LVT "what's included" — no brand or product names
  const clickUnderlayName = data.click_underlay === "performance" ? "Performance click underlay"
    : data.click_underlay === "comfort" ? "Comfort click underlay" : "Selected click underlay";
  const clickPrepLine = data.click_condition === "yes"
    ? "• No subfloor preparation is included. The flatness of your floor will be confirmed at your free home survey."
    : data.click_subfloor === "wood"
    ? "• Plyboarding to prepare your wood subfloor."
    : data.click_subfloor === "concrete"
    ? "• Screeding to prepare your concrete subfloor."
    : null;
  const clickIncluded = [
    "Materials supplied include:",
    "",
    "• Your chosen click LVT.",
    `• ${clickUnderlayName}.`,
    clickPrepLine,
    "• Professional installation.",
    "",
    "All materials supplied in accordance with manufacturer recommendations.",
  ].filter(l => l !== null);

  const includedLines = isCarpet ? carpetIncluded
    : isClick ? clickIncluded
    : (scenarioDescriptions[result.scenario] ?? "").split("\n");

  return (
    <div>
      {/* Estimate hero */}
      <div style={{ background: C.charcoal, borderRadius: 10, padding: "24px 22px", marginBottom: 20 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: C.teal, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, marginBottom: 10 }}>
          Total Project Estimate (inc. VAT)
        </div>
        <div style={{ fontSize: 34, fontFamily: "'Montserrat', sans-serif", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em", marginBottom: 16 }}>
          {fmt(result.total_low)} – {fmt(result.total_high)}
        </div>
        <div style={{ display: "inline-block", background: badge.bg, color: badge.color, border: `1px solid ${badge.border}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {badge.label}
        </div>
        <p style={{ fontSize: 12.5, color: "#cbd5e1", margin: "14px 0 0", lineHeight: 1.55 }}>
          Looking for a similar finish at a different budget? We can talk you through alternative ranges at your free home survey or in our Leamington Spa showroom.
        </p>
      </div>

      {/* Details */}
      <div style={{ border: `1.5px solid ${C.border}`, borderRadius: 10, padding: "18px 20px", marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          {[
            { label: "Product",    value: productLabel },
            { label: "Area",       value: `${data.room_size_m2} m²` },
            { label: "Rooms",      value: (data.rooms ?? []).join(", ") || "—" },
          ].map(row => (
            <div key={row.label}>
              <div style={{ fontSize: 10, color: C.muted, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{row.label}</div>
              <div style={{ fontSize: 13, color: C.text, fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}>{row.value}</div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 16 }}>
          <div style={{ fontSize: 10, color: C.muted, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>What's included</div>
          <div style={{ fontSize: 13, color: C.text, fontFamily: "'Montserrat', sans-serif", fontWeight: 400, lineHeight: 1.8 }}>
            {includedLines.map((line, i) => (
              <div key={i} style={{ marginBottom: line === "" ? 6 : 0 }}>{line}</div>
            ))}
          </div>
        </div>
        {(data.notes ?? "").trim() && (
          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 14 }}>
            <div style={{ fontSize: 10, color: C.muted, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Your notes</div>
            <div style={{ fontSize: 13, color: C.text, fontFamily: "'Montserrat', sans-serif", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
              {data.notes.trim()}
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div style={{ background: C.tealLight, border: `1.5px solid ${C.teal}55`, borderRadius: 8, padding: "14px 16px", marginBottom: 20, fontSize: 12, color: C.charcoalMid, fontFamily: "'Montserrat', sans-serif", lineHeight: 1.7 }}>
        <strong style={{ color: C.tealDark }}>Please note:</strong> This is a budgetary estimate only and is subject to a site survey. Priory Flooring acts as an agent for the customer in arranging a suitably qualified fitter. All prices are inclusive of VAT and fitting.<br /><br />
        <strong style={{ color: C.tealDark }}>This estimate does not include:</strong> the uplift and disposal of existing floor coverings, the handling of any appliances or furniture, or any door trimming required after installation.
      </div>

      {/* Survey CTA */}
      <div style={{ background: C.charcoal, borderRadius: 10, padding: "22px 22px", marginBottom: 24 }}>
        <div style={{ fontSize: 14, color: "#fff", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, marginBottom: 6 }}>Ready for an accurate price?</div>
        <div style={{ fontSize: 13, color: "#7ab0b5", fontFamily: "'Montserrat', sans-serif", marginBottom: 18, lineHeight: 1.6 }}>
          Get in touch to book your free no-obligation survey.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <a href="tel:01926833363" style={{ display: "flex", alignItems: "center", gap: 12, background: C.teal, borderRadius: 6, padding: "12px 16px", textDecoration: "none" }}>
            <span style={{ fontSize: 18 }}>📞</span>
            <div>
              <div style={{ fontSize: 13, color: "#fff", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}>01926 833 363</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: "'Montserrat', sans-serif" }}>Mon – Sat: 9am – 5pm</div>
            </div>
          </a>
          <a href="mailto:info@prioryflooring.com" style={{ display: "flex", alignItems: "center", gap: 12, background: "#2e3d42", borderRadius: 6, padding: "12px 16px", textDecoration: "none" }}>
            <span style={{ fontSize: 18 }}>✉️</span>
            <div>
              <div style={{ fontSize: 13, color: "#fff", fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}>info@prioryflooring.com</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: "'Montserrat', sans-serif" }}>We'll get back to you promptly</div>
            </div>
          </a>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <button onClick={onRestart} style={{ background: "none", border: "none", color: "#aaa", fontFamily: "'Montserrat', sans-serif", fontSize: 12, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }}>
          New estimate — your details will be kept
        </button>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
const defaultData = {
  material_type: "",
  lvt_type: "", click_underlay: "", click_condition: "", click_subfloor: "",
  room_size_m2: "", product_brand: "", product_range: "",
  subfloor_type: "", floor_level: "", is_new_build: false, property_age: "",
  mix_floor: 50, mix_subfloor: 50, mix_concrete_age: 50,
  rooms: [],
  carpet_price_mode: "tier", carpet_tier: "", carpet_exact_price: "",
  carpet_underlay: "", carpet_doorbar_type: "", carpet_doorbar_qty: "",
  carpet_stairs: "", carpet_stair_qty: "", carpet_uplift: "",
  name: "", email: "", phone: "", postcode: "", notes: "", dataConsent: false, marketing: false,
};

export default function PrioryEstimator() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(defaultData);
  const isCarpet = data.material_type === "carpet";
  const isClick = !isCarpet && data.lvt_type === "click";
  const steps = isCarpet ? stepsCarpet : isClick ? stepsClick : stepsLVT;
  const next    = () => setStep(s => s + 1);
  const back    = () => setStep(s => s - 1);
  const restart = () => {
    // Reset estimate fields but keep contact details
    setData(d => ({
      ...d,
      material_type: "",
      lvt_type: "", click_underlay: "", click_condition: "", click_subfloor: "",
      room_size_m2: "", product_brand: "", product_range: "",
      subfloor_type: "", floor_level: "", is_new_build: false, property_age: "",
      mix_floor: 50, mix_subfloor: 50, mix_concrete_age: 50,
      rooms: [],
      carpet_price_mode: "tier", carpet_tier: "", carpet_exact_price: "",
      carpet_underlay: "", carpet_doorbar_type: "", carpet_doorbar_qty: "",
      carpet_stairs: "", carpet_stair_qty: "", carpet_uplift: "",
    }));
    setStep(0);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
        select option { background: #fff; color: #1e2427; }
      `}</style>

      <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px" }}>
        <div style={{ width: "100%", maxWidth: 500 }}>

          {/* Header — matches logo exactly */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: 48, color: C.teal, letterSpacing: "0.04em", lineHeight: 1, marginBottom: 2 }}>
              PRIORY
            </div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, fontSize: 13, color: C.charcoal, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>
              CARPETS &amp; FLOORING
            </div>
            <div style={{ width: 40, height: 2, background: C.teal, margin: "0 auto 14px", borderRadius: 2 }} />
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: C.teal, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Carpet &amp; Flooring Estimator
            </div>
          </div>

          {/* Card */}
          <div style={{ background: C.card, borderRadius: 12, padding: "32px 28px", boxShadow: "0 4px 24px rgba(30,36,39,0.10)", border: `1px solid ${C.border}` }}>
            <ProgressBar current={step} steps={steps} />
            {step === 0 && <StepMaterial data={data} setData={setData} onNext={next} />}
            {!isCarpet && step === 1 && <StepLvtType data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && step === 2 && <StepRoom     data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet  && step === 1 && <StepRoom     data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && step === 3 && <StepProduct data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && !isClick && step === 4 && <StepSubfloor    data={data} setData={setData} onNext={next} onBack={back} />}
            {isClick && step === 4 && <StepClickOptions data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 2 && <StepCarpet        data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 3 && <StepCarpetOptions data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 4 && <StepContact  data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && step === 5 && <StepContact data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 5 && <StepEstimate data={data} onRestart={restart} />}
            {!isCarpet && step === 6 && <StepEstimate data={data} onRestart={restart} />}
          </div>

          {/* Footer */}
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 11, color: "#aaa", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.04em", lineHeight: 1.9 }}>
            Priory Carpets &amp; Flooring · Leamington Spa<br />
            01926 833 363 · info@prioryflooring.com
          </div>

        </div>
      </div>
    </>
  );
}
