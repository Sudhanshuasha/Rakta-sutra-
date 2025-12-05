// =======================
// 1. Firebase Init
// =======================

// TODO: Yaha apna Firebase config paste karo
// Firebase Console → Project settings → Your apps → Web app → Config
const firebaseConfig = {
   apiKey: "AIzaSyAxFtwNoTTzYypn3VNWmmBXH3RbpmQmbO8",
  authDomain: "blood-connect-web-d53dc.firebaseapp.com",
  projectId: "blood-connect-web-d53dc",
  storageBucket: "blood-connect-web-d53dc.firebasestorage.app",
  messagingSenderId: "255715188224",
  appId: "1:255715188224:web:7502c872b7367373a882e5",
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// =======================
// 2. Basic translations (same as pehle)
// =======================

const translations = {
    en: {
        app_name: "Blood Connect",
        language_label: "Language:",
        login: "Login",
        register: "Register",
        username: "Username",
        password: "Password",
        confirm_password: "Confirm Password",
        name: "Full Name",
        address: "Address",
        blood_group: "Blood Group",
        contact: "Contact Number",
        age: "Age",
        role_label: "Role",
        role_donor: "Donor",
        role_patient: "Patient",
        logout: "Logout"
    },
    hi: {
        app_name: "ब्लड कनेक्ट",
        language_label: "भाषा:",
        login: "लॉगिन",
        register: "रजिस्टर",
        username: "यूज़रनेम",
        password: "पासवर्ड",
        confirm_password: "पासवर्ड पुष्टि",
        name: "पूरा नाम",
        address: "पता",
        blood_group: "ब्लड ग्रुप",
        contact: "संपर्क नंबर",
        age: "उम्र",
        role_label: "भूमिका",
        role_donor: "डोनर",
        role_patient: "पेशेंट",
        logout: "लॉगआउट"
    },
    gu: {
        app_name: "બ્લડ કનેક્ટ",
        language_label: "ભાષા:",
        login: "લૉગિન",
        register: "રજિસ્ટર",
        username: "યુઝરનેમ",
        password: "પાસવર્ડ",
        confirm_password: "પાસવર્ડ કન્ફર્મ કરો",
        name: "પૂરૂં નામ",
        address: "સરનામું",
        blood_group: "બ્લડ ગ્રુપ",
        contact: "સંપર્ક નંબર",
        age: "ઉંમર",
        role_label: "ભૂમિકા",
        role_donor: "ડોનર",
        role_patient: "પેશન્ટ",
        logout: "લૉગઆઉટ"
    }
};

let currentLang = "en";

function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
    document.title = translations[currentLang].app_name || "Blood Connect";
}

// =======================
// 3. DOM Elements
// =======================

const authSection = document.getElementById("authSection");
const dashboardSection = document.getElementById("dashboardSection");
const patientSection = document.getElementById("patientSection");
const donorSection = document.getElementById("donorSection");
const toolsSection = document.getElementById("toolsSection");
const bloodBankSection = document.getElementById("bloodBankSection");
const bloodCampSection = document.getElementById("bloodCampSection");
const adminSection = document.getElementById("adminSection");
const analyticsSection = document.getElementById("analyticsSection");

const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const btnLogin = document.getElementById("btnLogin");

const regUsername = document.getElementById("regUsername");
const regPassword = document.getElementById("regPassword");
const regConfirmPassword = document.getElementById("regConfirmPassword");
const regName = document.getElementById("regName");
const regAddress = document.getElementById("regAddress");
const regBloodGroup = document.getElementById("regBloodGroup");
const regContact = document.getElementById("regContact");
const regAge = document.getElementById("regAge");
const regRole = document.getElementById("regRole");
const btnRegister = document.getElementById("btnRegister");

const languageSelect = document.getElementById("languageSelect");
const dashboardTitle = document.getElementById("dashboardTitle");
const userInfo = document.getElementById("userInfo");
const btnLogout = document.getElementById("btnLogout");
const roleBadge = document.getElementById("roleBadge");

