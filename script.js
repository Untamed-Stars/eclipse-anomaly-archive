
/* =========================================
   ECLIPSE: ANOMALY ARCHIVE
   Main game and administration controller
========================================= */

// 1. SUPABASE CONFIGURATION

const SUPABASE_URL = "https://xvmxwzpnfrzkndxlbgyf.supabase.co";

const SUPABASE_KEY = "sb_publishable_ni6Pi1DTr2zHlc5k0q0dgA_0aISRCMv";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// 2. GAME DATA

let researchData = Number(
    localStorage.getItem("eclipse_research_data") || 0
);

let discoveries = JSON.parse(
    localStorage.getItem("eclipse_discoveries") || "[]"
);

const anomalyTypes = [
    {
        name: "Unidentified Signal",
        rarity: "COMMON",
        reward: 10
    },
    {
        name: "Gravitational Distortion",
        rarity: "UNCOMMON",
        reward: 25
    },
    {
        name: "Temporal Echo",
        rarity: "RARE",
        reward: 60
    },
    {
        name: "Void Fragment",
        rarity: "EPIC",
        reward: 150
    },
    {
        name: "Unknown Entity",
        rarity: "LEGENDARY",
        reward: 500
    }
];


// 3. HTML ELEMENTS

const dataCount = document.getElementById("data-count");
const discoveryCount = document.getElementById("discovery-count");
const discoveryList = document.getElementById("discovery-list");

const researchMessage =
    document.getElementById("research-message");

const connectionStatus =
    document.getElementById("connection-status");

const loginOverlay =
    document.getElementById("admin-login");

const dashboardOverlay =
    document.getElementById("admin-dashboard");


// 4. SAVE AND UPDATE GAME

function saveGame() {
    localStorage.setItem(
        "eclipse_research_data",
        researchData
    );

    localStorage.setItem(
        "eclipse_discoveries",
        JSON.stringify(discoveries)
    );
}

function updateGameUI() {
    dataCount.textContent = researchData;

    discoveryCount.textContent =
        `${discoveries.length} RECORDS`;

    discoveryList.innerHTML = "";

    if (discoveries.length === 0) {
        discoveryList.innerHTML =
            '<p class="empty-message">No anomalies discovered yet.</p>';

        return;
    }

    discoveries.forEach(anomaly => {
        const element = document.createElement("div");

        element.className = "discovery";

        const name = document.createElement("strong");
        name.textContent = anomaly.name;

        const rarity = document.createElement("span");
        rarity.textContent = anomaly.rarity;

        element.append(name, rarity);

        discoveryList.appendChild(element);
    });
}


// 5. RESEARCH MECHANIC

document.getElementById("research-button")
    .addEventListener("click", () => {

        const roll = Math.random();

        let anomaly;

        if (roll < 0.01) {
            anomaly = anomalyTypes[4];
        } else if (roll < 0.06) {
            anomaly = anomalyTypes[3];
        } else if (roll < 0.20) {
            anomaly = anomalyTypes[2];
        } else if (roll < 0.50) {
            anomaly = anomalyTypes[1];
        } else {
            anomaly = anomalyTypes[0];
        }

        discoveries.push({
            ...anomaly,
            discoveredAt: new Date().toISOString()
        });

        researchData += anomaly.reward;

        researchMessage.textContent =
            `ANOMALY DETECTED: ${anomaly.name} (+${anomaly.reward} DATA)`;

        saveGame();
        updateGameUI();

    });


// 6. SUPABASE CONNECTION

async function checkConnection() {

    try {

        const { error } = await supabaseClient.auth.getSession();

        if (error) throw error;

        connectionStatus.textContent = "NETWORK CONNECTED";

    } catch (error) {

        console.error("Supabase connection error:", error);

        connectionStatus.textContent = "NETWORK ERROR";

    }
}


// 7. HIDDEN ADMIN ACTIVATION

