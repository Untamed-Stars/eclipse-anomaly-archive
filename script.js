
/* =========================================================
   ECLIPSE | ANOMALY ARCHIVE
   Core Game Engine
   ========================================================= */

/* =========================================================
   01. CONFIGURATION
   ========================================================= */

const CONFIG = {
    saveKey: "eclipse_archive_save_v1",

    maxEnergy: 100,
    energyPerScan: 10,
    energyRegeneration: 2,
    regenerationInterval: 5000,

    scanDuration: 2500,

    baseResearchReward: 12,
    mutationChance: 0.025,

    maxActivityEntries: 30,
    maxArchiveDisplay: 200
};


/* =========================================================
   02. ANOMALY DATABASE
   ========================================================= */

const ANOMALIES = [

    // ASTEROIDS
    {
        id: "asteroid-01",
        name: "Ironbound Fragment",
        type: "asteroid",
        rarity: "common",
        icon: "☄",
        description: "A dense metallic fragment containing traces of iron and nickel.",
        baseValue: 8
    },
    {
        id: "asteroid-02",
        name: "Silicate Drifter",
        type: "asteroid",
        rarity: "common",
        icon: "◈",
        description: "A weathered silicate body drifting through a distant orbital field.",
        baseValue: 10
    },
    {
        id: "asteroid-03",
        name: "Carbon Veil",
        type: "asteroid",
        rarity: "uncommon",
        icon: "◆",
        description: "A carbon-rich asteroid with an unusual reflective surface.",
        baseValue: 22
    },
    {
        id: "asteroid-04",
        name: "Prismatic Core",
        type: "asteroid",
        rarity: "rare",
        icon: "◇",
        description: "A crystalline asteroid displaying an unusual spectrum of reflected light.",
        baseValue: 55
    },
    {
        id: "asteroid-05",
        name: "Nullstone",
        type: "asteroid",
        rarity: "epic",
        icon: "⬡",
        description: "An exceptionally unusual mineral body with unexplained absorption properties.",
        baseValue: 110
    },

    // NEBULAE
    {
        id: "nebula-01",
        name: "Dustveil Cloud",
        type: "nebula",
        rarity: "uncommon",
        icon: "✧",
        description: "A diffuse interstellar cloud containing dense concentrations of cosmic dust.",
        baseValue: 25
    },
    {
        id: "nebula-02",
        name: "Amber Expanse",
        type: "nebula",
        rarity: "rare",
        icon: "✦",
        description: "An enormous amber-coloured cloud illuminated by distant stellar radiation.",
        baseValue: 65
    },
    {
        id: "nebula-03",
        name: "Ghostlight Nebula",
        type: "nebula",
        rarity: "epic",
        icon: "✺",
        description: "A luminous nebula whose emission patterns appear unusually structured.",
        baseValue: 130
    },
    {
        id: "nebula-04",
        name: "Eternal Bloom",
        type: "nebula",
        rarity: "legendary",
        icon: "❋",
        description: "A rare stellar cloud displaying an extraordinarily persistent energy signature.",
        baseValue: 350
    },

    // BLACK HOLES
    {
        id: "blackhole-01",
        name: "Dormant Singularity",
        type: "black-hole",
        rarity: "rare",
        icon: "●",
        description: "A compact gravitational singularity with minimal observable activity.",
        baseValue: 75
    },
    {
        id: "blackhole-02",
        name: "Gravitational Maw",
        type: "black-hole",
        rarity: "epic",
        icon: "◉",
        description: "A massive gravitational anomaly surrounded by a distorted accretion field.",
        baseValue: 160
    },
    {
        id: "blackhole-03",
        name: "Event Horizon",
        type: "black-hole",
        rarity: "legendary",
        icon: "⦿",
        description: "An unusually energetic singularity exhibiting extreme gravitational distortion.",
        baseValue: 450
    },
    {
        id: "blackhole-04",
        name: "Abyssal Crown",
        type: "black-hole",
        rarity: "mythic",
        icon: "✹",
        description: "A colossal gravitational structure surrounded by an unexplained luminous halo.",
        baseValue: 1200
    },

    // SUPERNOVAE
    {
        id: "supernova-01",
        name: "Stellar Remnant",
        type: "supernova",
        rarity: "epic",
        icon: "✴",
        description: "A luminous remnant left behind by a massive stellar explosion.",
        baseValue: 180
    },
    {
        id: "supernova-02",
        name: "Radiant Collapse",
        type: "supernova",
        rarity: "legendary",
        icon: "✷",
        description: "A highly energetic stellar remnant surrounded by expanding radiation.",
        baseValue: 500
    },
    {
        id: "supernova-03",
        name: "Phoenix Event",
        type: "supernova",
        rarity: "mythic",
        icon: "✹",
        description: "An exceptionally rare stellar event with a distinctive repeating emission signature.",
        baseValue: 1500
    },

    // UNKNOWN
    {
        id: "unknown-01",
        name: "Unclassified Signal",
        type: "unknown",
        rarity: "legendary",
        icon: "?",
        description: "An unidentified signal with no matching record in the current archive.",
        baseValue: 600
    },
    {
        id: "unknown-02",
        name: "The Unwritten",
        type: "unknown",
        rarity: "mythic",
        icon: "∅",
        description: "An anomaly that appears to contradict established astronomical classifications.",
        baseValue: 2000
    },
    {
        id: "unknown-03",
        name: "Eclipse Fragment",
        type: "unknown",
        rarity: "exotic",
        icon: "◉",
        description: "An extraordinarily rare phenomenon. Its origin and composition remain unknown.",
        baseValue: 5000
    }

];


