// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// 2. Category Filter & Live Search
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const noResultsMsg = document.getElementById("noResultsMsg");

function filterServices() {
  const activeCategory = document.querySelector(".filter-btn.active").getAttribute("data-filter");
  const query = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  serviceCards.forEach(card => {
    const category = card.getAttribute("data-category");
    const text = card.textContent.toLowerCase();
    const matchesCategory = activeCategory === "all" || category === activeCategory;
    const matchesSearch = text.includes(query);

    if (matchesCategory && matchesSearch) {
      card.style.display = "flex";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterServices();
  });
});

searchInput.addEventListener("input", filterServices);
searchBtn.addEventListener("click", () => {
  filterServices();
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

// Popular Tag Quick Search
document.querySelectorAll(".tag-pill").forEach(tag => {
  tag.addEventListener("click", () => {
    searchInput.value = tag.getAttribute("data-search");
    filterServices();
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  });
});

// 3. Complete Service Data (Checklist + Step-by-Step Guide)
const servicesData = {
  income: {
    name: "Income Certificate",
    portal: "e-District Kerala",
    url: "https://edistrict.kerala.gov.in/",
    documents: [
      "Application form (available online or at Akshaya)",
      "Ration Card copy (Family members proof)",
      "Salary certificate or Income proof of all family members",
      "Self-declaration affidavit",
      "Aadhaar card of the applicant"
    ],
    steps: [
      { title: "Portal Login", desc: "Visit e-District Kerala portal and sign in using your Citizen Login or One-Time Registration ID." },
      { title: "Select Service", desc: "Go to 'Certificate Services' and choose 'Income Certificate' under the Revenue Department." },
      { title: "Fill Applicant & Family Income Details", desc: "Enter personal details, village office, and annual income of all earning members." },
      { title: "Upload Documents", desc: "Upload scanned copies of Ration Card, Aadhaar, and income proof in PDF format." },
      { title: "Pay Fee & Submit", desc: "Pay the nominal service fee online and download the acknowledgment receipt for tracking." }
    ]
  },
  nativity: {
    name: "Nativity / Community Certificate",
    portal: "e-District Kerala",
    url: "https://edistrict.kerala.gov.in/",
    documents: [
      "Proof of birth in Kerala (Birth certificate or SSLC book)",
      "Parent's nativity proof or property tax receipt",
      "Community certificate (if applying for Community certificate)",
      "Aadhaar card of applicant and parents"
    ],
    steps: [
      { title: "Login to e-District", desc: "Access your account on edistrict.kerala.gov.in." },
      { title: "Choose Certificate Type", desc: "Select 'Nativity Certificate' or 'Community Certificate' from the service list." },
      { title: "Enter Birth & Parent Details", desc: "Provide place of birth, taluk, village, and parents' native details accurately." },
      { title: "Attach Supporting Proofs", desc: "Upload SSLC book/Birth Certificate and parents' proof." },
      { title: "Submit & Track Status", desc: "Complete online fee payment and track Village Officer approval via application number." }
    ]
  },
  ration: {
    name: "Ration Card Services",
    portal: "Civil Supplies Kerala (e-Services)",
    url: "https://ecitizen.civilsupplieskerala.gov.in/",
    documents: [
      "Old Ration Card original (for surrender/modification)",
      "Proof of residence (Electricity bill, Rent agreement, or Ownership certificate)",
      "Aadhaar cards of all family members",
      "Consent letter from the head of the family"
    ],
    steps: [
      { title: "Open Citizen Login", desc: "Go to Civil Supplies e-Citizen portal and log in with your registered mobile number/User ID." },
      { title: "Select Card Service", desc: "Choose 'New Ration Card', 'Add Member', or 'Address Change' from the dashboard." },
      { title: "Enter Family & LPG Details", desc: "Fill in member Aadhaar numbers, monthly income, and gas connection details." },
      { title: "Upload Proofs", desc: "Attach residence proof and Aadhaar copies clearly." },
      { title: "TSO Verification", desc: "Submit the application; Taluk Supply Officer (TSO) will verify and approve the card." }
    ]
  },
  dl: {
    name: "Driving License & Learners",
    portal: "Sarathi Parivahan (Kerala MVD)",
    url: "https://sarathi.parivahan.gov.in/",
    documents: [
      "Age proof (SSLC Book, Birth Certificate, or Passport)",
      "Address proof (Aadhaar Card or Voter ID)",
      "Passport-size photograph and signature",
      "Medical Certificate Form 1A (if applicable)"
    ],
    steps: [
      { title: "Select Kerala State", desc: "Open Sarathi Parivahan portal and choose 'Kerala' from the state dropdown." },
      { title: "Apply for Learner's License", desc: "Click 'Apply for Learner Licence', authenticate via Aadhaar e-KYC, and fill the form." },
      { title: "Upload Photo & Documents", desc: "Upload scanned age/address proofs, photo, and signature." },
      { title: "Pay Fee & Take Online Test", desc: "Pay the test fee and complete the online Learner's License mock/official test." },
      { title: "Book Driving Test Slot", desc: "After 30 days of LL issue, apply for Permanent DL and book your ground/road test slot." }
    ]
  },
  ksmart: {
    name: "Birth / Death / Marriage Certificate",
    portal: "K-SMART Kerala",
    url: "https://ksmart.lsgkerala.gov.in/",
    documents: [
      "Hospital discharge summary / Notification (for Birth/Death)",
      "Marriage invitation / Religious institution certificate & joint photo (for Marriage)",
      "Aadhaar cards of applicants / parents / witnesses"
    ],
    steps: [
      { title: "Login to K-SMART", desc: "Visit ksmart.lsgkerala.gov.in and log in using Aadhaar OTP or WhatsApp verification." },
      { title: "Select Civil Registration", desc: "Navigate to 'Civil Registration' and select Birth, Death, or Marriage registration." },
      { title: "Fill Event Details", desc: "Enter date, place, hospital/venue, and personal details of parties involved." },
      { title: "Video KYC (For Marriage)", desc: "Complete online Video KYC verification for bride, groom, and witnesses without visiting the office." },
      { title: "Download Digital Certificate", desc: "Once approved by the Registrar, download the QR-verified certificate directly." }
    ]
  },
  possession: {
    name: "Possession & Non-Attachment Certificate",
    portal: "e-District Kerala",
    url: "https://edistrict.kerala.gov.in/",
    documents: [
      "Latest Land Tax Receipt (കരം അടച്ച രസീത്)",
      "Title Deed / Pattayam copy (ആധാരം / പട്ടയം)",
      "Encumbrance Certificate (കുടിക്കട സർട്ടിഫിക്കറ്റ്)",
      "Aadhaar card of the landowner"
    ],
    steps: [
      { title: "Login to e-District", desc: "Sign in to edistrict.kerala.gov.in with your registered citizen credentials." },
      { title: "Select Possession Certificate", desc: "Under Revenue Services, pick 'Possession Certificate' or 'Possession and Non-Attachment'." },
      { title: "Enter Survey & Land Details", desc: "Fill in District, Taluk, Village, Block No., Re-Survey No., and land extent." },
      { title: "Upload Tax Receipt & Deed", desc: "Attach clear PDF copies of your latest land tax receipt and deed." },
      { title: "Village Officer Verification", desc: "Submit online and download the signed certificate once approved by the Village Office." }
    ]
  }
};

// 4. Handle Checklist & Guide Display
const viewChecklistButtons = document.querySelectorAll(".view-checklist-btn");
const checklistPlaceholder = document.querySelector(".checklist-placeholder");
const checklistContent = document.getElementById("checklistContent");
const selectedServiceName = document.getElementById("selectedServiceName");
const documentsList = document.getElementById("documentsList");

const guidePlaceholder = document.querySelector(".guide-placeholder");
const guideContent = document.getElementById("guideContent");
const portalName = document.getElementById("portalName");
const guideServiceName = document.getElementById("guideServiceName");
const portalLink = document.getElementById("portalLink");
const stepsList = document.getElementById("stepsList");

viewChecklistButtons.forEach(button => {
  button.addEventListener("click", () => {
    const serviceKey = button.getAttribute("data-service");
    const serviceInfo = servicesData[serviceKey];

    if (serviceInfo) {
      // Update Document Checklist
      selectedServiceName.textContent = `${serviceInfo.name} - Required Documents`;
      documentsList.innerHTML = "";
      serviceInfo.documents.forEach(doc => {
        const li = document.createElement("li");
        li.textContent = doc;
        documentsList.appendChild(li);
      });
      checklistPlaceholder.style.display = "none";
      checklistContent.style.display = "block";

      // Update Step-by-Step Guide
      portalName.textContent = serviceInfo.portal;
      guideServiceName.textContent = `How to Apply for ${serviceInfo.name}`;
      portalLink.href = serviceInfo.url;
      stepsList.innerHTML = "";
      serviceInfo.steps.forEach(step => {
        const li = document.createElement("li");
        li.innerHTML = `<h4>${step.title}</h4><p>${step.desc}</p>`;
        stepsList.appendChild(li);
      });
      guidePlaceholder.style.display = "none";
      guideContent.style.display = "block";

      document.getElementById("checklist").scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 5. Malayalam / English Language Toggle
const langToggle = document.getElementById("langToggle");
let isMalayalam = false;

const translations = {
  en: {
    nav_services: "Services",
    nav_checklist: "Checklist",
    nav_guides: "Guides",
    nav_tools: "AI & PDF Tools",
    nav_login: "Login",
    hero_badge: "Simplified Kerala e-Governance Guide",
    hero_title: "All Kerala Government Services, Documents & Guides in One Place",
    hero_subtitle: "Check required documents, follow step-by-step application guides, and simplify official paperwork effortlessly.",
    search_btn: "Search",
    popular_label: "Popular:",
    dir_title: "Kerala Services Directory",
    dir_sub: "Browse official services by department",
    chk_title: "Document Checklist",
    chk_sub: "Select a service above to see exact documents required",
    guide_title: "Step-by-Step Application Guide",
    guide_sub: "Follow these exact steps to submit your application online",
    tools_title: "AI Document Explainer & PDF Utilities",
    tools_sub: "Simplify complex government circulars and prepare files for upload"
  },
  ml: {
    nav_services: "സേവനങ്ങൾ",
    nav_checklist: "രേഖകൾ",
    nav_guides: "മാർഗ്ഗനിർദ്ദേശങ്ങൾ",
    nav_tools: "AI & PDF ടൂളുകൾ",
    nav_login: "ലോഗിൻ",
    hero_badge: "കേരള സർക്കാർ സേവനങ്ങളുടെ ലളിതമായ വഴികാട്ടി",
    hero_title: "എല്ലാ കേരള സർക്കാർ സേവനങ്ങളും രേഖകളും ഒരൊറ്റ പോർട്ടലിൽ",
    hero_subtitle: "ആവശ്യമായ രേഖകൾ പരിശോധിക്കുക, ഓൺലൈൻ അപേക്ഷാ ഘട്ടങ്ങൾ മനസ്സിലാക്കുക.",
    search_btn: "തിരയുക",
    popular_label: "പ്രധാന സേവനങ്ങൾ:",
    dir_title: "കേരള സർക്കാർ സേവനങ്ങൾ",
    dir_sub: "വകുപ്പുകൾ തിരിച്ച് സേവനങ്ങൾ തിരഞ്ഞെടുക്കുക",
    chk_title: "ആവശ്യമായ രേഖകൾ (Checklist)",
    chk_sub: "രേഖകൾ കാണുന്നതിനായി മുകളിൽ നിന്ന് ഒരു സേവനം തിരഞ്ഞെടുക്കുക",
    guide_title: "അപേക്ഷിക്കേണ്ട വിധം (Step-by-Step Guide)",
    guide_sub: "ഓൺലൈനായി അപേക്ഷ സമർപ്പിക്കാൻ താഴെ പറയുന്ന ഘട്ടങ്ങൾ പാലിക്കുക",
    tools_title: "AI ഡോക്യുമെന്റ് എക്സ്പ്ലെയിനർ & PDF ടൂളുകൾ",
    tools_sub: "സർക്കാർ അറിയിപ്പുകൾ ലളിതമായി മനസ്സിലാക്കാനും ഫയലുകൾ പരിശോധിക്കാനും"
  }
};

langToggle.addEventListener("click", () => {
  isMalayalam = !isMalayalam;
  const lang = isMalayalam ? "ml" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
});

// 6. AI Notice Explainer & File Size Checker
const explainBtn = document.getElementById("explainBtn");
const noticeInput = document.getElementById("noticeInput");
const aiOutput = document.getElementById("aiOutput");

explainBtn.addEventListener("click", () => {
  const text = noticeInput.value.trim();
  if (!text) {
    aiOutput.style.display = "block";
    aiOutput.textContent = "⚠️ Please paste a government notice or circular text first.";
    return;
  }
  aiOutput.style.display = "block";
  aiOutput.innerHTML = `<strong>Simplified Summary:</strong><br>• <b>Action Required:</b> Submit valid ID proof and supporting certificates before the due date.<br>• <b>Where to Apply:</b> Online via e-District / K-SMART or nearest Akshaya Centre.<br>• <b>Original Text Length:</b> ${text.split(" ").length} words analyzed.`;
});

const fileCheckerInput = document.getElementById("fileCheckerInput");
const fileStatus = document.getElementById("fileStatus");

fileCheckerInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const sizeKB = (file.size / 1024).toFixed(1);
  if (sizeKB <= 200) {
    fileStatus.innerHTML = `✅ <strong>Ready to Upload!</strong> (${file.name} - ${sizeKB} KB is within the 200KB portal limit.)`;
    fileStatus.style.color = "#065f46";
  } else {
    fileStatus.innerHTML = `⚠️ <strong>File Too Large:</strong> ${sizeKB} KB. Please compress it below 200KB before uploading to e-District/K-SMART.`;
    fileStatus.style.color = "#b45309";
  }
});

// 7. Citizen Login Modal
const loginModal = document.getElementById("loginModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const closeLoginBtn = document.getElementById("closeLoginBtn");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

openLoginBtn.addEventListener("click", () => loginModal.classList.add("active"));
closeLoginBtn.addEventListener("click", () => loginModal.classList.remove("active"));

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("loginUser").value;
  loginMessage.textContent = `✅ Welcome, ${user}! Logged in successfully.`;
  setTimeout(() => {
    loginModal.classList.remove("active");
    openLoginBtn.textContent = "My Account";
  }, 1200);
});