const btnGoPatientSection = document.getElementById("btnGoPatientSection");
const btnGoDonorSection = document.getElementById("btnGoDonorSection");
const btnGoTools = document.getElementById("btnGoTools");
const btnGoBloodBanks = document.getElementById("btnGoBloodBanks");
const btnGoBloodCamps = document.getElementById("btnGoBloodCamps");
const btnGoAdminPanel = document.getElementById("btnGoAdminPanel");
const btnGoAnalytics = document.getElementById("btnGoAnalytics");

const btnBackFromPatient = document.getElementById("btnBackFromPatient");
const btnBackFromDonor = document.getElementById("btnBackFromDonor");
const btnBackFromTools = document.getElementById("btnBackFromTools");
const btnBackFromBloodBanks = document.getElementById("btnBackFromBloodBanks");
const btnBackFromBloodCamps = document.getElementById("btnBackFromBloodCamps");
const btnBackFromAdmin = document.getElementById("btnBackFromAdmin");
const btnBackFromAnalytics = document.getElementById("btnBackFromAnalytics");

// Patient
const reqBloodGroup = document.getElementById("reqBloodGroup");
const reqAddress = document.getElementById("reqAddress");
const reqContact = document.getElementById("reqContact");
const chkIsUrgent = document.getElementById("chkIsUrgent");
const btnCreateRequest = document.getElementById("btnCreateRequest");
const myRequestsList = document.getElementById("myRequestsList");

// Donor
const openRequestsList = document.getElementById("openRequestsList");
const donorHistoryList = document.getElementById("donorHistoryList");
const nearbyAreaInput = document.getElementById("nearbyAreaInput");
const btnLoadNearbyDonors = document.getElementById("btnLoadNearbyDonors");
const nearbyDonorsList = document.getElementById("nearbyDonorsList");
const btnLoadIdleDonors = document.getElementById("btnLoadIdleDonors");
const idleDonorsList = document.getElementById("idleDonorsList");

// Tools / Compatibility
const compatPatientBg = document.getElementById("compatPatientBg");
const btnCheckCompatibility = document.getElementById("btnCheckCompatibility");
const compatResult = document.getElementById("compatResult");

// Blood banks & camps
const bloodBankList = document.getElementById("bloodBankList");
const bloodCampList = document.getElementById("bloodCampList");

// Admin
const btnAdminLoadUsers = document.getElementById("btnAdminLoadUsers");
const adminUsersList = document.getElementById("adminUsersList");

const adminBankName = document.getElementById("adminBankName");
const adminBankAddress = document.getElementById("adminBankAddress");
const adminBankContact = document.getElementById("adminBankContact");
const btnAdminAddBank = document.getElementById("btnAdminAddBank");

const adminCampName = document.getElementById("adminCampName");
const adminCampLocation = document.getElementById("adminCampLocation");
const adminCampDate = document.getElementById("adminCampDate");
const adminCampTime = document.getElementById("adminCampTime");
const adminCampDescription = document.getElementById("adminCampDescription");
const btnAdminAddCamp = document.getElementById("btnAdminAddCamp");
const adminCampsList = document.getElementById("adminCampsList");

// Analytics
const btnLoadAnalytics = document.getElementById("btnLoadAnalytics");
const analyticsContent = document.getElementById("analyticsContent");

// =======================
// 4. Tabs & Language
// =======================

tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
});

tabRegister.addEventListener("click", () => {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
});

languageSelect.addEventListener("change", () => {
    currentLang = languageSelect.value;
    applyTranslations();
});

applyTranslations();

// =======================
// 5. Helper: Show/Hide sections
// =======================

function showSection(section) {
    [
        authSection,
        dashboardSection,
        patientSection,
        donorSection,
        toolsSection,
        bloodBankSection,
        bloodCampSection,
        adminSection,
        analyticsSection
    ].forEach(s => s.classList.add("hidden"));
    section.classList.remove("hidden");
}