/* =========================================================
   03. RARITY SYSTEM
   ========================================================= */

const RARITIES = {
    common: {
        label: "COMMON",
        weight: 5500,
        multiplier: 1
    },
    uncommon: {
        label: "UNCOMMON",
        weight: 2500,
        multiplier: 1.5
    },
    rare: {
        label: "RARE",
        weight: 1200,
        multiplier: 2.5
    },
    epic: {
        label: "EPIC",
        weight: 550,
        multiplier: 5
    },
    legendary: {
        label: "LEGENDARY",
        weight: 200,
        multiplier: 12
    },
    mythic: {
        label: "MYTHIC",
        weight: 45,
        multiplier: 30
    },
    exotic: {
        label: "EXOTIC",
        weight: 5,
        multiplier: 100
    }
};


/* =========================================================
   04. UPGRADE DATABASE
   ========================================================= */

const UPGRADES = {

    scanner: {
        name: "Advanced Scanner",
        description: "Improves anomaly detection and increases discovery quality.",
        baseCost: 100,
        costMultiplier: 1.8,
        maxLevel: 25,
        effectDescription: "+5% luck per level",
        effect: level => 1 + level * 0.05
    },

    energy: {
        name: "Energy Capacitor",
        description: "Increases maximum scan energy capacity.",
        baseCost: 125,
        costMultiplier: 1.65,
        maxLevel: 20,
        effectDescription: "+20 maximum energy per level",
        effect: level => CONFIG.maxEnergy + level * 20
    },

    regeneration: {
        name: "Reactor Efficiency",
        description: "Improves passive scan energy regeneration.",
        baseCost: 150,
        costMultiplier: 1.75,
        maxLevel: 20,
        effectDescription: "+1 energy regeneration per level",
        effect: level => CONFIG.energyRegeneration + level
    },

    research: {
        name: "Research Accelerator",
        description: "Increases research data gained from discoveries.",
        baseCost: 200,
        costMultiplier: 1.85,
        maxLevel: 25,
        effectDescription: "+10% research rewards per level",
        effect: level => 1 + level * 0.1
    },

    mutation: {
        name: "Quantum Resonator",
        description: "Increases the chance of discovering mutated anomalies.",
        baseCost: 350,
        costMultiplier: 2,
        maxLevel: 15,
        effectDescription: "+1% mutation chance per level",
        effect: level => CONFIG.mutationChance + level * 0.01
    },

    efficiency: {
        name: "Energy Optimization",
        description: "Reduces the energy cost of scanning.",
        baseCost: 275,
        costMultiplier: 1.9,
        maxLevel: 10,
        effectDescription: "-5% energy cost per level",
        effect: level => Math.max(0.5, 1 - level * 0.05)
    }

};


/* =========================================================
   05. DEFAULT GAME STATE
   ========================================================= */

function createDefaultState() {
    return {
        version: 1,

        resources: {
            researchData: 0,
            totalDataEarned: 0,
            energy: CONFIG.maxEnergy
        },

        progression: {
            totalScans: 0,
            totalDiscoveries: 0,
            mutations: 0,
            startedAt: Date.now(),
            highestRarity: "common"
        },

        upgrades: {
            scanner: 0,
            energy: 0,
            regeneration: 0,
            research: 0,
            mutation: 0,
            efficiency: 0
        },

        archive: [],

        activity: [],

        settings: {
            sound: true
        },

        lastSaved: Date.now()
    };
}


let game = createDefaultState();

let isScanning = false;
let scanInterval = null;
let currentDiscovery = null;


/* =========================================================
   06. SAVE SYSTEM
   ========================================================= */

function saveGame() {
    try {
        game.lastSaved = Date.now();

        localStorage.setItem(
            CONFIG.saveKey,
            JSON.stringify(game)
        );

        return true;

    } catch (error) {
        console.error("ECLIPSE SAVE ERROR:", error);
        notify("Unable to save game data.", "error");
        return false;
    }
}


