document.addEventListener("DOMContentLoaded", () => {
    // Constants & Global Variables
    let activeStateId = null;
    let compareChartWorksInstance = null;
    let compareChartCrimeInstance = null;

    // Cache Elements
    const navItems = document.querySelectorAll(".nav-links .nav-item");
    const tabSections = document.querySelectorAll(".tab-section");
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const searchContainer = document.getElementById("searchContainer");
    const stateSearchInput = document.getElementById("stateSearchInput");
    
    // Header Cache
    const headerTitleText = document.getElementById("headerTitleText");
    const headerSubtitleText = document.getElementById("headerSubtitleText");

    // Map Cache
    const indiaMapContainer = document.getElementById("indiaMapContainer");
    const mapTooltip = document.getElementById("mapTooltip");

    // Details Panel Cache
    const panelPlaceholder = document.getElementById("panelPlaceholder");
    const panelContent = document.getElementById("panelContent");
    const selectedStateName = document.getElementById("selectedStateName");
    const selectedStatePartyBadge = document.getElementById("selectedStatePartyBadge");
    const selectedStateCM = document.getElementById("selectedStateCM");
    const mpladsAllocated = document.getElementById("mpladsAllocated");
    const mpladsReleased = document.getElementById("mpladsReleased");
    const mpladsCompleted = document.getElementById("mpladsCompleted");
    const mpladsSanctioned = document.getElementById("mpladsSanctioned");
    const mpladsCompletionPercent = document.getElementById("mpladsCompletionPercent");
    const mpladsProgressBar = document.getElementById("mpladsProgressBar");
    const mpladsUtilizationPercent = document.getElementById("mpladsUtilizationPercent");
    const mpladsUtilizationBar = document.getElementById("mpladsUtilizationBar");
    const crimeRate = document.getElementById("crimeRate");
    const safetyRating = document.getElementById("safetyRating");
    const violentCrimes = document.getElementById("violentCrimes");
    const cyberCrimes = document.getElementById("cyberCrimes");

    // State Directory Filters
    const partyFilter = document.getElementById("partyFilter");
    const allianceFilter = document.getElementById("allianceFilter");
    const sortFilter = document.getElementById("sortFilter");
    const statesCardGrid = document.getElementById("statesCardGrid");

    // Parties Tab Grid
    const partiesGrid = document.getElementById("partiesGrid");

    // Comparison Selectors
    const compareStateA = document.getElementById("compareStateA");
    const compareStateB = document.getElementById("compareStateB");
    
    // Theme setup
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nextTheme);
        
        // Update Button Icon & Text
        const icon = themeToggleBtn.querySelector("i");
        const label = themeToggleBtn.querySelector("span");
        if (nextTheme === "light") {
            icon.className = "fa-solid fa-moon";
            label.textContent = "Dark Mode";
        } else {
            icon.className = "fa-solid fa-sun";
            label.textContent = "Light Mode";
        }
        
        // Redraw charts if Comparison Tab is open
        if (document.getElementById("tab-comparison").classList.contains("active")) {
            updateComparisonDashboard();
        }
    });

    // ==========================================
    // 1. Tab Navigation Routing
    // ==========================================
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");
            
            // Switch navigation active style
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");

            // Switch tab content active style
            tabSections.forEach(section => {
                section.classList.remove("active");
                if (section.id === `tab-${targetTab}`) {
                    section.classList.add("active");
                }
            });

            // Contextual header and elements configuration
            configureHeaderForTab(targetTab);
        });
    });

    function configureHeaderForTab(tab) {
        if (tab === "dashboard") {
            headerTitleText.textContent = "Interactive Governance Analytics";
            headerSubtitleText.textContent = "Select a state on the map to evaluate project completions and safety ratings";
            searchContainer.style.display = "none";
        } else if (tab === "states") {
            headerTitleText.textContent = "State-by-State Directory";
            headerSubtitleText.textContent = "Browse, search, and filter detailed governance data for all 28 states and union territories";
            searchContainer.style.display = "block";
            renderStateDirectory();
        } else if (tab === "parties") {
            headerTitleText.textContent = "National Political Parties Profile";
            headerSubtitleText.textContent = "Ideology, national leadership strength, and active state governance profiles";
            searchContainer.style.display = "none";
            renderPartiesTab();
        } else if (tab === "comparison") {
            headerTitleText.textContent = "Comparative Policy Analytics";
            headerSubtitleText.textContent = "Evaluate performance differentials between two states side-by-side";
            searchContainer.style.display = "none";
            initComparisonDropdowns();
            updateComparisonDashboard();
        }
    }

    // ==========================================
    // 2. Map Dynamic Rendering and Logic
    // ==========================================
    function initializeIndiaMap() {
        if (!window.indiaMapData) {
            console.error("India map paths data not loaded.");
            return;
        }

        // Create the SVG element
        const svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svgElement.setAttribute("viewBox", window.indiaMapData.viewBox);
        svgElement.setAttribute("label", window.indiaMapData.label);

        // Append paths
        window.indiaMapData.locations.forEach(location => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", location.path);
            path.setAttribute("id", location.id);
            path.setAttribute("name", location.name);
            
            // Map party color style class based on state data mapping
            const info = stateData[location.id];
            if (info && info.rulingParty) {
                path.classList.add(`ruling-${info.rulingParty.toLowerCase()}`);
            } else {
                path.classList.add("ruling-other");
            }

            // Path Hover Tooltip Events
            path.addEventListener("mousemove", (e) => {
                const name = location.name;
                const party = info ? info.rulingParty : "Unknown";
                mapTooltip.textContent = `${name} (${party})`;
                mapTooltip.style.display = "block";
                
                // Adjust position
                const rect = indiaMapContainer.getBoundingClientRect();
                const x = e.clientX - rect.left + 15;
                const y = e.clientY - rect.top + 15;
                mapTooltip.style.left = `${x}px`;
                mapTooltip.style.top = `${y}px`;
            });

            path.addEventListener("mouseleave", () => {
                mapTooltip.style.display = "none";
            });

            // Path Click Event
            path.addEventListener("click", () => {
                // Clear active paths
                const paths = svgElement.querySelectorAll("path");
                paths.forEach(p => p.classList.remove("active-state"));

                // Set new active path
                path.classList.add("active-state");
                activeStateId = location.id;
                
                // Clear active party buttons
                resetPartyFilterButtons();
                
                // Update detail display
                updateStateDetailPanel(location.id);
            });

            svgElement.appendChild(path);
        });

        // Inject to container
        indiaMapContainer.innerHTML = "";
        indiaMapContainer.appendChild(svgElement);

        // Set up Party Filter Buttons interactivity
        initializePartyButtons();
    }

    function initializePartyButtons() {
        const partyBtns = document.querySelectorAll("#partyFilterButtons .party-btn");
        if (partyBtns.length === 0) return;

        partyBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                // Switch active button style
                partyBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const selectedParty = btn.getAttribute("data-party");
                const paths = indiaMapContainer.querySelectorAll("path");

                // Clear single active state
                paths.forEach(p => p.classList.remove("active-state"));
                activeStateId = null;

                if (selectedParty === "all") {
                    // Reset map classes
                    paths.forEach(p => {
                        p.classList.remove("dimmed");
                        p.classList.remove("highlighted");
                        p.style.removeProperty('--party-color');
                    });

                    // Select default state (Karnataka)
                    const kaPath = document.getElementById("ka");
                    if (kaPath) {
                        kaPath.classList.add("active-state");
                        activeStateId = "ka";
                        updateStateDetailPanel("ka");
                    }
                } else {
                    const partyColor = `var(--color-${selectedParty.toLowerCase()})`;

                    paths.forEach(p => {
                        const info = stateData[p.id];
                        if (info && info.rulingParty === selectedParty) {
                            p.classList.add("highlighted");
                            p.classList.remove("dimmed");
                            p.style.setProperty('--party-color', partyColor);
                        } else {
                            p.classList.add("dimmed");
                            p.classList.remove("highlighted");
                            p.style.removeProperty('--party-color');
                        }
                    });

                    // Load aggregate party statistics in the detail panel
                    updatePartyDetailPanel(selectedParty);
                }
            });
        });
    }

    function resetPartyFilterButtons() {
        const partyBtns = document.querySelectorAll("#partyFilterButtons .party-btn");
        partyBtns.forEach(b => b.classList.remove("active"));
        const allBtn = document.querySelector("#partyFilterButtons [data-party='all']");
        if (allBtn) allBtn.classList.add("active");

        const paths = indiaMapContainer.querySelectorAll("path");
        paths.forEach(p => {
            p.classList.remove("dimmed");
            p.classList.remove("highlighted");
            p.style.removeProperty('--party-color');
        });
    }

    function updateStateDetailPanel(stateId) {
        const info = stateData[stateId];
        if (!info) {
            panelPlaceholder.style.display = "flex";
            panelContent.style.display = "none";
            return;
        }

        panelPlaceholder.style.display = "none";
        panelContent.style.display = "block";

        // Basic Info
        selectedStateName.textContent = info.name;
        selectedStatePartyBadge.textContent = `${info.rulingParty} (${info.alliance})`;
        selectedStatePartyBadge.className = "state-party-badge";
        selectedStatePartyBadge.classList.add(`ruling-${info.rulingParty.toLowerCase()}`);
        selectedStatePartyBadge.style.backgroundColor = `var(--color-${info.rulingParty.toLowerCase()}, var(--color-other))`;

        selectedStateCM.innerHTML = info.chiefMinister ? `CM: <strong>${info.chiefMinister}</strong>` : "Governing Body";

        // MPLADS Metrics
        mpladsAllocated.textContent = `₹${info.mplads.allocated.toFixed(1)} Cr`;
        mpladsReleased.textContent = `₹${info.mplads.released.toFixed(1)} Cr`;
        mpladsCompleted.textContent = info.mplads.completed.toLocaleString();
        mpladsSanctioned.textContent = info.mplads.sanctioned.toLocaleString();

        // Calculate MPLADS Completion Rate
        const completionRate = Math.round((info.mplads.completed / info.mplads.sanctioned) * 100);
        mpladsCompletionPercent.textContent = `${completionRate}%`;
        mpladsProgressBar.style.width = `${completionRate}%`;

        // Calculate Fund Utilization Rate
        const utilizationRate = Math.round((info.mplads.spent / info.mplads.released) * 100);
        mpladsUtilizationPercent.textContent = `${utilizationRate}%`;
        mpladsUtilizationBar.style.width = `${utilizationRate}%`;

        // Crime Metrics
        crimeRate.textContent = info.crime.crimeRate.toFixed(1);
        safetyRating.textContent = `${info.crime.safetyRating}%`;
        violentCrimes.textContent = info.crime.violentCrimes.toLocaleString();
        cyberCrimes.textContent = info.crime.cyberCrimes.toLocaleString();
    }

    function updatePartyDetailPanel(partyKey) {
        const party = politicalParties[partyKey];
        if (!party) return;

        // Find states ruled by this party
        const ruledStates = Object.keys(stateData).filter(id => stateData[id].rulingParty === partyKey);
        
        panelPlaceholder.style.display = "none";
        panelContent.style.display = "block";

        // Party Header
        selectedStateName.textContent = party.name + " Governance Summary";
        selectedStatePartyBadge.textContent = `${partyKey} (${party.alliance || 'No Alliance'})`;
        selectedStatePartyBadge.className = "state-party-badge";
        selectedStatePartyBadge.classList.add(`ruling-${partyKey.toLowerCase()}`);
        selectedStatePartyBadge.style.backgroundColor = party.color;
        
        selectedStateCM.innerHTML = `Governing <strong>${ruledStates.length}</strong> States / UTs`;

        if (ruledStates.length === 0) {
            mpladsAllocated.textContent = "₹0.0 Cr";
            mpladsReleased.textContent = "₹0.0 Cr";
            mpladsCompleted.textContent = "0";
            mpladsSanctioned.textContent = "0";
            mpladsCompletionPercent.textContent = "0%";
            mpladsProgressBar.style.width = "0%";
            mpladsUtilizationPercent.textContent = "0%";
            mpladsUtilizationBar.style.width = "0%";
            crimeRate.textContent = "N/A";
            safetyRating.textContent = "N/A";
            violentCrimes.textContent = "0";
            cyberCrimes.textContent = "0";
            return;
        }

        // Aggregate statistics
        let totalAllocated = 0;
        let totalReleased = 0;
        let totalSpent = 0;
        let totalRecommended = 0;
        let totalSanctioned = 0;
        let totalCompleted = 0;
        let totalPopulation = 0;
        let sumCrimeRate = 0;
        let sumSafety = 0;
        let totalViolent = 0;
        let totalCyber = 0;

        ruledStates.forEach(id => {
            const s = stateData[id];
            totalAllocated += s.mplads.allocated;
            totalReleased += s.mplads.released;
            totalSpent += s.mplads.spent;
            totalRecommended += s.mplads.recommended;
            totalSanctioned += s.mplads.sanctioned;
            totalCompleted += s.mplads.completed;
            totalPopulation += s.population;
            sumCrimeRate += s.crime.crimeRate;
            sumSafety += s.crime.safetyRating;
            totalViolent += s.crime.violentCrimes;
            totalCyber += s.crime.cyberCrimes;
        });

        const avgCrimeRate = sumCrimeRate / ruledStates.length;
        const avgSafety = sumSafety / ruledStates.length;

        // Populate panel
        mpladsAllocated.textContent = `₹${totalAllocated.toFixed(1)} Cr`;
        mpladsReleased.textContent = `₹${totalReleased.toFixed(1)} Cr`;
        mpladsCompleted.textContent = totalCompleted.toLocaleString();
        mpladsSanctioned.textContent = totalSanctioned.toLocaleString();

        const completionRate = Math.round((totalCompleted / totalSanctioned) * 100);
        mpladsCompletionPercent.textContent = `${completionRate}%`;
        mpladsProgressBar.style.width = `${completionRate}%`;

        const utilizationRate = Math.round((totalSpent / totalReleased) * 100);
        mpladsUtilizationPercent.textContent = `${utilizationRate}%`;
        mpladsUtilizationBar.style.width = `${utilizationRate}%`;

        crimeRate.textContent = avgCrimeRate.toFixed(1);
        safetyRating.textContent = `${Math.round(avgSafety)}%`;
        violentCrimes.textContent = totalViolent.toLocaleString();
        cyberCrimes.textContent = totalCyber.toLocaleString();
    }

    // ==========================================
    // 3. State Directory Grid & Filtering Logic
    // ==========================================
    stateSearchInput.addEventListener("input", renderStateDirectory);
    partyFilter.addEventListener("change", renderStateDirectory);
    allianceFilter.addEventListener("change", renderStateDirectory);
    sortFilter.addEventListener("change", renderStateDirectory);

    function renderStateDirectory() {
        const searchQuery = stateSearchInput.value.toLowerCase().trim();
        const selectedParty = partyFilter.value;
        const selectedAlliance = allianceFilter.value;
        const activeSort = sortFilter.value;

        // Filter states
        let filteredStates = Object.keys(stateData).map(id => ({ id, ...stateData[id] }));

        if (searchQuery) {
            filteredStates = filteredStates.filter(state => state.name.toLowerCase().includes(searchQuery));
        }

        if (selectedParty !== "all") {
            filteredStates = filteredStates.filter(state => state.rulingParty === selectedParty);
        }

        if (selectedAlliance !== "all") {
            filteredStates = filteredStates.filter(state => state.alliance === selectedAlliance);
        }

        // Sort states
        if (activeSort === "name") {
            filteredStates.sort((a, b) => a.name.localeCompare(b.name));
        } else if (activeSort === "completion") {
            filteredStates.sort((a, b) => {
                const rateA = a.mplads.completed / a.mplads.sanctioned;
                const rateB = b.mplads.completed / b.mplads.sanctioned;
                return rateB - rateA; // Descending
            });
        } else if (activeSort === "crime") {
            filteredStates.sort((a, b) => a.crime.crimeRate - b.crime.crimeRate); // Ascending
        } else if (activeSort === "population") {
            filteredStates.sort((a, b) => b.population - a.population); // Descending
        }

        // Render Cards
        statesCardGrid.innerHTML = "";
        
        if (filteredStates.length === 0) {
            statesCardGrid.innerHTML = `
                <div class="panel-placeholder" style="grid-column: span 12; min-height: 200px;">
                    <i class="fa-solid fa-face-frown"></i>
                    <h4>No states matched your filters</h4>
                </div>`;
            return;
        }

        filteredStates.forEach(state => {
            const card = document.createElement("div");
            card.className = "state-grid-card";
            
            const completionRate = Math.round((state.mplads.completed / state.mplads.sanctioned) * 100);
            
            card.innerHTML = `
                <div class="state-grid-header">
                    <span class="state-grid-name">${state.name}</span>
                    <span class="state-party-badge" style="background-color: var(--color-${state.rulingParty.toLowerCase()}, var(--color-other))">${state.rulingParty}</span>
                </div>
                <div style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 1rem;">
                    <span>CM: <strong>${state.chiefMinister || "Administrator"}</strong></span>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.75rem;">
                        <span>MPLADS Completion:</span>
                        <strong>${completionRate}%</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.75rem;">
                        <span>Crime Rate (per lakh):</span>
                        <strong>${state.crime.crimeRate}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.75rem;">
                        <span>Safety Score:</span>
                        <strong>${state.crime.safetyRating}%</strong>
                    </div>
                </div>
            `;

            // Action on card click
            card.addEventListener("click", () => {
                // Route to Map Tab
                navItems.forEach(nav => nav.classList.remove("active"));
                document.querySelector("[data-tab='dashboard']").classList.add("active");

                tabSections.forEach(section => section.classList.remove("active"));
                document.getElementById("tab-dashboard").classList.add("active");

                configureHeaderForTab("dashboard");

                // Select on map
                const mapPath = document.getElementById(state.id);
                if (mapPath) {
                    // Trigger native click style
                    const paths = indiaMapContainer.querySelectorAll("path");
                    paths.forEach(p => p.classList.remove("active-state"));
                    mapPath.classList.add("active-state");
                    
                    activeStateId = state.id;
                    updateStateDetailPanel(state.id);
                }
            });

            statesCardGrid.appendChild(card);
        });
    }

    // ==========================================
    // 4. National Parties Tab Rendering
    // ==========================================
    function renderPartiesTab() {
        partiesGrid.innerHTML = "";
        
        Object.keys(politicalParties).forEach(partyKey => {
            const party = politicalParties[partyKey];
            const activeStates = Object.keys(stateData).filter(id => stateData[id].rulingParty === partyKey);
            const governedStatesStr = activeStates.length > 0 
                ? activeStates.map(id => stateData[id].name).join(", ") 
                : "None";

            const card = document.createElement("div");
            card.className = "party-card";
            card.style.setProperty('--party-color', party.color);

            card.innerHTML = `
                <div class="party-card-header">
                    <div>
                        <h3 class="party-name-title">${partyKey}</h3>
                        <span style="font-size:0.8rem; color:var(--text-muted);">${party.name}</span>
                    </div>
                    <span class="party-alliance-badge" style="background-color: var(--color-${party.alliance ? party.alliance.toLowerCase() : 'other'})">${party.alliance}</span>
                </div>
                
                <div class="party-symbol-box" style="border: 2px solid ${party.color}">
                    ${party.symbol.split(" ")[0]}
                </div>
                
                <div class="party-detail-list">
                    <div class="party-detail-item">
                        <span class="party-detail-label">Founded:</span>
                        <span class="party-detail-val">${party.founded}</span>
                    </div>
                    <div class="party-detail-item">
                        <span class="party-detail-label">President/Leader:</span>
                        <span class="party-detail-val">${party.president}</span>
                    </div>
                    <div class="party-detail-item">
                        <span class="party-detail-label">Lok Sabha Seats:</span>
                        <span class="party-detail-val">${party.seatsLokSabha} / 543</span>
                    </div>
                    <div class="party-detail-item" style="flex-direction: column; gap: 0.25rem;">
                        <span class="party-detail-label">Governing States (${activeStates.length}):</span>
                        <span class="party-detail-val" style="text-align: left; font-size: 0.8rem; line-height: 1.3;">${governedStatesStr}</span>
                    </div>
                    <div class="party-detail-item" style="flex-direction: column; gap: 0.25rem; margin-top: 0.5rem; border-top: 1px solid var(--border-color); padding-top: 0.5rem;">
                        <span class="party-detail-label" style="font-size: 0.75rem;">Core Philosophy:</span>
                        <span class="party-detail-val" style="text-align: left; font-size: 0.75rem; color: var(--text-secondary); font-style: italic;">${party.ideology}</span>
                    </div>
                </div>
            `;

            partiesGrid.appendChild(card);
        });
    }

    // ==========================================
    // 5. Performance Comparison Logic & Charting
    // ==========================================
    compareStateA.addEventListener("change", updateComparisonDashboard);
    compareStateB.addEventListener("change", updateComparisonDashboard);

    function initComparisonDropdowns() {
        if (compareStateA.options.length > 0) return; // Already loaded

        const states = Object.keys(stateData)
            .map(id => ({ id, name: stateData[id].name }))
            .sort((a, b) => a.name.localeCompare(b.name));

        states.forEach(state => {
            const optA = document.createElement("option");
            optA.value = state.id;
            optA.textContent = state.name;
            compareStateA.appendChild(optA);

            const optB = document.createElement("option");
            optB.value = state.id;
            optB.textContent = state.name;
            compareStateB.appendChild(optB);
        });

        // Set initial comparative pairs: Uttar Pradesh (up) vs Karnataka (ka)
        compareStateA.value = "up";
        compareStateB.value = "ka";
    }

    function updateComparisonDashboard() {
        const idA = compareStateA.value;
        const idB = compareStateB.value;

        const stateA = stateData[idA];
        const stateB = stateData[idB];

        if (!stateA || !stateB) return;

        // Render comparative columns
        renderCompareColumn("A", stateA, stateB);
        renderCompareColumn("B", stateB, stateA);

        // Update Charts
        renderCompareCharts(stateA, stateB);
    }

    function renderCompareColumn(prefix, current, opponent) {
        // Strip Stripe & badges
        const stripe = document.getElementById(`compareStripe${prefix}`);
        stripe.style.backgroundColor = `var(--color-${current.rulingParty.toLowerCase()}, var(--color-other))`;
        
        const badge = document.getElementById(`compareBadge${prefix}`);
        badge.textContent = `${current.rulingParty} (${current.alliance})`;
        badge.style.backgroundColor = `var(--color-${current.rulingParty.toLowerCase()}, var(--color-other))`;

        document.getElementById(`compareName${prefix}`).textContent = current.name;
        document.getElementById(`compareCM${prefix}`).innerHTML = current.chiefMinister ? `CM: <strong>${current.chiefMinister}</strong>` : "Governing Body";

        const metricsContainer = document.getElementById(`compareMetrics${prefix}`);
        metricsContainer.innerHTML = "";

        // Calculations for Comparative Deltas
        const compRateCur = (current.mplads.completed / current.mplads.sanctioned) * 100;
        const compRateOpp = (opponent.mplads.completed / opponent.mplads.sanctioned) * 100;
        const compDiff = compRateCur - compRateOpp;

        const utilRateCur = (current.mplads.spent / current.mplads.released) * 100;
        const utilRateOpp = (opponent.mplads.spent / opponent.mplads.released) * 100;
        const utilDiff = utilRateCur - utilRateOpp;

        const crimeDiff = current.crime.crimeRate - opponent.crime.crimeRate;
        const safetyDiff = current.crime.safetyRating - opponent.crime.safetyRating;

        // Helper to format Delta UI
        const getDeltaHtml = (diff, lowerIsBetter = false) => {
            if (diff === 0) return `<span class="diff-badge diff-neutral">Equal</span>`;
            
            const sign = diff > 0 ? "+" : "";
            const formatted = `${sign}${diff.toFixed(1)}%`;
            
            const isBetter = lowerIsBetter ? diff < 0 : diff > 0;
            const badgeClass = isBetter ? "diff-better" : "diff-worse";
            const icon = isBetter ? "fa-caret-up" : "fa-caret-down";
            
            return `<span class="diff-badge ${badgeClass}"><i class="fa-solid ${icon}"></i> ${formatted}</span>`;
        };

        const metricsList = [
            {
                label: "MPLADS Project Completion Rate",
                value: `${compRateCur.toFixed(1)}%`,
                delta: getDeltaHtml(compDiff)
            },
            {
                label: "Fund Utilization Ratio",
                value: `${utilRateCur.toFixed(1)}%`,
                delta: getDeltaHtml(utilDiff)
            },
            {
                label: "NCRB Crime Rate (per lakh)",
                value: current.crime.crimeRate.toFixed(1),
                delta: getDeltaHtml(crimeDiff, true) // Lower is better
            },
            {
                label: "Safety Performance Score",
                value: `${current.crime.safetyRating}%`,
                delta: getDeltaHtml(safetyDiff)
            }
        ];

        metricsList.forEach(m => {
            const item = document.createElement("div");
            item.className = "comparison-metric-item";
            item.innerHTML = `
                <div class="comparison-metric-label-row">
                    <span>${m.label}</span>
                    ${m.delta}
                </div>
                <div class="comparison-metric-value-row">
                    <span>${m.value}</span>
                </div>
            `;
            metricsContainer.appendChild(item);
        });
    }

    function renderCompareCharts(stateA, stateB) {
        // Destroy existing chart instances if they exist
        if (compareChartWorksInstance) compareChartWorksInstance.destroy();
        if (compareChartCrimeInstance) compareChartCrimeInstance.destroy();

        // Chart styling colors matching active theme
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const gridColor = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.08)";
        const labelColor = isDark ? "#94a3b8" : "#475569";
        
        const colorA = `var(--color-${stateA.rulingParty.toLowerCase()}, var(--color-primary))`;
        const colorB = `var(--color-${stateB.rulingParty.toLowerCase()}, var(--color-other))`;

        // Canvas Elements
        const ctxWorks = document.getElementById("compareWorksChart").getContext("2d");
        const ctxCrime = document.getElementById("compareCrimeChart").getContext("2d");

        // 1. Projects Chart (Stacked Bar Chart: Completed vs Sanctioned)
        compareChartWorksInstance = new Chart(ctxWorks, {
            type: 'bar',
            data: {
                labels: [stateA.name, stateB.name],
                datasets: [
                    {
                        label: 'Completed Projects',
                        data: [stateA.mplads.completed, stateB.mplads.completed],
                        backgroundColor: [
                            colorA === 'var(--color-primary)' ? '#6366f1' : colorA,
                            colorB === 'var(--color-other)' ? '#94a3b8' : colorB
                        ],
                        borderRadius: 6,
                        maxBarThickness: 50
                    },
                    {
                        label: 'Remaining Sanctioned Projects',
                        data: [
                            stateA.mplads.sanctioned - stateA.mplads.completed,
                            stateB.mplads.sanctioned - stateB.mplads.completed
                        ],
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)',
                        borderRadius: 6,
                        maxBarThickness: 50
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true,
                        grid: { display: false },
                        ticks: { color: labelColor }
                    },
                    y: {
                        stacked: true,
                        grid: { color: gridColor },
                        ticks: { color: labelColor }
                    }
                },
                plugins: {
                    legend: {
                        labels: { color: labelColor }
                    }
                }
            }
        });

        // 2. Crime Rates Chart (Grouped Bar Chart: Overall Rate, Cyber, Violent scaled)
        compareChartCrimeInstance = new Chart(ctxCrime, {
            type: 'bar',
            data: {
                labels: ['Crime Rate (per lakh)', 'Cybercrime Count / 10', 'Violent Crime Count / 100'],
                datasets: [
                    {
                        label: stateA.name,
                        data: [
                            stateA.crime.crimeRate, 
                            stateA.crime.cyberCrimes / 10, 
                            stateA.crime.violentCrimes / 100
                        ],
                        backgroundColor: colorA === 'var(--color-primary)' ? '#6366f1' : colorA,
                        borderRadius: 6,
                        maxBarThickness: 35
                    },
                    {
                        label: stateB.name,
                        data: [
                            stateB.crime.crimeRate, 
                            stateB.crime.cyberCrimes / 10, 
                            stateB.crime.violentCrimes / 100
                        ],
                        backgroundColor: colorB === 'var(--color-other)' ? '#94a3b8' : colorB,
                        borderRadius: 6,
                        maxBarThickness: 35
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: labelColor }
                    },
                    y: {
                        grid: { color: gridColor },
                        ticks: { color: labelColor }
                    }
                },
                plugins: {
                    legend: {
                        labels: { color: labelColor }
                    }
                }
            }
        });
    }

    // ==========================================
    // Initialize Dashboard on Load
    // ==========================================
    initializeIndiaMap();
    
    // Auto-select Karnataka as initial showcase state on load
    const initialSelectPath = document.getElementById("ka");
    if (initialSelectPath) {
        initialSelectPath.classList.add("active-state");
        activeStateId = "ka";
        updateStateDetailPanel("ka");
    }
});