// =======================
// 6. AUTH: Register + Login
// =======================

btnRegister.addEventListener("click", async () => {
    const username = regUsername.value.trim();
    const password = regPassword.value.trim();
    const confirmPassword = regConfirmPassword.value.trim();
    const name = regName.value.trim();
    const address = regAddress.value.trim();
    const bloodGroup = regBloodGroup.value.trim();
    const contact = regContact.value.trim();
    const ageStr = regAge.value.trim();
    const role = regRole.value;

    if (!username || !password || !confirmPassword || !name || !address || !bloodGroup || !contact || !ageStr) {
        alert("Please fill all fields.");
        return;
    }
    if (password.length < 8) {
        alert("Password must be at least 8 characters.");
        return;
    }
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }
    const age = parseInt(ageStr, 10);
    if (isNaN(age) || age <= 0) {
        alert("Invalid age.");
        return;
    }

    const email = username + "@bloodconnect.local";

    try {
        const cred = await auth.createUserWithEmailAndPassword(email, password);
        const uid = cred.user.uid;
        await db.collection("users").doc(uid).set({
            uid,
            username,
            name,
            address,
            bloodGroup,
            contact,
            age,
            role, // "DONOR" or "PATIENT" (ADMIN manually set in Firestore)
            lastDonationTimestamp: null,
            isVerified: false,
            isBlocked: false,
            ratingSum: 0,
            ratingCount: 0
        });
        alert("Registration successful. You can now login.");
        tabLogin.click();
    } catch (err) {
        console.error("REGISTER ERROR:", err);
        alert("Registration failed: " + err.message);
    }
});

btnLogin.addEventListener("click", async () => {
    let usernameInput = loginUsername.value.trim();
    const password = loginPassword.value.trim();

    if (!usernameInput || !password) {
        alert("Please fill all fields.");
        return;
    }

    let email;
    if (usernameInput.includes("@")) {
        email = usernameInput;
    } else {
        email = usernameInput + "@bloodconnect.local";
    }

    console.log("Trying to login with email:", email);

    try {
        const cred = await auth.signInWithEmailAndPassword(email, password);
        console.log("LOGIN SUCCESS:", cred.user.uid);
    } catch (err) {
        console.error("LOGIN ERROR:", err);
        alert("Login failed: " + err.message);
    }
});

btnLogout.addEventListener("click", async () => {
    await auth.signOut();
});

// =======================
// 7. Auth State Listener
// =======================

let currentUserData = null;

auth.onAuthStateChanged(async (user) => {
    console.log("AUTH STATE:", user ? user.uid : "no user");
    if (user) {
        try {
            const doc = await db.collection("users").doc(user.uid).get();
            if (!doc.exists) {
                alert("User profile not found in Firestore.");
                await auth.signOut();
                return;
            }
            const data = doc.data();
            if (data.isBlocked) {
                alert("Your account has been blocked by admin.");
                await auth.signOut();
                return;
            }
            currentUserData = data;
            setupDashboard();
        } catch (err) {
            console.error("LOAD USER PROFILE ERROR:", err);
            alert("Error loading user profile: " + err.message);
            await auth.signOut();
        }
    } else {
        currentUserData = null;
        showSection(authSection);
    }
});

// =======================
// 8. Dashboard Setup + Navigation
// =======================

function setupDashboard() {
    if (!currentUserData) return;
    showSection(dashboardSection);

    const role = currentUserData.role || "PATIENT";
    if (role === "DONOR") {
        dashboardTitle.textContent = "Donor Dashboard";
    } else if (role === "ADMIN") {
        dashboardTitle.textContent = "Admin Dashboard";
    } else {
        dashboardTitle.textContent = "Patient Dashboard";
    }

    roleBadge.textContent = role;
    userInfo.textContent =
        `${currentUserData.name} (${currentUserData.bloodGroup})\n` +
        `${currentUserData.address}\n` +
        `${currentUserData.contact}\n` +
        `Role: ${role}${currentUserData.isVerified ? " (Verified)" : ""}`;

    // Role-based button visibility
    btnGoPatientSection.classList.toggle("hidden", role === "DONOR");
    btnGoDonorSection.classList.toggle("hidden", role === "PATIENT");
    btnGoAdminPanel.classList.toggle("hidden", role !== "ADMIN");
    btnGoAnalytics.classList.toggle("hidden", role !== "ADMIN");
}