function loadGame() {
    try {
        const saved = localStorage.getItem(CONFIG.saveKey);

        if (!saved) {
            game = createDefaultState();
            return;
        }

        const parsed = JSON.parse(saved);
        const defaults = createDefaultState();

        if (!parsed || parsed.version !== defaults.version) {
            console.warn("Unsupported save version.");
            game = defaults;
            return;
        }

        game = {
            ...defaults,
            ...parsed,

            resources: {
                ...defaults.resources,
                ...parsed.resources
            },

            progression: {
                ...defaults.progression,
                ...parsed.progression
            },

            upgrades: {
                ...defaults.upgrades,
                ...parsed.upgrades
            },

            settings: {
                ...defaults.settings,
                ...parsed.settings
            },

            archive: Array.isArray(parsed.archive) ? parsed.archive : [],
            activity: Array.isArray(parsed.activity) ? parsed.activity : []
        };

        game.resources.energy = Math.min(
            getMaxEnergy(),
            Math.max(0, Number(game.resources.energy) || 0)
        );

        applyOfflineRegeneration();

    } catch (error) {
        console.error("ECLIPSE LOAD ERROR:", error);
        game = createDefaultState();
    }
}


function applyOfflineRegeneration() {
    const elapsed = Math.max(
        0,
        Date.now() - (game.lastSaved || Date.now())
    );

    const intervals = Math.floor(
        elapsed / CONFIG.regenerationInterval
    );

    const recovered = intervals * getRegenerationRate();

    game.resources.energy = Math.min(
        getMaxEnergy(),
        game.resources.energy + recovered
    );
}


/* =========================================================
   07. GAME CALCULATIONS
   ========================================================= */

function getUpgradeLevel(id) {
    return game.upgrades[id] || 0;
}


function getLuck() {
    return UPGRADES.scanner.effect(
        getUpgradeLevel("scanner")
    );
}


function getMaxEnergy() {
    return UPGRADES.energy.effect(
        getUpgradeLevel("energy")
    );
}


function getRegenerationRate() {
    return UPGRADES.regeneration.effect(
        getUpgradeLevel("regeneration")
    );
}


function getResearchMultiplier() {
    return UPGRADES.research.effect(
        getUpgradeLevel("research")
    );
}


function getMutationChance() {
    return Math.min(
        0.5,
        UPGRADES.mutation.effect(
            getUpgradeLevel("mutation")
        )
    );
}


function getEnergyCost() {
    return Math.max(
        1,
        Math.ceil(
            CONFIG.energyPerScan *
            UPGRADES.efficiency.effect(
                getUpgradeLevel("efficiency")
            )
        )
    );
}


function getUpgradeCost(id) {
    const upgrade = UPGRADES[id];

    if (!upgrade) return Infinity;

    const level = getUpgradeLevel(id);

    return Math.floor(
        upgrade.baseCost *
        Math.pow(upgrade.costMultiplier, level)
    );
}


/* =========================================================
   08. RESOURCE MANAGEMENT
   ========================================================= */

function addResearchData(amount) {
    const value = Math.max(0, Math.floor(amount));

    game.resources.researchData += value;
    game.resources.totalDataEarned += value;

    updateInterface();
    saveGame();
}


function spendResearchData(amount) {
    const value = Math.max(0, Math.floor(amount));

    if (game.resources.researchData < value) {
        return false;
    }

    game.resources.researchData -= value;

    updateInterface();
    saveGame();

    return true;
}


function regenerateEnergy() {
    if (game.resources.energy >= getMaxEnergy()) return;

    game.resources.energy = Math.min(
        getMaxEnergy(),
        game.resources.energy + getRegenerationRate()
    );

    updateInterface();
    saveGame();
}


/* =========================================================
   09. ANOMALY GENERATION
   ========================================================= */

function getWeightedRarity() {
    const luck = getLuck();

    const adjusted = Object.entries(RARITIES).map(
        ([id, rarity]) => ({
            id,
            weight: rarity.weight *
                Math.pow(luck, rarity.multiplier - 1)
        })
    );

    const totalWeight = adjusted.reduce(
        (sum, rarity) => sum + rarity.weight,
        0
    );

    let roll = Math.random() * totalWeight;

    for (const rarity of adjusted) {
        roll -= rarity.weight;

        if (roll <= 0) {
            return rarity.id;
        }
    }

    return "common";
}