// Five clicks on the ECLIPSE logo within 1.8 seconds.

let logoClicks = 0;
let logoTimer = null;

document.getElementById("eclipse-logo")
    .addEventListener("click", () => {

        logoClicks++;

        clearTimeout(logoTimer);

        logoTimer = setTimeout(() => {
            logoClicks = 0;
        }, 1800);

        if (logoClicks >= 5) {

            logoClicks = 0;

            openAdminLogin();

        }

    });


// 8. LOGIN MODAL

function openAdminLogin() {

    loginOverlay.classList.remove("hidden");

    document.getElementById("login-error").textContent = "";

}

function closeAdminLogin() {

    loginOverlay.classList.add("hidden");

    document.getElementById("admin-password").value = "";

}

document.getElementById("close-login")
    .addEventListener("click", closeAdminLogin);

loginOverlay.addEventListener("click", event => {

    if (event.target === loginOverlay) {
        closeAdminLogin();
    }

});


// 9. ADMIN AUTHENTICATION

document.getElementById("admin-login-form")
    .addEventListener("submit", async event => {

        event.preventDefault();

        const email =
            document.getElementById("admin-email").value.trim();

        const password =
            document.getElementById("admin-password").value;

        const loginButton =
            document.getElementById("login-button");

        const errorDisplay =
            document.getElementById("login-error");

        loginButton.disabled = true;
        loginButton.textContent = "AUTHENTICATING...";

        errorDisplay.textContent = "";

        try {

            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email,
                    password
                });

            if (error) throw error;

            // Never trust a successful login alone.
            // Verify administrator status in the database.

            const { data: profile, error: profileError } =
                await supabaseClient
                    .from("profiles")
                    .select("is_admin")
                    .eq("id", data.user.id)
                    .single();

            if (profileError || profile?.is_admin !== true) {

                await supabaseClient.auth.signOut();

                throw new Error("Administrator access denied.");

            }

            closeAdminLogin();

            openAdminDashboard();

        } catch (error) {

            console.error("Admin login failed:", error);

            errorDisplay.textContent =
                "Authentication failed or administrator access denied.";

        } finally {

            loginButton.disabled = false;
            loginButton.textContent = "AUTHENTICATE";

        }

    });


// 10. ADMIN DASHBOARD

function openAdminDashboard() {

    dashboardOverlay.classList.remove("hidden");

    document.getElementById("admin-connection")
        .textContent = "ONLINE";

    document.getElementById("admin-data")
        .textContent = researchData;

    document.getElementById("admin-discoveries")
        .textContent = discoveries.length;

    document.getElementById("admin-message")
        .textContent = "Administrator session active.";

}


// 11. VERIFY ADMIN SESSION

async function verifyAdminSession() {

    const { data, error } =
        await supabaseClient.auth.getUser();

    if (error || !data.user) {
        return false;
    }

    const { data: profile, error: profileError } =
        await supabaseClient
            .from("profiles")
            .select("is_admin")
            .eq("id", data.user.id)
            .single();

    return !profileError && profile?.is_admin === true;

}


// 12. ADMIN DIAGNOSTICS

document.getElementById("test-data-button")
    .addEventListener("click", async () => {

        const message =
            document.getElementById("admin-message");

        message.textContent = "Running diagnostic...";

        if (!await verifyAdminSession()) {

            message.textContent =
                "ERROR: Administrator session invalid.";

            dashboardOverlay.classList.add("hidden");

            return;

        }

        message.textContent =
            "DIAGNOSTIC COMPLETE. Authentication and administrator permissions verified.";

    });


// 13. LOGOUT

document.getElementById("logout-button")
    .addEventListener("click", async () => {

        await supabaseClient.auth.signOut();

        dashboardOverlay.classList.add("hidden");

        loginOverlay.classList.add("hidden");

        document.getElementById("admin-password").value = "";

    });


// 14. INITIALISE

updateGameUI();

checkConnection();