// Dashboard navigation
btnGoPatientSection.addEventListener("click", () => {
    if (!currentUserData) return;
    if (currentUserData.role !== "PATIENT" && currentUserData.role !== "ADMIN") {
        alert("Only patients or admin can access patient panel.");
        return;
    }
    showSection(patientSection);
    loadMyRequests();
});

btnGoDonorSection.addEventListener("click", () => {
    if (!currentUserData) return;
    if (currentUserData.role !== "DONOR" && currentUserData.role !== "ADMIN") {
        alert("Only donors or admin can access donor panel.");
        return;
    }
    showSection(donorSection);
    loadOpenRequestsForDonor();
    loadDonorHistory();
});

btnGoTools.addEventListener("click", () => {
    showSection(toolsSection);
    compatResult.textContent = "";
});

btnGoBloodBanks.addEventListener("click", () => {
    showSection(bloodBankSection);
    loadBloodBanks();
});

btnGoBloodCamps.addEventListener("click", () => {
    showSection(bloodCampSection);
    loadBloodCamps();
});

btnGoAdminPanel.addEventListener("click", () => {
    if (!currentUserData || currentUserData.role !== "ADMIN") {
        alert("Only admin can access admin panel.");
        return;
    }
    showSection(adminSection);
});

btnGoAnalytics.addEventListener("click", () => {
    if (!currentUserData || currentUserData.role !== "ADMIN") {
        alert("Only admin can access analytics.");
        return;
    }
    showSection(analyticsSection);
});

// Back buttons
btnBackFromPatient.addEventListener("click", () => showSection(dashboardSection));
btnBackFromDonor.addEventListener("click", () => showSection(dashboardSection));
btnBackFromTools.addEventListener("click", () => showSection(dashboardSection));
btnBackFromBloodBanks.addEventListener("click", () => showSection(dashboardSection));
btnBackFromBloodCamps.addEventListener("click", () => showSection(dashboardSection));
btnBackFromAdmin.addEventListener("click", () => showSection(dashboardSection));
btnBackFromAnalytics.addEventListener("click", () => showSection(dashboardSection));

// =======================
// 9. Patient: Requests + Rating
// =======================

btnCreateRequest.addEventListener("click", async () => {
    if (!currentUserData) return;

    const bg = reqBloodGroup.value.trim();
    const addr = reqAddress.value.trim();
    const contact = reqContact.value.trim();
    const isUrgent = chkIsUrgent.checked;

    if (!bg || !addr || !contact) {
        alert("Fill all fields.");
        return;
    }

    const id = db.collection("requests").doc().id;
    const now = Date.now();

    const reqData = {
        id,
        requesterId: currentUserData.uid,
        requesterName: currentUserData.name,
        bloodGroup: bg,
        address: addr,
        contact: contact,
        status: "OPEN",
        donorId: null,
        createdAt: now,
        isUrgent
    };

    try {
        await db.collection("requests").doc(id).set(reqData);
        alert("Request created.");
        reqBloodGroup.value = "";
        reqAddress.value = "";
        reqContact.value = "";
        chkIsUrgent.checked = false;
        loadMyRequests();
    } catch (err) {
        console.error(err);
        alert("Error creating request: " + err.message);
    }
});