function generateAnomaly() {
    const rarity = getWeightedRarity();

    const candidates = ANOMALIES.filter(
        anomaly => anomaly.rarity === rarity
    );

    if (!candidates.length) {
        return {
            ...ANOMALIES[0],
            instanceId: crypto.randomUUID(),
            discoveredAt: Date.now()
        };
    }

    const selected = candidates[
        Math.floor(Math.random() * candidates.length)
    ];

    const isMutated = Math.random() < getMutationChance();

    const discovery = {
        ...selected,

        instanceId: crypto.randomUUID(),

        discoveredAt: Date.now(),

        mutated: isMutated,

        mutation: isMutated ? generateMutation() : null
    };

    return discovery;
}


function generateMutation() {
    const mutations = [
        {
            id: "luminous",
            name: "Luminous",
            description: "Displays an unusual internal glow.",
            multiplier: 2,
            icon: "✧"
        },
        {
            id: "unstable",
            name: "Unstable",
            description: "Exhibits fluctuating energy readings.",
            multiplier: 2.5,
            icon: "⚡"
        },
        {
            id: "ancient",
            name: "Ancient",
            description: "Displays signs of an exceptionally old origin.",
            multiplier: 3,
            icon: "⌛"
        },
        {
            id: "fractured",
            name: "Fractured",
            description: "Appears to exist in several overlapping states.",
            multiplier: 4,
            icon: "◇"
        },
        {
            id: "resonant",
            name: "Resonant",
            description: "Emits a distinctive repeating signal.",
            multiplier: 3.5,
            icon: "◎"
        }
    ];

    return {
        ...mutations[
            Math.floor(Math.random() * mutations.length)
        ]
    };
}


/* =========================================================
   10. DISCOVERY VALUE
   ========================================================= */

function calculateDiscoveryReward(discovery) {
    const rarity = RARITIES[discovery.rarity];

    const base = discovery.baseValue * rarity.multiplier;

    const mutationMultiplier = discovery.mutated
        ? discovery.mutation.multiplier
        : 1;

    return Math.max(
        1,
        Math.floor(
            base *
            getResearchMultiplier() *
            mutationMultiplier
        )
    );
}


/* =========================================================
   11. SCANNING SYSTEM
   ========================================================= */

function startScan() {
    if (isScanning) return;

    const energyCost = getEnergyCost();

    if (game.resources.energy < energyCost) {
        notify("Insufficient scan energy.", "error");
        return;
    }

    game.resources.energy -= energyCost;

    game.progression.totalScans++;

    isScanning = true;

    const scanner = document.getElementById("scanner-display");
    const button = document.getElementById("scan-button");
    const status = document.getElementById("scanner-status");

    scanner.classList.add("scanning");

    button.disabled = true;
    button.textContent = "ANALYSING...";

    status.textContent = "ANALYSING SIGNAL";

    addActivity("Deep-space scan initiated.");

    updateInterface();
    saveGame();

    scanInterval = setTimeout(() => {
        completeScan();
    }, CONFIG.scanDuration);
}


function completeScan() {
    if (!isScanning) return;

    const discovery = generateAnomaly();

    currentDiscovery = discovery;

    game.archive.push(discovery);

    game.progression.totalDiscoveries++;

    if (discovery.mutated) {
        game.progression.mutations++;
    }

    const reward = calculateDiscoveryReward(discovery);

    game.resources.researchData += reward;
    game.resources.totalDataEarned += reward;

    updateHighestRarity(discovery.rarity);

    isScanning = false;

    const scanner = document.getElementById("scanner-display");
    const button = document.getElementById("scan-button");
    const status = document.getElementById("scanner-status");

    scanner.classList.remove("scanning");

    button.disabled = false;
    button.innerHTML = '<span class="button-icon">⌕</span> INITIATE SCAN';

    status.textContent = "ANOMALY DETECTED";

    showLatestDiscovery(discovery);
    addActivity(
        `Discovered ${discovery.name} [${discovery.rarity.toUpperCase()}].`
    );

    if (discovery.mutated) {
        addActivity(`Mutation detected: ${discovery.mutation.name}.`);
    }

    notify(
        `Discovery recorded: ${discovery.name}`,
        "success"
    );

    updateInterface();
    saveGame();

    scanInterval = null;
}


function cancelScan() {
    if (!isScanning) return;

    clearTimeout(scanInterval);

    isScanning = false;

    document.getElementById("scanner-display")
        .classList.remove("scanning");

    document.getElementById("scan-button").disabled = false;

    document.getElementById("scan-button").innerHTML =
        '<span class="button-icon">⌕</span> INITIATE SCAN';

    document.getElementById("scanner-status").textContent =
        "SCAN CANCELLED";

    notify("Scan cancelled. Energy was not refunded.", "error");

    saveGame();
}


function updateHighestRarity(rarity) {
    const order = Object.keys(RARITIES);

    const current = order.indexOf(
        game.progression.highestRarity
    );

    const discovered = order.indexOf(rarity);

    if (discovered > current) {
        game.progression.highestRarity = rarity;
    }
}


