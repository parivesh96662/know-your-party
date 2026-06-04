# 🏛️ Know Your Political Party (KYPP) — India Governance Analytics Portal

An interactive, premium single-page web application designed to track and compare national political party governance, MPLADS (Member of Parliament Local Area Development Scheme) project statistics, and NCRB (National Crime Records Bureau) crime data across Indian states and union territories.

Built with **pure Vanilla HTML, JavaScript, and custom CSS** for instant loading speeds and high-end visual effects.

---

## 🌟 Key Features

*   **🗺️ Interactive Governance Map:** High-fidelity SVG map of India highlighting states colored by their ruling political party. Supports mouse-hover tooltips and on-click state metric drilldowns.
*   **🔴 Live Party Filtering:** Instant buttons for major national parties (BJP, INC, AAP, NPP) that highlight their governed states, dim all other states, and display aggregated governance metrics.
*   **📊 Dynamic State Analytics:** Deep-dive statistics for each state, including:
    *   **MPLADS Funding:** Allocated, released, and spent funds.
    *   **Project Completion:** Total recommended, sanctioned, and completed projects.
    *   **Crime Rate Index:** Crimes per lakh population, safety ratings, and category counts (Cyber and Violent crime reports).
*   **🔍 Searchable State Directory:** Search, sort (by project completion rate, crime rate, population), and filter states dynamically.
*   **🪷 National Party Profile Directory:** Cards summarizing party founders, ideologies, Lok Sabha seat counts, and governed regions.
*   **⚖️ Performance Compare Engine:** Side-by-side comparison dashboard of two selected states, rendering comparative bar charts (using Chart.js) for projects and crime rates.
*   **🌓 Adaptive Dark & Light Modes:** Smooth, stateful dark-to-light theme toggle utilizing custom HSL color tokens.

---

## 🛠️ Built With

*   **HTML5** — Semantic layout structure.
*   **CSS3** — Custom HSL theme variables, glassmorphism UI layouts, flex/grid systems, and interactive micro-animations.
*   **JavaScript (ES6)** — Dynamic rendering, filter logic, comparison calculators, and map state managers.
*   **Chart.js** — Beautiful visual charts for performance comparisons.

---

## 🚀 Getting Started

Since this is a static client-side web application, there are no build steps or dependencies to install.

### Method 1: Direct Open
Simply double-click [index.html](index.html) or drag it into any modern web browser.

### Method 2: Local HTTP Server (Recommended)
To run a local web server, run one of the following commands in the directory:

**Using Python:**
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

**Using Node.js (npx):**
```bash
npx http-server -p 8000
```
Then visit: `http://localhost:8000`

---

## 📁 Repository Structure

```
├── index.html       # Primary semantic layout structure
├── style.css        # Responsive layouts, HSL design system, and custom animations
├── app.js           # Navigation controllers, Map DOM events, and Chart.js settings
├── data.js          # Compiled high-fidelity datasets (ruling parties, crime, and project works)
├── india-map.js     # Cleaned coordinates for interactive SVG map paths
└── README.md        # Documentation and guide
```

---

## ℹ️ Data Disclaimer
The metrics displayed in this portal represent cumulative official statistics compiled from public releases of the **Ministry of Statistics and Programme Implementation (MoSPI)** (MPLADS details) and **National Crime Records Bureau (NCRB)** (Crime in India reports).