async function loadMyRequests() {
    myRequestsList.innerHTML = "";
    if (!currentUserData) return;

    try {
        const snap = await db.collection("requests")
            .where("requesterId", "==", currentUserData.uid)
            .orderBy("createdAt", "desc")
            .get();

        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No requests yet.";
            myRequestsList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const r = doc.data();
            const li = document.createElement("li");
            let text =
                `Blood Group: ${r.bloodGroup}\n` +
                `Address: ${r.address}\n` +
                `Contact: ${r.contact}\n` +
                `Status: ${r.status}`;
            if (r.isUrgent) {
                text = "[URGENT]\n" + text;
            }
            if (r.donorId) {
                text += `\nDonor ID: ${r.donorId}`;
            }
            li.textContent = text;

            // If completed and has donor, allow rating
            if (r.status === "COMPLETED" && r.donorId) {
                li.classList.add("clickable");
                li.addEventListener("click", () => {
                    rateDonorForRequest(r);
                });
            }

            myRequestsList.appendChild(li);
        });

    } catch (err) {
        console.error(err);
        alert("Error loading requests: " + err.message);
    }
}

async function rateDonorForRequest(request) {
    if (!currentUserData) return;
    const input = prompt("Rate this donor from 1 to 5:");
    if (!input) return;
    const rating = parseInt(input, 10);
    if (isNaN(rating) || rating < 1 || rating > 5) {
        alert("Invalid rating. Enter a number between 1 and 5.");
        return;
    }

    try {
        const ratingDoc = db.collection("ratings").doc();
        await ratingDoc.set({
            id: ratingDoc.id,
            donorId: request.donorId,
            patientId: currentUserData.uid,
            requestId: request.id,
            rating,
            createdAt: Date.now()
        });

        // update donor's aggregated rating
        const donorRef = db.collection("users").doc(request.donorId);
        await donorRef.update({
            ratingSum: firebase.firestore.FieldValue.increment(rating),
            ratingCount: firebase.firestore.FieldValue.increment(1)
        });

        alert("Thank you for your feedback!");
    } catch (err) {
        console.error(err);
        alert("Error saving rating: " + err.message);
    }
}

// =======================
// 10. Donor: Open Requests + History
// =======================

async function loadOpenRequestsForDonor() {
    openRequestsList.innerHTML = "";

    try {
        const snap = await db.collection("requests")
            .where("status", "==", "OPEN")
            .orderBy("createdAt", "desc")
            .get();

        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No open requests.";
            openRequestsList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const r = doc.data();
            const li = document.createElement("li");
            li.classList.add("clickable");

            let text =
                `Blood Group: ${r.bloodGroup}\n` +
                `Address: ${r.address}\n` +
                `Contact: ${r.contact}\n` +
                `Requested by: ${r.requesterName}`;
            if (r.isUrgent) {
                text = "[URGENT]\n" + text;
                const badge = document.createElement("span");
                badge.textContent = "URGENT";
                badge.className = "badge badge-urgent";
                li.appendChild(badge);
                li.appendChild(document.createElement("br"));
            }
            li.appendChild(document.createTextNode(text));

            li.addEventListener("click", () => {
                markRequestCompleted(r);
            });

            openRequestsList.appendChild(li);
        });

    } catch (err) {
        console.error(err);
        alert("Error loading open requests: " + err.message);
    }
}

async function markRequestCompleted(request) {
    if (!currentUserData) return;
    if (!confirm("Mark this request as completed?")) return;

    try {
        await db.collection("requests").doc(request.id).update({
            status: "COMPLETED",
            donorId: currentUserData.uid
        });

        await db.collection("users").doc(currentUserData.uid).update({
            lastDonationTimestamp: Date.now()
        });

        alert("Marked as completed.");
        loadOpenRequestsForDonor();
        loadDonorHistory();
    } catch (err) {
        console.error(err);
        alert("Error updating request: " + err.message);
    }
}