/* =========================================================
   12. ARCHIVE SYSTEM
   ========================================================= */

function renderArchive() {
    const grid = document.getElementById("archive-grid");

    const search = document.getElementById("archive-search")
        .value.toLowerCase();

    const rarity = document.getElementById("archive-rarity-filter")
        .value;

    const type = document.getElementById("archive-type-filter")
        .value;

    const filtered = game.archive.filter(discovery => {
        const matchesSearch =
            discovery.name.toLowerCase().includes(search) ||
            discovery.description.toLowerCase().includes(search);

        const matchesRarity =
            rarity === "all" || discovery.rarity === rarity;

        const matchesType =
            type === "all" || discovery.type === type;

        return matchesSearch && matchesRarity && matchesType;
    });

    const visible = filtered.slice(-CONFIG.maxArchiveDisplay).reverse();

    if (!visible.length) {
        grid.innerHTML = `
            <div class="archive-empty">
                <span>◇</span>
                <h3>No matching discoveries</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = visible.map(discovery => `
        <article
            class="anomaly-card"
            data-instance="${escapeHTML(discovery.instanceId)}"
            tabindex="0"
            role="button"
        >
            <div class="anomaly-icon">
                ${escapeHTML(discovery.icon)}
            </div>

            <h3>${escapeHTML(discovery.name)}</h3>

            <p class="rarity-${escapeHTML(discovery.rarity)}">
                ${escapeHTML(discovery.rarity.toUpperCase())}
                ${discovery.mutated ? " · MUTATED" : ""}
            </p>

        </article>
    `).join("");

    grid.querySelectorAll(".anomaly-card").forEach(card => {
        card.addEventListener("click", () => {
            openDiscovery(card.dataset.instance);
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openDiscovery(card.dataset.instance);
            }
        });
    });
}


function openDiscovery(instanceId) {
    const discovery = game.archive.find(
        item => item.instanceId === instanceId
    );

    if (!discovery) return;

    const modal = document.getElementById("discovery-modal");
    const content = document.getElementById("modal-discovery-content");

    content.innerHTML = `
        <div class="discovery-visual">
            ${escapeHTML(discovery.icon)}
        </div>

        <span class="eyebrow">ARCHIVE RECORD</span>

        <h2>${escapeHTML(discovery.name)}</h2>

        <span class="discovery-rarity rarity-${escapeHTML(discovery.rarity)}">
            ${escapeHTML(discovery.rarity.toUpperCase())}
        </span>

        <p class="discovery-description">
            ${escapeHTML(discovery.description)}
        </p>

        <div class="discovery-details">
            <p><strong>Classification:</strong> ${escapeHTML(discovery.type)}</p>
            <p><strong>Base value:</strong> ${discovery.baseValue}</p>
            <p><strong>Research reward:</strong> ${calculateDiscoveryReward(discovery)}</p>
            <p><strong>Mutation:</strong> ${
                discovery.mutated
                    ? escapeHTML(discovery.mutation.name)
                    : "None"
            }</p>
            <p><strong>Recorded:</strong> ${new Date(discovery.discoveredAt).toLocaleString()}</p>
        </div>
    `;

    modal.hidden = false;
}


function closeDiscovery() {
    document.getElementById("discovery-modal").hidden = true;
}


/* =========================================================
   13. UPGRADE SYSTEM
   ========================================================= */

function purchaseUpgrade(id) {
    const upgrade = UPGRADES[id];

    if (!upgrade) return;

    const level = getUpgradeLevel(id);

    if (level >= upgrade.maxLevel) {
        notify("Upgrade has reached maximum level.", "error");
        return;
    }

    const cost = getUpgradeCost(id);

    if (!spendResearchData(cost)) {
        notify("Insufficient research data.", "error");
        return;
    }

    game.upgrades[id]++;

    addActivity(`${upgrade.name} upgraded to level ${level + 1}.`);

    notify(`${upgrade.name} upgraded!`, "success");

    updateInterface();
    renderUpgrades();
    saveGame();
}


function renderUpgrades() {
    const grid = document.getElementById("upgrade-grid");

    grid.innerHTML = Object.entries(UPGRADES).map(
        ([id, upgrade]) => {

            const level = getUpgradeLevel(id);
            const cost = getUpgradeCost(id);
            const maxed = level >= upgrade.maxLevel;

            return `
                <article class="upgrade-card">

                    <span class="eyebrow">EQUIPMENT DEVELOPMENT</span>

                    <h3>${escapeHTML(upgrade.name)}</h3>

                    <p>${escapeHTML(upgrade.description)}</p>

                    <div class="upgrade-level">
                        LEVEL ${level} / ${upgrade.maxLevel}
                    </div>

                    <p>${escapeHTML(upgrade.effectDescription)}</p>

                    <button
                        class="secondary-button"
                        data-upgrade="${id}"
                        ${maxed ? "disabled" : ""}
                    >
                        ${maxed ? "MAXIMUM LEVEL" : `UPGRADE · ${formatNumber(cost)} DATA`}
                    </button>

                </article>
            `;
        }
    ).join("");

    grid.querySelectorAll("[data-upgrade]").forEach(button => {
        button.addEventListener("click", () => {
            purchaseUpgrade(button.dataset.upgrade);
        });
    });
}


/* =========================================================
   14. ACTIVITY SYSTEM
   ========================================================= */

function addActivity(message) {
    game.activity.unshift({
        message,
        timestamp: Date.now()
    });

    game.activity = game.activity.slice(
        0,
        CONFIG.maxActivityEntries
    );

    renderActivity();
}


function renderActivity() {
    const container = document.getElementById("activity-log");

    if (!game.activity.length) {
        container.innerHTML = `
            <div class="activity-empty">
                No recorded activity.
            </div>
        `;

        return;
    }

    container.innerHTML = game.activity.map(entry => `
        <div class="activity-entry">
            <span class="activity-marker"></span>

            <span class="activity-message">
                ${escapeHTML(entry.message)}
            </span>

            <span class="activity-time">
                ${new Date(entry.timestamp).toLocaleTimeString()}
            </span>
        </div>
    `).join("");
}


/* =========================================================
   15. DISCOVERY DISPLAY
   ========================================================= */

function showLatestDiscovery(discovery) {
    const container = document.getElementById("latest-discovery");

    const reward = calculateDiscoveryReward(discovery);

    container.innerHTML = `
        <div class="discovery-result">

            <div class="discovery-visual">
                ${escapeHTML(discovery.icon)}
            </div>

            <span class="discovery-rarity rarity-${escapeHTML(discovery.rarity)}">
                ${escapeHTML(discovery.rarity.toUpperCase())}
            </span>

            <h3 class="discovery-name">
                ${escapeHTML(discovery.name)}
            </h3>

            <p class="discovery-description">
                ${escapeHTML(discovery.description)}
            </p>

            ${
                discovery.mutated
                    ? `<span class="discovery-rarity">${escapeHTML(discovery.mutation.icon)} ${escapeHTML(discovery.mutation.name.toUpperCase())}</span>`
                    : ""
            }

            <p class="discovery-description">
                +${formatNumber(reward)} RESEARCH DATA
            </p>

            <button
                class="secondary-button"
                id="view-latest-discovery"
            >
                VIEW ARCHIVE RECORD
            </button>

        </div>
    `;

    document.getElementById("view-latest-discovery")
        .addEventListener("click", () => {
            openDiscovery(discovery.instanceId);
        });
}


/* =========================================================
   16. STATISTICS
   ========================================================= */

function renderStatistics() {
    document.getElementById("stat-total-scans").textContent =
        formatNumber(game.progression.totalScans);

    document.getElementById("stat-total-discoveries").textContent =
        formatNumber(game.progression.totalDiscoveries);

    document.getElementById("stat-rarest").textContent =
        game.progression.totalDiscoveries
            ? game.progression.highestRarity.toUpperCase()
            : "None";

    document.getElementById("stat-total-data").textContent =
        formatNumber(game.resources.totalDataEarned);

    document.getElementById("stat-mutations").textContent =
        formatNumber(game.progression.mutations);

    const elapsed = Date.now() - game.progression.startedAt;

    const minutes = Math.floor(elapsed / 60000);

    document.getElementById("stat-time").textContent =
        `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}


/* =========================================================
   17. DASHBOARD INTERFACE
   ========================================================= */

function updateInterface() {
    document.getElementById("research-data").textContent =
        formatNumber(game.resources.researchData);

    document.getElementById("total-discoveries").textContent =
        formatNumber(game.progression.totalDiscoveries);

    document.getElementById("luck-index").textContent =
        getLuck().toFixed(2) + "x";

    document.getElementById("scan-energy").textContent =
        `${Math.floor(game.resources.energy)} / ${getMaxEnergy()}`;

    document.getElementById("upgrade-data").textContent =
        formatNumber(game.resources.researchData);

    document.getElementById("scan-energy-bar").style.width =
        `${Math.min(100, game.resources.energy / getMaxEnergy() * 100)}%`;

    document.getElementById("archive-count").textContent =
        formatNumber(game.archive.length);

    const uniqueCount = new Set(
        game.archive.map(item => item.id)
    ).size;

    document.getElementById("archive-completion").textContent =
        `${Math.floor(uniqueCount / ANOMALIES.length * 100)}%`;

    renderStatistics();
    renderArchive();
}


/* =========================================================
   18. NAVIGATION
   ========================================================= */

function navigateTo(pageName) {
    const pages = document.querySelectorAll(
        "#main-content > .page:not(#system-dashboard)"
    );

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    const target = document.getElementById(
        `page-${pageName}`
    );

    if (target) {
        target.classList.add("active");
    }

    if (pageName === "archive") renderArchive();
    if (pageName === "upgrades") renderUpgrades();
    if (pageName === "statistics") renderStatistics();
}


/* =========================================================
   19. NOTIFICATIONS
   ========================================================= */

function notify(message, type = "info") {
    const container = document.getElementById(
        "notification-container"
    );

    const notification = document.createElement("div");

    notification.className = "notification";

    if (type === "error") {
        notification.style.borderLeftColor = "var(--red)";
    }

    notification.textContent = message;

    container.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = "0";
        notification.style.transform = "translateX(15px)";

        setTimeout(() => notification.remove(), 250);
    }, 3500);
}


