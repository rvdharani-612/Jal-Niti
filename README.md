<img width="1344" height="756" alt="image" src="https://github.com/user-attachments/assets/1ced4425-7024-4dba-ba16-7e1561375847" /># Jal-Niti: Agentic Water-Allocation Cabinet for Drought Districts

> **Smarter Water Decisions for a Drought-Resilient Bharat**  
> A deterministic water-balance simulator paired with a 5-agent policy debate cabinet and human-in-the-loop sign-off terminal.
Deployed link: https://jal-niti.onrender.com
---

## 📸 Architecture Diagram

![Uploading Gemini_Generated_Image_05fccf0b0a9546ec.png…]()


<br>

---

## 🚨 Problem Statement

Every drought year, district officials must decide how to split scarce water between drinking supply, crops, groundwater, and industry. They make these calls with static rules, weekly spreadsheets, and political pressure.

- **600 million Indians** face high to extreme water stress (NITI Aayog).
- A persistent water crisis could cost **~6% of GDP by 2030**.
- In 2026, six states declared drought and five sought **₹78,566 crore** in central aid; Karnataka reported **226 drought-affected taluks** across 31 districts.
- **Groundwater extraction** stands at **60.63%** of the extractable resource nationally, with **87%** going to irrigation.
- Existing dashboards report rainfall and levels—they do **not** recommend a plan, show how it was reached, or measure who loses at the household level.

---

## 💡 Proposed Solution

**Jal-Niti** is a virtual water cabinet for a district:

1. **Ingests** reservoir, rainfall, soil-moisture, and groundwater data.
2. **Simulates** drought shocks and candidate weekly release plans via a deterministic water-balance engine.
3. **Debates** each plan across **5 competing stakeholder agents**:
   - 🌾 Farmer Agent
   - 🚰 Drinking-Water Agent
   - 💧 Groundwater Agent
   - 🏭 Industry & Energy Agent
   - ⚖️ Equity Agent (tail-end & landless protection)
4. **Recommends** a balanced weekly release schedule with household-level impact, confidence bands, and counterfactual explanations.
5. **Logs** every step in a hash-chained, RTI-auditable ledger with human sign-off.

---

## ✨ Key Innovative Features

- **Equity Agent**: Measures how losses are distributed across villages so tail-end users aren't repeatedly shortchanged.
- **Household Digital Twins**: Synthetic profiles (tail-end paddy farmer with loan, tanker-dependent family) show human cost of each allocation.
- **Rolling Weekly Re-planning**: Updates as new rainfall and storage data arrive.
- **Counterfactual Explanations**: e.g., *"If inflow rises 8%, rabi irrigation can be restored."*
- **Fault-Tolerant by Design**: Falls back to last good reading / historical estimate and flags lower confidence instead of crashing.
- **Traceable Agent Logs**: Hash-chained trace of tool calls, agent arguments, and final decisions for RTI auditability.
- **Black Swan Stress Testing**: Tests monsoon failure, groundwater collapse, tanker disruption, and demand spikes.

---

## 🖥️ Platform Views (9-Module Terminal)

| # | View | Purpose |
|---|------|---------|
| 1 | **Policy Workspace** | Allocation control centre, live impact KPIs, 5-agent summary, quick recommendation |
| 2 | **Hydrological Insights** | Water balance breakdown, groundwater/fiscal summary, household digital twin microsimulation |
| 3 | **Agent Debate Room** | 7-stage structured deliberation + preserved minority opinion + conflict matrix |
| 4 | **Policy Explorer** | Side-by-side comparison of 5 allocation packages & full trade-off matrix |
| 5 | **Black Swan Stress Testing** | Tail-risk shock presets, sliders, vulnerable stakeholder alerts, crisis mitigations |
| 6 | **Evidence & Sources** | Provenance to CGWB, ICAR-CRIDA (650 districts), IMD, NITI Aayog, and contingency plans |
| 7 | **Audit Trail** | Chronological approval ledger, JSON export, hash-chained session log |
| 8 | **Settings** | Authorised officer profile & modular integration adapters (Gemini/MCP/FastAPI status) |

---

## 🛠️ Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Lucide Icons + Native SVG / Recharts
- **Agent Orchestration**: Google Gemini (server-side reasoning proxy) + 5 role agents + mediator
- **MCP Tool Servers**: `rainfall_lookup`, `reservoir_simulator`, `groundwater_engine`, `household_twin_engine`, `equity_analyzer`
- **Water-Balance Simulator**: Deterministic Python/FastAPI-compatible calculation engine (inflow, evaporation, crop quota, LPCD)
- **Uncertainty Bands**: Quantile / conformal intervals on inflow & rainfall
- **Household Twin Module**: 10–15 synthetic profiles with income, loan, and water-source parameters
- **Observability**: Structured traces + hash-chained decision log in `localStorage` / database
- **Deployment**: Render (Node Web Service, Free tier)

---