async function loadDonorHistory() {
    donorHistoryList.innerHTML = "";
    if (!currentUserData) return;

    try {
        const snap = await db.collection("requests")
            .where("donorId", "==", currentUserData.uid)
            .where("status", "==", "COMPLETED")
            .orderBy("createdAt", "desc")
            .get();

        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No completed donations yet.";
            donorHistoryList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const r = doc.data();
            const date = new Date(r.createdAt).toLocaleString();
            const li = document.createElement("li");
            li.textContent =
                `Patient: ${r.requesterName}\n` +
                `Blood Group: ${r.bloodGroup}\n` +
                `Address: ${r.address}\n` +
                `Contact: ${r.contact}\n` +
                `Completed at: ${date}`;
            donorHistoryList.appendChild(li);
        });

    } catch (err) {
        console.error(err);
        alert("Error loading donor history: " + err.message);
    }
}

// =======================
// 11. Donor: Nearby & Idle Donors
// =======================

btnLoadNearbyDonors.addEventListener("click", async () => {
    const area = nearbyAreaInput.value.trim().toLowerCase();
    nearbyDonorsList.innerHTML = "";

    try {
        const snap = await db.collection("users")
            .where("role", "==", "DONOR")
            .get();

        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No donors found.";
            nearbyDonorsList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const u = doc.data();
            if (u.isBlocked) return;

            const addr = (u.address || "").toLowerCase();
            if (area && !addr.includes(area)) return;

            const avgRating = (u.ratingCount > 0)
                ? (u.ratingSum / u.ratingCount).toFixed(1)
                : "N/A";

            const li = document.createElement("li");
            li.textContent =
                `${u.name} (${u.bloodGroup})\n` +
                `${u.address}\n` +
                `${u.contact}\n` +
                `Avg Rating: ${avgRating}`;
            if (u.isVerified) {
                const badge = document.createElement("span");
                badge.textContent = "Verified";
                badge.className = "badge badge-verified";
                li.appendChild(document.createElement("br"));
                li.appendChild(badge);
            }
            nearbyDonorsList.appendChild(li);
        });

        if (nearbyDonorsList.children.length === 0) {
            const li = document.createElement("li");
            li.textContent = "No donors found for this area.";
            nearbyDonorsList.appendChild(li);
        }

    } catch (err) {
        console.error(err);
        alert("Error loading donors: " + err.message);
    }
});

btnLoadIdleDonors.addEventListener("click", async () => {
    idleDonorsList.innerHTML = "";
    const now = Date.now();
    const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

    try {
        const snap = await db.collection("users")
            .where("role", "==", "DONOR")
            .get();

        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No donors.";
            idleDonorsList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const u = doc.data();
            if (u.isBlocked) return;
            const last = u.lastDonationTimestamp;
            if (!last || (now - last) > THIRTY_DAYS) {
                const avgRating = (u.ratingCount > 0)
                    ? (u.ratingSum / u.ratingCount).toFixed(1)
                    : "N/A";

                const li = document.createElement("li");
                li.textContent =
                    `${u.name} (${u.bloodGroup})\n` +
                    `${u.address}\n` +
                    `${u.contact}\n` +
                    `Avg Rating: ${avgRating}`;
                idleDonorsList.appendChild(li);
            }
        });

        if (idleDonorsList.children.length === 0) {
            const li = document.createElement("li");
            li.textContent = "No idle donors found.";
            idleDonorsList.appendChild(li);
        }

    } catch (err) {
        console.error(err);
        alert("Error loading idle donors: " + err.message);
    }
});

// =======================
// 12. Tools: Compatibility Checker
// =======================

btnCheckCompatibility.addEventListener("click", () => {
    const bg = compatPatientBg.value;
    if (!bg) {
        compatResult.textContent = "Please select a blood group.";
        return;
    }

    const compatMap = {
        "O-": ["O-"],
        "O+": ["O-", "O+"],
        "A-": ["O-", "A-"],
        "A+": ["O-", "O+", "A-", "A+"],
        "B-": ["O-", "B-"],
        "B+": ["O-", "O+", "B-", "B+"],
        "AB-": ["O-", "A-", "B-", "AB-"],
        "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"]
    };

    const donors = compatMap[bg] || [];
    compatResult.textContent = donors.length
        ? `Compatible donor groups: ${donors.join(", ")}`
        : "No compatibility data.";
});