/* =========================================================
   20. FORMATTING AND SECURITY HELPERS
   ========================================================= */

function formatNumber(value) {
    return Math.floor(value).toLocaleString();
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


/* =========================================================
   21. ADMIN AUTHENTICATION
   ========================================================= */

/*
   IMPORTANT:

   This is a static browser game. A password hash stored in
   JavaScript cannot provide strong protection against someone
   inspecting or modifying the game.

   PBKDF2 below avoids storing the plaintext password, but a
   real security boundary requires server-side verification.

   No password is embedded in this source file.
*/

const ADMIN_CONFIG = {
    salt: "3xN6IDHmW4lHFTW50Z9fjg==",
    hash: "Iyl7KHXE/6yQzhvYfk00JD89eI6s3cZAk22a3KbzReQ=",
    iterations: 310000
};


async function hashAdminPassword(password, salt, iterations) {
    const encoder = new TextEncoder();

    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const bits = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt,
            iterations,
            hash: "SHA-256"
        },
        keyMaterial,
        256
    );

    return new Uint8Array(bits);
}


function toBase64(bytes) {
    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary);
}


function fromBase64(value) {
    return Uint8Array.from(
        atob(value),
        character => character.charCodeAt(0)
    );
}


function constantTimeEqual(a, b) {
    if (a.length !== b.length) return false;

    let difference = 0;

    for (let i = 0; i < a.length; i++) {
        difference |= a[i] ^ b[i];
    }

    return difference === 0;
}


/*
   Run this once from the browser console to generate a salted
   credential for ADMIN_CONFIG.

   Example:
   await ECLIPSE.createAdminCredential("YOUR OWN PASSWORD");

   Copy the generated salt and hash into ADMIN_CONFIG.
*/

async function createAdminCredential(password) {
    if (!password || password.length < 12) {
        throw new Error("Use a password of at least 12 characters.");
    }

    const salt = crypto.getRandomValues(new Uint8Array(16));

    const hash = await hashAdminPassword(
        password,
        salt,
        ADMIN_CONFIG.iterations
    );

    return {
        salt: toBase64(salt),
        hash: toBase64(hash),
        iterations: ADMIN_CONFIG.iterations
    };
}


async function verifyAdminPassword(password) {
    if (!ADMIN_CONFIG.salt || !ADMIN_CONFIG.hash) {
        return false;
    }

    try {
        const salt = fromBase64(ADMIN_CONFIG.salt);

        const expected = fromBase64(ADMIN_CONFIG.hash);

        const actual = await hashAdminPassword(
            password,
            salt,
            ADMIN_CONFIG.iterations
        );

        return constantTimeEqual(actual, expected);

    } catch (error) {
        console.error("Authentication error:", error);
        return false;
    }
}


let adminSession = false;

let adminFailures = 0;
let adminLockedUntil = 0;


function requestAdminAccess() {
    if (Date.now() < adminLockedUntil) {
        notify("Authentication temporarily locked.", "error");
        return;
    }

    if (!ADMIN_CONFIG.hash || !ADMIN_CONFIG.salt) {
        notify("Admin credentials have not been configured.", "error");
        return;
    }

    document.getElementById("system-authentication").hidden = false;

    document.getElementById("auth-password").focus();
}


async function handleAdminLogin(event) {
    event.preventDefault();

    const passwordInput = document.getElementById("auth-password");
    const error = document.getElementById("auth-error");

    if (Date.now() < adminLockedUntil) {
        error.textContent = "Too many attempts. Try again later.";
        return;
    }

    const password = passwordInput.value;

    const valid = await verifyAdminPassword(password);

    passwordInput.value = "";

    if (!valid) {
        adminFailures++;

        error.textContent = "Authentication failed.";

        if (adminFailures >= 5) {
            adminLockedUntil = Date.now() + 60000;
            adminFailures = 0;
        }

        return;
    }

    adminFailures = 0;
    adminSession = true;

    document.getElementById("system-authentication").hidden = true;

    document.querySelectorAll("#main-content > .page")
        .forEach(page => page.classList.remove("active"));

    document.getElementById("system-dashboard").hidden = false;
    document.getElementById("system-dashboard").classList.add("active");

    document.getElementById("admin-record-count").textContent =
        formatNumber(game.archive.length);

    notify("Administrative session authenticated.", "success");
}