// =======================
// 13. Blood Banks & Camps
// =======================

async function loadBloodBanks() {
    bloodBankList.innerHTML = "";
    try {
        const snap = await db.collection("bloodBanks").get();
        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No blood banks found.";
            bloodBankList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const b = doc.data();
            const li = document.createElement("li");
            li.textContent =
                `${b.name || "(no name)"}\n` +
                `${b.address || "(no address)"}\n` +
                `${b.contact || "(no contact)"}`;
            bloodBankList.appendChild(li);
        });
    } catch (err) {
        console.error(err);
        alert("Error loading blood banks: " + err.message);
    }
}

async function loadBloodCamps() {
    bloodCampList.innerHTML = "";
    try {
        const snap = await db.collection("bloodCamps")
            .orderBy("date", "asc")
            .get();
        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No camps found.";
            bloodCampList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const c = doc.data();
            const dateStr = c.date || "";
            const timeStr = c.time || "";
            const li = document.createElement("li");
            li.textContent =
                `${c.name || "(no name)"}\n` +
                `${c.location || ""}\n` +
                `Date: ${dateStr} Time: ${timeStr}\n` +
                `${c.description || ""}`;
            bloodCampList.appendChild(li);
        });
    } catch (err) {
        console.error(err);
        alert("Error loading camps: " + err.message);
    }
}

// =======================
// 14. Admin Panel: Users, Banks, Camps
// =======================

btnAdminLoadUsers.addEventListener("click", loadAdminUsers);
btnAdminAddBank.addEventListener("click", adminAddBank);
btnAdminAddCamp.addEventListener("click", adminAddCamp);

async function loadAdminUsers() {
    adminUsersList.innerHTML = "";
    if (!currentUserData || currentUserData.role !== "ADMIN") {
        alert("Admin only.");
        return;
    }

    try {
        const snap = await db.collection("users").get();
        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No users found.";
            adminUsersList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const u = doc.data();
            const li = document.createElement("li");

            let line =
                `${u.name} (${u.username})\n` +
                `Role: ${u.role}\n` +
                `Blood Group: ${u.bloodGroup}\n` +
                `Address: ${u.address}\n` +
                `Contact: ${u.contact}`;
            li.textContent = line;

            const actions = document.createElement("div");
            actions.className = "user-actions";

            const verifyBtn = document.createElement("button");
            verifyBtn.className = "btn small";
            verifyBtn.textContent = u.isVerified ? "Unverify" : "Verify";
            verifyBtn.addEventListener("click", async () => {
                await db.collection("users").doc(u.uid).update({
                    isVerified: !u.isVerified
                });
                alert("Verification updated.");
                loadAdminUsers();
            });
            actions.appendChild(verifyBtn);

            const blockBtn = document.createElement("button");
            blockBtn.className = "btn small";
            blockBtn.textContent = u.isBlocked ? "Unblock" : "Block";
            blockBtn.addEventListener("click", async () => {
                await db.collection("users").doc(u.uid).update({
                    isBlocked: !u.isBlocked
                });
                alert("Block status updated.");
                loadAdminUsers();
            });
            actions.appendChild(blockBtn);

            li.appendChild(document.createElement("br"));
            if (u.isVerified) {
                const verifiedBadge = document.createElement("span");
                verifiedBadge.textContent = "Verified";
                verifiedBadge.className = "badge badge-verified";
                li.appendChild(verifiedBadge);
                li.appendChild(document.createTextNode(" "));
            }
            if (u.isBlocked) {
                const blockedBadge = document.createElement("span");
                blockedBadge.textContent = "Blocked";
                blockedBadge.className = "badge badge-blocked";
                li.appendChild(blockedBadge);
                li.appendChild(document.createTextNode(" "));
            }
            li.appendChild(document.createElement("br"));
            li.appendChild(actions);

            adminUsersList.appendChild(li);
        });

    } catch (err) {
        console.error(err);
        alert("Error loading users: " + err.message);
    }
}

async function adminAddBank() {
    if (!currentUserData || currentUserData.role !== "ADMIN") {
        alert("Admin only.");
        return;
    }
    const name = adminBankName.value.trim();
    const address = adminBankAddress.value.trim();
    const contact = adminBankContact.value.trim();

    if (!name || !address || !contact) {
        alert("Fill all bank fields.");
        return;
    }

    try {
        await db.collection("bloodBanks").add({
            name,
            address,
            contact
        });
        adminBankName.value = "";
        adminBankAddress.value = "";
        adminBankContact.value = "";
        alert("Blood bank added.");
        loadBloodBanks();
    } catch (err) {
        console.error(err);
        alert("Error adding bank: " + err.message);
    }
}

async function adminAddCamp() {
    if (!currentUserData || currentUserData.role !== "ADMIN") {
        alert("Admin only.");
        return;
    }
    const name = adminCampName.value.trim();
    const location = adminCampLocation.value.trim();
    const date = adminCampDate.value;
    const time = adminCampTime.value;
    const description = adminCampDescription.value.trim();

    if (!name || !location || !date || !time) {
        alert("Fill all required camp fields.");
        return;
    }

    try {
        await db.collection("bloodCamps").add({
            name,
            location,
            date,
            time,
            description
        });
        adminCampName.value = "";
        adminCampLocation.value = "";
        adminCampDate.value = "";
        adminCampTime.value = "";
        adminCampDescription.value = "";
        alert("Camp added.");
        loadBloodCamps();
        loadAdminCamps();
    } catch (err) {
        console.error(err);
        alert("Error adding camp: " + err.message);
    }
}

async function loadAdminCamps() {
    adminCampsList.innerHTML = "";
    try {
        const snap = await db.collection("bloodCamps")
            .orderBy("date", "asc")
            .get();
        if (snap.empty) {
            const li = document.createElement("li");
            li.textContent = "No camps.";
            adminCampsList.appendChild(li);
            return;
        }

        snap.forEach(doc => {
            const c = doc.data();
            const li = document.createElement("li");
            li.textContent =
                `${c.name}\n` +
                `${c.location}\n` +
                `Date: ${c.date} Time: ${c.time}\n` +
                `${c.description || ""}`;
            adminCampsList.appendChild(li);
        });
    } catch (err) {
        console.error(err);
        alert("Error loading camps: " + err.message);
    }
}

// =======================
// 15. Analytics
// =======================

btnLoadAnalytics.addEventListener("click", loadAnalytics);

async function loadAnalytics() {
    if (!currentUserData || currentUserData.role !== "ADMIN") {
        alert("Admin only.");
        return;
    }

    analyticsContent.textContent = "Loading analytics...";
    try {
        const usersSnap = await db.collection("users").get();
        let totalUsers = usersSnap.size;
        let donors = 0, patients = 0, admins = 0;
        usersSnap.forEach(doc => {
            const u = doc.data();
            if (u.role === "DONOR") donors++;
            else if (u.role === "PATIENT") patients++;
            else if (u.role === "ADMIN") admins++;
        });

        const reqSnap = await db.collection("requests").get();
        let totalReq = reqSnap.size;
        let openReq = 0, completedReq = 0, urgentReq = 0;
        reqSnap.forEach(doc => {
            const r = doc.data();
            if (r.status === "OPEN") openReq++;
            if (r.status === "COMPLETED") completedReq++;
            if (r.isUrgent) urgentReq++;
        });

        analyticsContent.textContent =
            `Total users: ${totalUsers}\n` +
            `  Donors: ${donors}\n` +
            `  Patients: ${patients}\n` +
            `  Admins: ${admins}\n\n` +
            `Total requests: ${totalReq}\n` +
            `  Open: ${openReq}\n` +
            `  Completed: ${completedReq}\n` +
            `  Urgent (SOS): ${urgentReq}\n`;
    } catch (err) {
        console.error(err);
        analyticsContent.textContent = "Error loading analytics: " + err.message;
    }
}