function logoutAdmin() {
    adminSession = false;

    document.getElementById("system-dashboard").hidden = true;
    document.getElementById("system-dashboard").classList.remove("active");

    navigateTo("dashboard");
    notify("Administrative session terminated.");
}


/* =========================================================
   22. ADMIN OPERATIONS
   ========================================================= */

function adminAddData() {
    if (!adminSession) return;

    addResearchData(10000);

    addActivity("Administrative research allocation issued.");

    notify("10,000 test research data generated.", "success");
}


function adminClearActivity() {
    if (!adminSession) return;

    game.activity = [];

    renderActivity();
    saveGame();

    notify("Activity records cleared.");
}


function adminResetGame() {
    if (!adminSession) return;

    const confirmed = confirm(
        "WARNING: This will permanently erase the local game save. Continue?"
    );

    if (!confirmed) return;

    game = createDefaultState();

    saveGame();

    currentDiscovery = null;

    document.getElementById("latest-discovery").innerHTML = `
        <div class="empty-discovery">
            <div class="empty-icon">◇</div>
            <h3>No discoveries yet</h3>
            <p>Initiate a scan to begin investigating unidentified cosmic phenomena.</p>
        </div>
    `;

    updateInterface();
    renderActivity();
    renderUpgrades();

    document.getElementById("admin-record-count").textContent = "0";

    notify("Local game data reset.", "success");
}


/* =========================================================
   23. EVENT LISTENERS
   ========================================================= */

function registerEvents() {

    // Navigation
    document.querySelectorAll(".nav-button").forEach(button => {
        button.addEventListener("click", () => {
            navigateTo(button.dataset.page);
        });
    });

    // Scanning
    document.getElementById("scan-button")
        .addEventListener("click", startScan);

    // Archive filters
    document.getElementById("archive-search")
        .addEventListener("input", renderArchive);

    document.getElementById("archive-rarity-filter")
        .addEventListener("change", renderArchive);

    document.getElementById("archive-type-filter")
        .addEventListener("change", renderArchive);

    // Modal
    document.getElementById("modal-close")
        .addEventListener("click", closeDiscovery);

    document.querySelector(".modal-backdrop")
        .addEventListener("click", closeDiscovery);

    // Authentication
    document.getElementById("auth-form")
        .addEventListener("submit", handleAdminLogin);

    document.getElementById("admin-logout")
        .addEventListener("click", logoutAdmin);

    // Admin operations
    document.getElementById("admin-add-data")
        .addEventListener("click", adminAddData);

    document.getElementById("admin-clear-activity")
        .addEventListener("click", adminClearActivity);

    document.getElementById("admin-reset-game")
        .addEventListener("click", adminResetGame);

    // Keyboard shortcuts
    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            !document.getElementById("discovery-modal").hidden
        ) {
            closeDiscovery();
        }

        // Restricted interface entry shortcut
        if (
            event.altKey &&
            event.shiftKey &&
            event.code === "KeyE"
        ) {
            event.preventDefault();
            requestAdminAccess();
        }
    });

    // Save when leaving
    window.addEventListener("beforeunload", saveGame);
}


/* =========================================================
   24. MAIN INITIALIZATION
   ========================================================= */

function initializeGame() {
    loadGame();

    registerEvents();

    renderActivity();
    renderUpgrades();
    updateInterface();

    scanInterval = setInterval(
        regenerateEnergy,
        CONFIG.regenerationInterval
    );

    console.log(
        "%c ECLIPSE | ANOMALY ARCHIVE ",
        "background:#9a5835;color:white;padding:8px;font-weight:bold;"
    );

    console.log("Research systems initialized.");
    console.log("Archive database loaded:", ANOMALIES.length);
    console.log("Equipment systems initialized.");

    console.log(
        "Administrative access shortcut: Alt + Shift + E"
    );
}


/* =========================================================
   25. EXPOSE DEVELOPMENT INTERFACE
   ========================================================= */

window.ECLIPSE = {
    getState: () => structuredClone(game),

    getAnomalies: () => structuredClone(ANOMALIES),

    getUpgrades: () => structuredClone(UPGRADES),

    createAdminCredential,

    save: saveGame,

    notify
};


/* =========================================================
   BOOT
   ========================================================= */

initializeGame();
