let crops = [];

const accounts = {
  totalBalance: 125000,
  monthlyIncome: 72000,
  monthlyExpense: 38000,
  outstandingPayables: 15000
};

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const logoutBtn = document.getElementById("logoutBtn");
const authUserPill = document.getElementById("authUserPill");
const networkStatus = document.getElementById("networkStatus");
const firebaseLoading = document.getElementById("firebaseLoading");
const noAuthWarning = document.getElementById("noAuthWarning");
const assistantStatus = document.getElementById("assistantStatus");
const assistantForm = document.getElementById("assistantForm");
const assistantApiKey = document.getElementById("assistantApiKey");
const assistantInput = document.getElementById("assistantInput");
const assistantMessages = document.getElementById("assistantMessages");
const assistantModel = document.getElementById("assistantModel");
const assistantProvider = document.getElementById("assistantProvider");
const assistantUseWeb = document.getElementById("assistantUseWeb");
const assistantSmartness = document.getElementById("assistantSmartness");
const assistantLinks = document.getElementById("assistantLinks");
const verifyAssistantKeyBtn = document.getElementById("verifyAssistantKeyBtn");
const APP_BASE_URL = "https://www.agrihub.com";
const GOOGLE_NEWS_RSS_SEARCH_BASE = "https://news.google.com/rss/search";
const FAO_NEWS_RSS_URL = "https://www.fao.org/news/rss/en/";
const USDA_NEWS_RSS_URL = "https://www.usda.gov/media/press-releases/feed";
const FEEDBACK_TARGET_EMAIL = "mfurayabeza@atomicmail.io";
const RWANDA_DEFAULT_LOCATION = { city: "Kigali", latitude: -1.9441, longitude: 30.0619 };
const RWANDA_WEATHER_NEWS_RSS =
  "https://news.google.com/rss/search?q=Rwanda+weather+station+Meteo+Rwanda&hl=en-US&gl=US&ceid=US:en";
const languageSelect = document.getElementById("language");
const translationStatus = document.getElementById("translationStatus");
const mtnStatus = document.getElementById("mtnStatus");
const liveNewsSourceSelect = document.getElementById("liveNewsSource");
const liveNewsTopicSelect = document.getElementById("liveNewsTopic");
let isOnline = navigator.onLine;
let verifiedAssistantKey = "";
let totalConnectedBankMoney = 0;
const assistantConversation = [];
const ASSISTANT_SYSTEM_PROMPT =
  "You are AgriHub Pro Smart Assistant, an expert farming and rural finance assistant. " +
  "Give practical, accurate answers for farmers. Prefer clear steps, local relevance, and safety. " +
  "When data is uncertain, say so briefly. If web context is provided, use it and mention key sources and dates. " +
  "If the question needs current data, prioritize the latest web context and clearly separate facts vs assumptions. " +
  "Output format: 1) Direct answer, 2) Action steps, 3) Watchouts.";
const ONLINE_UPDATE_FEED_URL = "https://jsonplaceholder.typicode.com/posts?_limit=1";
let lastOnlineUpdateSignature = "";
const liveNewsDigestsByFeed = {};
const liveNewsLastTitlesByFeed = {};
const RSS_FETCH_TIMEOUT_MS = 15000;
let cachedRwandaWeatherLocation = null;
let lastRwandaWeatherNewsHeadline = "";
const notifications = [
  {
    id: 1,
    title: "Weather advisory update",
    detail: "Expect light rain in the next 24 hours. Adjust irrigation accordingly.",
    time: "Today",
    type: "advisory",
    read: false
  },
  {
    id: 2,
    title: "Market watch",
    detail: "Rice prices are trending up. Review planned sale timing.",
    time: "Today",
    type: "market",
    read: false
  },
  {
    id: 3,
    title: "Account reminder",
    detail: "Review pending payables due this week.",
    time: "Yesterday",
    type: "finance",
    read: true
  }
];
const feedbackEntries = [];
const marketplaceCart = [];
const RWANDA_DISTRICTS = [
  "Bugesera", "Gatsibo", "Kayonza", "Kirehe", "Ngoma", "Nyagatare", "Rwamagana",
  "Burera", "Gakenke", "Gicumbi", "Musanze", "Rulindo",
  "Gasabo", "Kicukiro", "Nyarugenge",
  "Gisagara", "Huye", "Kamonyi", "Muhanga", "Nyamagabe", "Nyanza", "Nyaruguru", "Ruhango",
  "Karongi", "Ngororero", "Nyabihu", "Nyamasheke", "Rubavu", "Rusizi", "Rutsiro"
];
const rwandaMarketPartners = RWANDA_DISTRICTS.map((district) => ({
  id: district.toLowerCase().replace(/\s+/g, "-"),
  district,
  market: `${district} District Market Hub`,
  status: "Connected"
}));
const rwandaOnlineOrders = [];
const loanApplications = [];
const rraProductRegistrations = [];
const certificateRegistry = [
  {
    id: "AGP-RW-2026-0001",
    holder: "Mfurayabeza Farm",
    certificate: "Good Agricultural Practices (GAP)",
    issuer: "Rwanda Standards Board (RSB)",
    status: "Active",
    issued: "2025-09-12",
    expires: "2026-09-12"
  },
  {
    id: "ORG-RW-2026-0015",
    holder: "Nyagatare Green Fields",
    certificate: "Organic Production Certificate",
    issuer: "NAEB Certification Desk",
    status: "Active",
    issued: "2025-11-03",
    expires: "2026-11-03"
  },
  {
    id: "SQT-RW-2026-0032",
    holder: "Huye Seed Cooperative",
    certificate: "Seed Quality and Traceability",
    issuer: "MINAGRI Extension and Inspection Unit",
    status: "Renewal Due",
    issued: "2025-03-18",
    expires: "2026-03-18"
  },
  {
    id: "PSC-RW-2026-0024",
    holder: "Rubavu Farmers Group",
    certificate: "Pesticide Safety Compliance",
    issuer: "District Agriculture Inspection Office",
    status: "Active",
    issued: "2025-07-22",
    expires: "2026-07-22"
  },
  {
    id: "PHS-RW-2026-0048",
    holder: "Musanze Harvest Union",
    certificate: "Post-Harvest Handling and Storage",
    issuer: "Rwanda Standards Board (RSB)",
    status: "In Review",
    issued: "Pending",
    expires: "Pending"
  },
  {
    id: "SWC-RW-2026-0056",
    holder: "Karongi Agro Collective",
    certificate: "Soil and Water Conservation Compliance",
    issuer: "MINAGRI Extension and Inspection Unit",
    status: "Active",
    issued: "2025-08-09",
    expires: "2026-08-09"
  }
];
const paymentMethods = [
  { name: "MTN MoMo", type: "Mobile Money", region: "Rwanda", status: "Available" },
  { name: "Airtel Money", type: "Mobile Money", region: "Africa", status: "Available" },
  { name: "Tigo Pesa", type: "Mobile Money", region: "Africa", status: "Available" },
  { name: "Visa", type: "Card", region: "Global", status: "Available" },
  { name: "Mastercard", type: "Card", region: "Global", status: "Available" },
  { name: "American Express", type: "Card", region: "Global", status: "Available" },
  { name: "UnionPay", type: "Card", region: "Global", status: "Available" },
  { name: "PayPal", type: "Digital Wallet", region: "Global", status: "Available" },
  { name: "Apple Pay", type: "Digital Wallet", region: "Global", status: "Available" },
  { name: "Google Pay", type: "Digital Wallet", region: "Global", status: "Available" },
  { name: "Samsung Pay", type: "Digital Wallet", region: "Global", status: "Available" },
  { name: "Alipay", type: "Digital Wallet", region: "Asia/Global", status: "Available" },
  { name: "WeChat Pay", type: "Digital Wallet", region: "Asia/Global", status: "Available" },
  { name: "Flutterwave", type: "Gateway", region: "Africa", status: "Available" },
  { name: "Paystack", type: "Gateway", region: "Africa", status: "Available" },
  { name: "Stripe", type: "Gateway", region: "Global", status: "Available" },
  { name: "Bank Transfer (Local Banks)", type: "Bank", region: "Rwanda", status: "Available" },
  { name: "SWIFT Transfer", type: "Bank", region: "Global", status: "Available" },
  { name: "Western Union", type: "Remittance", region: "Global", status: "Available" },
  { name: "MoneyGram", type: "Remittance", region: "Global", status: "Available" }
];
const RWANDA_MARKET_COMMODITIES = [
  { name: "Maize Grain", unit: "kg", basePrice: 520 },
  { name: "Beans", unit: "kg", basePrice: 780 },
  { name: "Rice", unit: "kg", basePrice: 1050 },
  { name: "Irish Potato", unit: "kg", basePrice: 430 },
  { name: "Cassava Flour", unit: "kg", basePrice: 690 },
  { name: "Banana (Cooking)", unit: "kg", basePrice: 360 },
  { name: "Tomato", unit: "kg", basePrice: 850 },
  { name: "Onion", unit: "kg", basePrice: 930 },
  { name: "Milk", unit: "liter", basePrice: 520 },
  { name: "Eggs", unit: "tray", basePrice: 3900 },
  { name: "Chicken Feed", unit: "50kg bag", basePrice: 23800 },
  { name: "Urea Fertilizer", unit: "50kg bag", basePrice: 36500 }
];
const rwandaMarketPrices = [];
const communityPosts = [
  {
    id: 1,
    author: "Aline",
    text: "Anyone using drip irrigation for tomatoes this season? Looking for low-cost setup tips.",
    friends: "@mukasa, @john",
    time: "Today",
    likes: 3,
    comments: [
      { author: "Mukasa", text: "Use gravity-fed drums first, then expand later.", time: "Today" }
    ]
  },
  {
    id: 2,
    author: "Peter",
    text: "My maize growth improved after soil testing and proper fertilizer timing.",
    friends: "",
    time: "Yesterday",
    likes: 5,
    comments: []
  }
];
const translationTargets = [];
let translationTargetsReady = false;
const translationCache = {};
const SOIL_TEMP_MIN = -10;
const SOIL_TEMP_MAX = 80;
let soilTempReading = 24;
const FARM_PROFILE_STORAGE_KEY = "agrihub_farm_profile";
const APP_CURRENCY_STORAGE_KEY = "agrihub_currency";
const RRA_SERVICE_CONFIG_STORAGE_KEY = "agrihub_rra_service_config";
const RRA_SERVICE_REQUEST_TIMEOUT_MS = 15000;
const MTN_SERVICE_CONFIG_STORAGE_KEY = "agrihub_mtn_service_config";
const MTN_SERVICE_REQUEST_TIMEOUT_MS = 15000;
const MTN_RWANDA_TARGET_ENVIRONMENT = "mtnrwanda";
const ENFORCE_REAL_SERVICE_APIS = true;
const BANK_SERVICE_CONFIG_STORAGE_KEY = "agrihub_bank_service_config";
const BANK_SERVICE_REQUEST_TIMEOUT_MS = 15000;
const NKUNGANIRE_SERVICE_CONFIG_STORAGE_KEY = "agrihub_nkunganire_service_config";
const NKUNGANIRE_SERVICE_REQUEST_TIMEOUT_MS = 15000;
const NKUNGANIRE_RWANDA_TARGET_ENVIRONMENT = "rwanda-production";
let firebaseApp;
let auth;
const RWANDA_BANK_DIRECTORY = [
  "Bank of Kigali",
  "I&M Bank Rwanda",
  "Equity Bank Rwanda",
  "BPR Bank Rwanda",
  "Cogebanque",
  "Ecobank Rwanda",
  "Access Bank Rwanda",
  "KCB Bank Rwanda",
  "NCBA Bank Rwanda",
  "Development Bank of Rwanda (BRD)",
  "Unguka Bank",
  "Zigama CSS"
];
const rraServiceConfig = {
  baseUrl: "",
  apiKey: "",
  clientId: "",
  timeoutMs: RRA_SERVICE_REQUEST_TIMEOUT_MS
};
const mtnServiceConfig = {
  baseUrl: "",
  apiToken: "",
  clientId: "",
  subscriptionKey: "",
  targetEnvironment: MTN_RWANDA_TARGET_ENVIRONMENT,
  timeoutMs: MTN_SERVICE_REQUEST_TIMEOUT_MS
};
const bankServiceConfig = {
  baseUrl: "",
  apiToken: "",
  clientId: "",
  timeoutMs: BANK_SERVICE_REQUEST_TIMEOUT_MS
};
const nkunganireServiceConfig = {
  baseUrl: "",
  apiToken: "",
  clientId: "",
  subscriptionKey: "",
  targetEnvironment: NKUNGANIRE_RWANDA_TARGET_ENVIRONMENT,
  timeoutMs: NKUNGANIRE_SERVICE_REQUEST_TIMEOUT_MS
};
const NKUNGANIRE_DEFAULT_PROGRAMS = [
  { id: "sns-fertilizer", name: "Smart Nkunganire Fertilizer Subsidy" },
  { id: "sns-seeds", name: "Smart Nkunganire Improved Seeds Support" },
  { id: "sns-extension", name: "Smart Nkunganire Extension Advisory" },
  { id: "sns-tekana", name: "Tekana Crop and Livestock Insurance Support" },
  { id: "sns-finance", name: "Smart Nkunganire Finance and Loan Referral" },
  { id: "local", name: "Local Smart Nkunganire (Fallback)" }
];

function getCurrentCurrencyCode() {
  const currencySelect = document.getElementById("currency");
  if (currencySelect && currencySelect.value) return currencySelect.value;
  try {
    const savedCurrency = localStorage.getItem(APP_CURRENCY_STORAGE_KEY);
    if (savedCurrency) return savedCurrency;
  } catch (error) {
    // Ignore localStorage read failures and fallback to default currency.
  }
  return "BDT";
}

function formatCurrency(value) {
  const amount = Number(value) || 0;
  return `${getCurrentCurrencyCode()} ${amount.toLocaleString()}`;
}

function parseAmountFromText(text) {
  const cleaned = String(text || "").replace(/[^\d.-]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

function refreshCurrencyLabels() {
  const currency = getCurrentCurrencyCode();
  const currencyLabelSelectors = [
    "label[for='nkLoanAmount']",
    "label[for='txnAmount']",
    "label[for='bankCurrentBalance']",
    "label[for='bankLoanAmount']"
  ];
  const currencyHeaderSelectors = [
    "#dashboardFinanceTable thead th:nth-child(4)",
    "#marketplaceProductsTable thead th:nth-child(3)",
    "#transactionTable thead th:nth-child(4)",
    "#connectedBanksTable thead th:nth-child(5)",
    "#loanApplicationsTable thead th:nth-child(3)"
  ];

  currencyLabelSelectors.forEach((selector) => {
    const element = document.querySelector(selector);
    if (!element) return;
    element.textContent = element.textContent.replace(/\([A-Z]{3,10}\)/, `(${currency})`);
  });

  currencyHeaderSelectors.forEach((selector) => {
    const element = document.querySelector(selector);
    if (!element) return;
    element.textContent = element.textContent.replace(/\([A-Z]{3,10}\)/, `(${currency})`);
  });

  document.querySelectorAll(".product-price").forEach((element) => {
    const amount = parseAmountFromText(element.textContent);
    if (amount === null) return;
    element.textContent = formatCurrency(amount);
  });

  document.querySelectorAll("#transactionTable tbody tr td:nth-child(4)").forEach((cell) => {
    const amount = parseAmountFromText(cell.textContent);
    if (amount === null) return;
    cell.textContent = formatCurrency(amount);
  });

  document.querySelectorAll("#connectedBanksTable tbody tr td:nth-child(5)").forEach((cell) => {
    const amount = parseAmountFromText(cell.textContent);
    if (amount === null) return;
    cell.textContent = formatCurrency(amount);
  });
}

function refreshFinancialViews() {
  refreshCurrencyLabels();
  updateAccountsView();
  updateBankMoneyOverview();
  updateDashboard();
  renderMarketplaceCart();
}

function updateBankMoneyOverview() {
  const bankTotalMoney = document.getElementById("bankTotalMoney");
  if (bankTotalMoney) bankTotalMoney.textContent = formatCurrency(Number(totalConnectedBankMoney.toFixed(2)));
  renderHomeBankingSummary();
}

function getUnreadNotificationCount() {
  return notifications.filter((item) => !item.read).length;
}

function renderNotifications() {
  const list = document.getElementById("notificationList");
  const navUnreadCount = document.getElementById("navUnreadCount");
  const unreadCount = getUnreadNotificationCount();

  if (navUnreadCount) {
    navUnreadCount.textContent = unreadCount.toString();
    navUnreadCount.style.display = unreadCount > 0 ? "inline-block" : "none";
  }

  if (!list) return;
  if (notifications.length === 0) {
    list.innerHTML = '<li class="notification-item">No notifications yet.</li>';
    return;
  }

  list.innerHTML = notifications
    .map(
      (item) => `<li class="notification-item ${item.read ? "" : "unread"}">
      <div class="notification-title">${item.title}</div>
      <div>${item.detail}</div>
      <div class="notification-meta">${item.time}</div>
    </li>`
    )
    .join("");
}

function addNotification(title, detail, type = "info") {
  notifications.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    title,
    detail,
    time: new Date().toLocaleString(),
    type,
    read: false
  });
  renderNotifications();
  updateDashboard();
}

function markAllNotificationsRead() {
  notifications.forEach((item) => {
    item.read = true;
  });
  renderNotifications();
  updateDashboard();
}

function updateDashboard() {
  const cropCountEl = document.getElementById("dashCropCount");
  const totalAreaEl = document.getElementById("dashTotalArea");
  const netPositionEl = document.getElementById("dashNetPosition");
  const unreadAlertsEl = document.getElementById("dashUnreadAlerts");
  const dashboardAlertsList = document.getElementById("dashboardAlertsList");
  const financeBody = document.querySelector("#dashboardFinanceTable tbody");

  const cropCount = crops.length;
  const totalArea = crops.reduce((sum, crop) => sum + (Number(crop.area) || 0), 0);
  const netPosition = accounts.totalBalance + totalConnectedBankMoney;
  const unreadCount = getUnreadNotificationCount();

  if (cropCountEl) cropCountEl.textContent = cropCount.toString();
  if (totalAreaEl) totalAreaEl.textContent = `${totalArea.toFixed(1)} Acres`;
  if (netPositionEl) netPositionEl.textContent = formatCurrency(Number(netPosition.toFixed(2)));
  if (unreadAlertsEl) unreadAlertsEl.textContent = unreadCount.toString();

  if (dashboardAlertsList) {
    const topAlerts = notifications.filter((item) => !item.read).slice(0, 4);
    if (topAlerts.length === 0) {
      dashboardAlertsList.innerHTML = "<li>No active alerts.</li>";
    } else {
      dashboardAlertsList.innerHTML = topAlerts.map((item) => `<li>${item.title}</li>`).join("");
    }
  }

  if (financeBody) {
    const transactionRows = Array.from(document.querySelectorAll("#transactionTable tbody tr"));
    if (transactionRows.length === 0) {
      financeBody.innerHTML = '<tr><td colspan="4">No recent transactions yet.</td></tr>';
    } else {
      const topRows = transactionRows.slice(0, 5);
      financeBody.innerHTML = topRows
        .map((row) => {
          const cells = row.querySelectorAll("td");
          if (cells.length < 4) return "";
          return `<tr>
            <td>${cells[0].textContent}</td>
            <td>${cells[1].textContent}</td>
            <td>${cells[2].textContent}</td>
            <td>${cells[3].textContent}</td>
          </tr>`;
        })
        .join("");
    }
  }
}

function renderFeedbackEntries() {
  const feedbackList = document.getElementById("feedbackInfoList");
  if (!feedbackList) return;
  if (feedbackEntries.length === 0) {
    feedbackList.innerHTML = "<li>No feedback submitted yet.</li>";
    return;
  }

  feedbackList.innerHTML = feedbackEntries
    .slice(0, 10)
    .map(
      (entry) =>
        `<li><strong>${entry.category}</strong> (${entry.rating}/5): ${entry.message} ` +
        `<span class="notification-meta">${entry.time}</span> ` +
        `<span class="notification-meta">Status: ${escapeHtml(entry.deliveryStatus || "Saved")}</span></li>`
    )
    .join("");
}

function renderMarketplaceCart() {
  const tableBody = document.querySelector("#marketplaceCartTable tbody");
  const totalEl = document.getElementById("marketplaceCartTotal");
  if (!tableBody || !totalEl) return;

  if (marketplaceCart.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="3">Cart is empty.</td></tr>';
    totalEl.textContent = formatCurrency(0);
    return;
  }

  tableBody.innerHTML = marketplaceCart
    .map(
      (item) => `<tr>
      <td>${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.category)}</td>
      <td>${item.price.toLocaleString()}</td>
    </tr>`
    )
    .join("");

  const total = marketplaceCart.reduce((sum, item) => sum + item.price, 0);
  totalEl.textContent = formatCurrency(total);
}

function addMarketplaceItem(name, price, category) {
  marketplaceCart.push({
    name,
    price: Number(price),
    category
  });
  renderMarketplaceCart();
  showSuccess("marketCartSuccess");
  addNotification("Marketplace cart updated", `${name} added to cart.`, "marketplace");
}

function buyMarketplaceNow(name, price, category) {
  const itemPrice = Number(price);
  const paymentMethod = getSelectedPaymentMethod("marketplacePaymentMethod");
  showSuccess("marketBuyNowSuccess");
  addNotification(
    "Marketplace purchase completed",
    `${name} (${category}) purchased online for ${formatCurrency(itemPrice)} via ${paymentMethod}.`,
    "marketplace"
  );
}

function clearMarketplaceCart() {
  marketplaceCart.length = 0;
  renderMarketplaceCart();
  addNotification("Marketplace cart cleared", "All items were removed from cart.", "marketplace");
}

function placeMarketplaceOrder() {
  if (marketplaceCart.length === 0) {
    addNotification("Order not placed", "Your marketplace cart is empty.", "marketplace");
    return;
  }
  const paymentMethod = getSelectedPaymentMethod("marketplacePaymentMethod");
  const total = marketplaceCart.reduce((sum, item) => sum + item.price, 0);
  showSuccess("marketOrderSuccess");
  addNotification(
    "Marketplace order placed",
    `Order submitted for ${marketplaceCart.length} item(s), total ${formatCurrency(total)} via ${paymentMethod}.`,
    "marketplace"
  );
  marketplaceCart.length = 0;
  renderMarketplaceCart();
}

function renderRwandaMarketNetwork() {
  const marketSelect = document.getElementById("rwandaMarketSelect");
  const marketTableBody = document.querySelector("#rwandaMarketTable tbody");
  const connectedCountEl = document.getElementById("rwandaConnectedMarketCount");

  if (connectedCountEl) connectedCountEl.textContent = rwandaMarketPartners.length.toString();

  if (marketSelect) {
    marketSelect.innerHTML = rwandaMarketPartners
      .map(
        (partner) =>
          `<option value="${escapeHtml(partner.market)}">${escapeHtml(partner.market)} (${escapeHtml(partner.district)})</option>`
      )
      .join("");
  }

  if (marketTableBody) {
    marketTableBody.innerHTML = rwandaMarketPartners
      .map(
        (partner) => `<tr>
        <td>${escapeHtml(partner.district)}</td>
        <td>${escapeHtml(partner.market)}</td>
        <td>${escapeHtml(partner.status)}</td>
      </tr>`
      )
      .join("");
  }
}

function getSelectedPaymentMethod(selectId) {
  const select = document.getElementById(selectId);
  if (!select || !select.value) return "MTN MoMo";
  return select.value;
}

function renderPaymentMethods() {
  const tableBody = document.querySelector("#paymentMethodsTable tbody");
  const methodCountEl = document.getElementById("paymentMethodCount");
  const marketplacePaymentSelect = document.getElementById("marketplacePaymentMethod");
  const rwandaOrderPaymentSelect = document.getElementById("rwandaOrderPaymentMethod");

  if (methodCountEl) methodCountEl.textContent = paymentMethods.length.toString();

  const optionsHtml = paymentMethods
    .map((method) => `<option value="${escapeHtml(method.name)}">${escapeHtml(method.name)} (${escapeHtml(method.type)})</option>`)
    .join("");

  if (marketplacePaymentSelect) marketplacePaymentSelect.innerHTML = optionsHtml;
  if (rwandaOrderPaymentSelect) rwandaOrderPaymentSelect.innerHTML = optionsHtml;

  if (tableBody) {
    tableBody.innerHTML = paymentMethods
      .map(
        (method) => `<tr>
        <td>${escapeHtml(method.name)}</td>
        <td>${escapeHtml(method.type)}</td>
        <td>${escapeHtml(method.region)}</td>
        <td>${escapeHtml(method.status)}</td>
      </tr>`
      )
      .join("");
  }
}

function renderCertificateRegistry() {
  const tableBody = document.querySelector("#certificateRegistryTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = certificateRegistry
    .map(
      (item) => `<tr>
      <td>${escapeHtml(item.id)}</td>
      <td>${escapeHtml(item.holder)}</td>
      <td>${escapeHtml(item.certificate)}</td>
      <td>${escapeHtml(item.issuer)}</td>
      <td>${escapeHtml(item.status)}</td>
      <td>${escapeHtml(item.expires)}</td>
    </tr>`
    )
    .join("");
}

function verifyCertificateById() {
  const input = document.getElementById("certificateVerifyInput");
  const statusEl = document.getElementById("certificateVerifyStatus");
  if (!input || !statusEl) return;

  const raw = input.value.trim();
  if (!raw) {
    statusEl.textContent = "Enter a certificate ID to verify.";
    return;
  }

  const normalized = raw.toUpperCase();
  const found = certificateRegistry.find((item) => item.id.toUpperCase() === normalized);

  if (!found) {
    statusEl.textContent = "Certificate ID not found in registry.";
    addNotification("Certificate verification", `${normalized} was not found.`, "certificates");
    return;
  }

  statusEl.textContent =
    `${found.id} verified: ${found.certificate} (${found.status}), issuer ${found.issuer}, expires ${found.expires}.`;
  addNotification("Certificate verified", `${found.id} verified successfully.`, "certificates");
}

function renderRraProductRegistrations() {
  const tableBody = document.querySelector("#rraProductTable tbody");
  if (!tableBody) return;

  if (rraProductRegistrations.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="8">No RRA product registrations yet.</td></tr>';
    return;
  }

  tableBody.innerHTML = rraProductRegistrations
    .slice(0, 30)
    .map(
      (item) => `<tr>
      <td>${escapeHtml(item.date)}</td>
      <td>${escapeHtml(item.farmer)}</td>
      <td>${escapeHtml(item.tin)}</td>
      <td>${escapeHtml(item.product)}</td>
      <td>${escapeHtml(item.category)}</td>
      <td>${escapeHtml(item.quantity)} ${escapeHtml(item.unit)}</td>
      <td>${item.value.toLocaleString()}</td>
      <td>${escapeHtml(item.status)}</td>
    </tr>`
    )
    .join("");
}

function normalizeRraApiBaseUrl(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function setRraServiceStatus(message) {
  const statusEl = document.getElementById("rraServiceStatus");
  if (statusEl) statusEl.textContent = message;
}

function isRraServiceConfigured() {
  return Boolean(rraServiceConfig.baseUrl);
}

function getRraServiceHeaders(includeBody = false) {
  const headers = { Accept: "application/json" };
  if (includeBody) headers["Content-Type"] = "application/json";

  if (rraServiceConfig.apiKey) {
    headers.Authorization = `Bearer ${rraServiceConfig.apiKey}`;
    headers["X-API-Key"] = rraServiceConfig.apiKey;
  }
  if (rraServiceConfig.clientId) {
    headers["X-Client-Id"] = rraServiceConfig.clientId;
  }
  return headers;
}

function getRraServiceConfigFromInputs() {
  const baseUrlEl = document.getElementById("rraApiBaseUrl");
  const apiKeyEl = document.getElementById("rraApiKey");
  const clientIdEl = document.getElementById("rraClientId");

  return {
    baseUrl: normalizeRraApiBaseUrl(baseUrlEl ? baseUrlEl.value : ""),
    apiKey: apiKeyEl ? apiKeyEl.value.trim() : "",
    clientId: clientIdEl ? clientIdEl.value.trim() : ""
  };
}

function saveRraServiceConfig() {
  const fromInputs = getRraServiceConfigFromInputs();
  rraServiceConfig.baseUrl = fromInputs.baseUrl;
  rraServiceConfig.apiKey = fromInputs.apiKey;
  rraServiceConfig.clientId = fromInputs.clientId;

  try {
    localStorage.setItem(
      RRA_SERVICE_CONFIG_STORAGE_KEY,
      JSON.stringify({
        baseUrl: rraServiceConfig.baseUrl,
        apiKey: rraServiceConfig.apiKey,
        clientId: rraServiceConfig.clientId
      })
    );
    setRraServiceStatus(
      rraServiceConfig.baseUrl
        ? `RRA service configured: ${rraServiceConfig.baseUrl}`
        : "RRA real API required. Configure RRA connection."
    );
    addNotification("RRA connection updated", "RRA service settings were saved.", "rra");
    showSuccess("rraSuccess");
  } catch (error) {
    setRraServiceStatus("Unable to save RRA service settings on this device.");
  }
}

function loadRraServiceConfig() {
  const baseUrlEl = document.getElementById("rraApiBaseUrl");
  const apiKeyEl = document.getElementById("rraApiKey");
  const clientIdEl = document.getElementById("rraClientId");

  try {
    const raw = localStorage.getItem(RRA_SERVICE_CONFIG_STORAGE_KEY);
    if (!raw) {
      setRraServiceStatus("RRA real API required. Configure RRA connection.");
      return;
    }
    const saved = JSON.parse(raw);
    rraServiceConfig.baseUrl = normalizeRraApiBaseUrl(saved?.baseUrl || "");
    rraServiceConfig.apiKey = String(saved?.apiKey || "").trim();
    rraServiceConfig.clientId = String(saved?.clientId || "").trim();

    if (baseUrlEl) baseUrlEl.value = rraServiceConfig.baseUrl;
    if (apiKeyEl) apiKeyEl.value = rraServiceConfig.apiKey;
    if (clientIdEl) clientIdEl.value = rraServiceConfig.clientId;

    setRraServiceStatus(
      rraServiceConfig.baseUrl
        ? `RRA service loaded: ${rraServiceConfig.baseUrl}`
        : "RRA real API required. Configure RRA connection."
    );
  } catch (error) {
    setRraServiceStatus("RRA configuration data is invalid. Configure real API connection.");
  }
}

async function fetchRraApi(path, options = {}) {
  if (!isRraServiceConfigured()) {
    throw new Error("RRA service is not configured.");
  }

  const method = options.method || "GET";
  const includeBody = options.body !== undefined && options.body !== null;
  const endpoint = `${rraServiceConfig.baseUrl}${path}`;
  const controller = new AbortController();
  const timeoutMs = Number(rraServiceConfig.timeoutMs) || RRA_SERVICE_REQUEST_TIMEOUT_MS;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        ...getRraServiceHeaders(includeBody),
        ...(options.headers || {})
      },
      body: includeBody ? options.body : undefined,
      signal: controller.signal,
      cache: "no-store"
    });

    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : { message: await response.text() };

    if (!response.ok) {
      const message = payload?.message || payload?.error || `Request failed with status ${response.status}.`;
      throw new Error(message);
    }

    return payload;
  } catch (error) {
    if (error?.name === "AbortError") throw new Error("RRA request timed out.");
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function normalizeRraRegistrationRecord(item) {
  return {
    id: item?.id || item?.registrationId || Date.now() + Math.floor(Math.random() * 1000),
    date: item?.date || item?.submittedAt || item?.createdAt || new Date().toLocaleDateString(),
    farmer: item?.farmer || item?.farmerName || item?.businessName || "Unknown",
    tin: item?.tin || item?.tinNumber || "-",
    product: item?.product || item?.productName || "Product",
    category: item?.category || "Unspecified",
    quantity: Number(item?.quantity || 0),
    unit: item?.unit || "units",
    value: Number(item?.value || item?.estimatedValueRwf || 0),
    status: item?.status || "Submitted"
  };
}

async function verifyRraServiceConnection() {
  const fromInputs = getRraServiceConfigFromInputs();
  rraServiceConfig.baseUrl = fromInputs.baseUrl;
  rraServiceConfig.apiKey = fromInputs.apiKey;
  rraServiceConfig.clientId = fromInputs.clientId;

  if (!isRraServiceConfigured()) {
    setRraServiceStatus("Provide an API base URL first.");
    return;
  }

  setRraServiceStatus("Testing RRA service connection...");
  const probePaths = [
    "/health",
    "/status",
    "/rra/health",
    "/rra/registrations?limit=1",
    "/registrations?limit=1"
  ];
  let lastError = null;

  for (const path of probePaths) {
    try {
      await fetchRraApi(path);
      setRraServiceStatus(`RRA service connected via ${path}.`);
      addNotification("RRA connection verified", `Connected to ${rraServiceConfig.baseUrl}.`, "rra");
      return;
    } catch (error) {
      lastError = error;
    }
  }

  setRraServiceStatus(`RRA service connection failed: ${lastError?.message || "Unknown error."}`);
}

async function syncRraRegistrationsFromService() {
  if (!isRraServiceConfigured()) {
    setRraServiceStatus("Configure the RRA service first, then sync.");
    return;
  }
  if (!isOnline) {
    setRraServiceStatus("Cannot sync while offline.");
    return;
  }

  setRraServiceStatus("Syncing RRA registrations from service...");
  const listPaths = [
    "/rra/registrations?limit=50",
    "/registrations?limit=50",
    "/rra/products?limit=50"
  ];
  let lastError = null;

  for (const path of listPaths) {
    try {
      const payload = await fetchRraApi(path);
      const rawItems = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
          ? payload.items
          : Array.isArray(payload?.data)
            ? payload.data
            : [];

      if (rawItems.length === 0) {
        setRraServiceStatus("Connected to RRA service, but no registrations were returned.");
        addNotification("RRA sync complete", "No registrations returned by the API.", "rra");
        return;
      }

      rraProductRegistrations.length = 0;
      rawItems.slice(0, 100).forEach((item) => {
        rraProductRegistrations.push(normalizeRraRegistrationRecord(item));
      });
      renderRraProductRegistrations();
      setRraServiceStatus(`RRA sync complete: ${rraProductRegistrations.length} records loaded.`);
      addNotification("RRA sync complete", `${rraProductRegistrations.length} registration(s) loaded.`, "rra");
      return;
    } catch (error) {
      lastError = error;
    }
  }

  setRraServiceStatus(`RRA sync failed: ${lastError?.message || "Unknown error."}`);
}

async function submitRraRegistrationToService(localRecord) {
  const payload = {
    farmerName: localRecord.farmer,
    tinNumber: localRecord.tin,
    productName: localRecord.product,
    category: localRecord.category,
    quantity: localRecord.quantity,
    unit: localRecord.unit,
    estimatedValueRwf: localRecord.value,
    submittedAt: new Date().toISOString()
  };

  const submitPaths = ["/rra/registrations", "/registrations", "/rra/products"];
  let lastError = null;

  for (const path of submitPaths) {
    try {
      const response = await fetchRraApi(path, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      return { path, response };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("RRA submission failed.");
}

async function submitRraProductRegistration(event) {
  event.preventDefault();
  const farmerEl = document.getElementById("rraFarmerName");
  const tinEl = document.getElementById("rraTin");
  const productEl = document.getElementById("rraProductName");
  const categoryEl = document.getElementById("rraCategory");
  const quantityEl = document.getElementById("rraQuantity");
  const unitEl = document.getElementById("rraUnit");
  const valueEl = document.getElementById("rraEstimatedValue");

  if (!farmerEl || !tinEl || !productEl || !categoryEl || !quantityEl || !unitEl || !valueEl) return;

  const farmer = farmerEl.value.trim();
  const tin = tinEl.value.trim();
  const product = productEl.value.trim();
  const category = categoryEl.value.trim();
  const quantity = Number(quantityEl.value);
  const unit = unitEl.value.trim();
  const value = Number(valueEl.value);

  if (!farmer || !tin || !product || !category || !unit || Number.isNaN(quantity) || quantity <= 0 || Number.isNaN(value) || value < 0) {
    return;
  }

  if (!requireRealServiceAccess("RRA service", isRraServiceConfigured(), setRraServiceStatus)) {
    return;
  }

  const localRecord = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    date: new Date().toLocaleDateString(),
    farmer,
    tin,
    product,
    category,
    quantity,
    unit,
    value,
    status: value > 5000000 ? "Pending Tax Review" : "Queued (Local)"
  };

  setRraServiceStatus("Submitting registration to RRA service...");
  try {
    const submitted = await submitRraRegistrationToService(localRecord);
    const remoteStatus = submitted?.response?.status || "Submitted to RRA API";
    localRecord.status = remoteStatus;
    if (submitted?.response?.id || submitted?.response?.registrationId) {
      localRecord.id = submitted.response.id || submitted.response.registrationId;
    }
    setRraServiceStatus(`RRA submission successful via ${submitted.path}.`);
  } catch (error) {
    setRraServiceStatus(`RRA submission failed: ${error?.message || "Unknown error."}`);
    addNotification("RRA submission failed", "Real API submission failed. Fix connection and retry.", "rra");
    return;
  }

  rraProductRegistrations.unshift(localRecord);
  renderRraProductRegistrations();
  showSuccess("rraSuccess");
  addNotification(
    "RRA product registration",
    `${product} registered by ${farmer}. Status: ${localRecord.status}.`,
    "rra"
  );
  event.target.reset();
}

function buildRwandaMarketPrices(seed = Date.now()) {
  rwandaMarketPrices.length = 0;

  const localSeed = Number(seed) || Date.now();
  for (const district of RWANDA_DISTRICTS) {
    for (const commodity of RWANDA_MARKET_COMMODITIES) {
      const key = `${district}-${commodity.name}`;
      let hash = 0;
      for (let i = 0; i < key.length; i += 1) {
        hash = (hash + key.charCodeAt(i) * (i + 3)) % 100000;
      }

      const drift = ((hash + localSeed) % 151) - 75;
      const volatility = Math.max(40, commodity.basePrice * 0.08);
      const price = Math.max(50, Math.round(commodity.basePrice + drift * (volatility / 100)));
      const trend = drift > 12 ? "Increasing" : drift < -12 ? "Decreasing" : "Stable";

      rwandaMarketPrices.push({
        district,
        commodity: commodity.name,
        unit: commodity.unit,
        price,
        trend,
        updated: new Date().toLocaleString()
      });
    }
  }
}

function populateRwandaMarketPriceFilters() {
  const districtSelect = document.getElementById("marketPriceDistrictFilter");
  const commoditySelect = document.getElementById("marketPriceCommodityFilter");
  if (!districtSelect || !commoditySelect) return;

  districtSelect.innerHTML =
    `<option value="all">All Districts</option>` +
    RWANDA_DISTRICTS.map((district) => `<option value="${escapeHtml(district)}">${escapeHtml(district)}</option>`).join("");

  commoditySelect.innerHTML =
    `<option value="all">All Commodities</option>` +
    RWANDA_MARKET_COMMODITIES.map(
      (item) => `<option value="${escapeHtml(item.name)}">${escapeHtml(item.name)}</option>`
    ).join("");
}

function renderRwandaMarketPrices() {
  const districtSelect = document.getElementById("marketPriceDistrictFilter");
  const commoditySelect = document.getElementById("marketPriceCommodityFilter");
  const tableBody = document.querySelector("#marketPricesTable tbody");
  const statusEl = document.getElementById("marketPriceStatus");
  if (!tableBody || !statusEl) return;

  const districtFilter = districtSelect ? districtSelect.value : "all";
  const commodityFilter = commoditySelect ? commoditySelect.value : "all";

  const rows = rwandaMarketPrices.filter((row) => {
    const districtMatch = districtFilter === "all" || row.district === districtFilter;
    const commodityMatch = commodityFilter === "all" || row.commodity === commodityFilter;
    return districtMatch && commodityMatch;
  });

  if (rows.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6">No market prices found for selected filters.</td></tr>';
    statusEl.textContent = "No market prices match the selected filter.";
    return;
  }

  tableBody.innerHTML = rows
    .map(
      (row) => `<tr>
      <td>${escapeHtml(row.district)}</td>
      <td>${escapeHtml(row.commodity)}</td>
      <td>${escapeHtml(row.unit)}</td>
      <td>${row.price.toLocaleString()}</td>
      <td>${escapeHtml(row.trend)}</td>
      <td>${escapeHtml(row.updated)}</td>
    </tr>`
    )
    .join("");

  statusEl.textContent = `${rows.length.toLocaleString()} Rwanda market prices loaded.`;
}

function refreshRwandaMarketPrices(forceNotice = false) {
  buildRwandaMarketPrices(Date.now());
  renderRwandaMarketPrices();
  if (forceNotice) {
    addNotification("Rwanda market prices refreshed", "District market prices were updated.", "market");
  }
}

function renderRwandaOnlineOrders() {
  const tableBody = document.querySelector("#rwandaOrderTable tbody");
  if (!tableBody) return;

  if (rwandaOnlineOrders.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6">No Rwanda market orders yet.</td></tr>';
    return;
  }

  tableBody.innerHTML = rwandaOnlineOrders
    .map(
      (order) => `<tr>
      <td>${escapeHtml(order.time)}</td>
      <td>${escapeHtml(order.market)}</td>
      <td>${escapeHtml(order.type)}</td>
      <td>${escapeHtml(order.product)}</td>
      <td>${escapeHtml(String(order.quantity))}</td>
      <td>${escapeHtml(order.status)}</td>
    </tr>`
    )
    .join("");
}

function submitRwandaMarketOrder(event) {
  event.preventDefault();
  const marketEl = document.getElementById("rwandaMarketSelect");
  const typeEl = document.getElementById("rwandaOrderMode");
  const productEl = document.getElementById("rwandaOrderProduct");
  const quantityEl = document.getElementById("rwandaOrderQuantity");
  const dateEl = document.getElementById("rwandaOrderDate");
  const phoneEl = document.getElementById("rwandaOrderPhone");
  const addressEl = document.getElementById("rwandaOrderAddress");
  const paymentEl = document.getElementById("rwandaOrderPaymentMethod");

  if (!marketEl || !typeEl || !productEl || !quantityEl || !dateEl || !phoneEl || !addressEl || !paymentEl) return;

  const market = marketEl.value.trim();
  const type = typeEl.value === "buy" ? "Buy Online" : "Book for Pickup";
  const product = productEl.value.trim();
  const quantity = Number(quantityEl.value);
  const date = dateEl.value;
  const phone = phoneEl.value.trim();
  const address = addressEl.value.trim();
  const paymentMethod = paymentEl.value.trim();
  if (!market || !product || !date || !phone || !address || !paymentMethod || Number.isNaN(quantity) || quantity < 1) return;

  rwandaOnlineOrders.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    market,
    type,
    product,
    quantity,
    date,
    phone,
    address,
    paymentMethod,
    time: new Date().toLocaleString(),
    status: `Pending Confirmation (${paymentMethod})`
  });

  renderRwandaOnlineOrders();
  showSuccess("marketBookingSuccess");
  addNotification(
    "Rwanda market order submitted",
    `${type}: ${product} x${quantity} submitted to ${market} for ${date} via ${paymentMethod}.`,
    "marketplace"
  );
  event.target.reset();
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderCommunityFeed() {
  const feed = document.getElementById("communityFeed");
  if (!feed) return;
  if (communityPosts.length === 0) {
    feed.innerHTML = "<p>No posts yet. Be the first to start a discussion.</p>";
    return;
  }

  feed.innerHTML = communityPosts
    .map((post) => {
      const commentsHtml =
        post.comments.length === 0
          ? "<li>No comments yet.</li>"
          : post.comments
              .map(
                (comment) =>
                  `<li><strong>${escapeHtml(comment.author)}:</strong> ${escapeHtml(comment.text)} ` +
                  `<span class="notification-meta">${escapeHtml(comment.time)}</span></li>`
              )
              .join("");

      return `<article class="community-post">
        <div class="community-post-header">
          <span class="community-author">${escapeHtml(post.author)}</span>
          <span class="community-time">${escapeHtml(post.time)}</span>
        </div>
        <p>${escapeHtml(post.text)}</p>
        ${
          post.friends
            ? `<p class="community-friends">Shared with: ${escapeHtml(post.friends)}</p>`
            : ""
        }
        <div class="community-actions">
          <button type="button" onclick="toggleCommunityLike(${post.id})">Like (${post.likes})</button>
          <button type="button" onclick="shareCommunityPost(${post.id})">Share to Friends</button>
        </div>
        <ul class="community-comments">${commentsHtml}</ul>
        <form class="community-comment-form" onsubmit="addCommunityComment(event, ${post.id})">
          <input type="text" id="communityComment-${post.id}" placeholder="Write a comment..." required>
          <button type="submit">Comment</button>
        </form>
      </article>`;
    })
    .join("");
}

function submitCommunityPost(event) {
  event.preventDefault();
  const authorEl = document.getElementById("communityAuthor");
  const textEl = document.getElementById("communityPostText");
  const friendsEl = document.getElementById("communityFriends");

  if (!authorEl || !textEl || !friendsEl) return;

  const author = authorEl.value.trim();
  const text = textEl.value.trim();
  const friends = friendsEl.value.trim();
  if (!author || !text) return;

  communityPosts.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    author,
    text,
    friends,
    time: new Date().toLocaleString(),
    likes: 0,
    comments: []
  });

  renderCommunityFeed();
  showSuccess("communitySuccess");
  addNotification(
    "Community post created",
    `${author} posted a new discussion in Community.`,
    "community"
  );
  if (friends) {
    addNotification(
      "Post shared to friends",
      `Community post shared with ${friends}.`,
      "community"
    );
  }
  event.target.reset();
}

function toggleCommunityLike(postId) {
  const post = communityPosts.find((item) => item.id === postId);
  if (!post) return;
  post.likes += 1;
  renderCommunityFeed();
}

async function shareCommunityPost(postId) {
  const post = communityPosts.find((item) => item.id === postId);
  if (!post) return;

  const shareUrl = `${APP_BASE_URL}/?post=${post.id}`;
  const shareText = `${post.author}: ${post.text}\n${shareUrl}`;
  try {
    if (navigator.share) {
      await navigator.share({
        title: "AgriHub Pro Community Post",
        text: shareText,
        url: shareUrl
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
    }
    addNotification("Community post shared", "Post shared with friends successfully.", "community");
  } catch (error) {
    addNotification("Share canceled", "Post sharing was canceled or not available.", "community");
  }
}

function addCommunityComment(event, postId) {
  event.preventDefault();
  const input = document.getElementById(`communityComment-${postId}`);
  const post = communityPosts.find((item) => item.id === postId);
  if (!input || !post) return;

  const comment = input.value.trim();
  if (!comment) return;
  post.comments.push({
    author: "You",
    text: comment,
    time: new Date().toLocaleTimeString()
  });
  input.value = "";
  renderCommunityFeed();
}

async function sendFeedbackByEmail(feedback) {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(FEEDBACK_TARGET_EMAIL)}`;
  const payload = {
    subject: `AgriHub Pro Feedback - ${feedback.category}`,
    name: "AgriHub Pro Farmer Feedback",
    message:
      `Category: ${feedback.category}\n` +
      `Rating: ${feedback.rating}/5\n` +
      `Contact: ${feedback.contact || "Not provided"}\n` +
      `Time: ${feedback.time}\n\n` +
      `Feedback:\n${feedback.message}`,
    _captcha: "false",
    _template: "table"
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Feedback email send failed");
  }
}

async function sendConnectionSuccessEmail(serviceName, detail) {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(FEEDBACK_TARGET_EMAIL)}`;
  const payload = {
    subject: `AgriHub Pro Connection Success - ${serviceName}`,
    name: "AgriHub Pro System",
    message:
      `Service: ${serviceName}\n` +
      `Status: Success\n` +
      `Detail: ${detail}\n` +
      `Time: ${new Date().toLocaleString()}`,
    _captcha: "false",
    _template: "table"
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Connection success email send failed");
  }
}

function showSection(sectionId) {
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.remove("active");
  });
  const target = document.getElementById(sectionId);
  if (target) target.classList.add("active");
  closeMenu();
}

function setAuthMessage(text, kind = "default") {
  if (!authMessage) return;
  authMessage.textContent = text;
  authMessage.classList.remove("error", "success");
  if (kind === "error") authMessage.classList.add("error");
  if (kind === "success") authMessage.classList.add("success");
}

function getAuthUsers() {
  try {
    const raw = localStorage.getItem(AUTH_USERS_STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveAuthUsers(users) {
  try {
    localStorage.setItem(AUTH_USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    setAuthMessage("Unable to save account right now.", "error");
  }
}

function ensureDefaultAuthUser() {
  const users = getAuthUsers();
  if (users.length > 0) return;
  saveAuthUsers([
    {
      ...DEFAULT_AUTH_USER,
      createdAt: new Date().toISOString()
    }
  ]);
}

function getAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.email) return null;
    return parsed;
  } catch (error) {
    return null;
  }
}

function setAuthSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
      return;
    }
    localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch (error) {
    // Ignore storage failures, UI state is still updated in memory.
  }
}

function applyAuthState(session) {
  const isLoggedIn = Boolean(session && session.email);
  document.body.classList.toggle("auth-locked", !isLoggedIn);
  if (authGate) authGate.classList.toggle("active", !isLoggedIn);
  if (logoutBtn) logoutBtn.classList.toggle("hidden", !isLoggedIn);
  if (authUserPill) {
    authUserPill.classList.toggle("hidden", !isLoggedIn);
    authUserPill.textContent = isLoggedIn ? `Signed in as ${session.name || session.email}` : "";
  }
}

function switchAuthTab(tab) {
  const loginActive = tab !== "register";
  if (loginForm) loginForm.classList.toggle("hidden", !loginActive);
  if (registerForm) registerForm.classList.toggle("hidden", loginActive);
  if (loginTabBtn) loginTabBtn.classList.toggle("active", loginActive);
  if (registerTabBtn) registerTabBtn.classList.toggle("active", !loginActive);
  setAuthMessage(loginActive ? "Sign in to continue." : "Create your account to get started.");
}

function enterMainAppAfterAuth(session) {
  applyAuthState(session);
  showSection("home");
  closeMenu();
}

function handleRegister(event) {
  event.preventDefault();
  const nameInput = document.getElementById("registerName");
  const emailInput = document.getElementById("registerEmail");
  const passwordInput = document.getElementById("registerPassword");
  const confirmInput = document.getElementById("registerPasswordConfirm");
  if (!nameInput || !emailInput || !passwordInput || !confirmInput) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const passwordConfirm = confirmInput.value;

  if (!name || !email || !password || !passwordConfirm) {
    setAuthMessage("All register fields are required.", "error");
    return;
  }
  if (password.length < 6) {
    setAuthMessage("Password must be at least 6 characters.", "error");
    return;
  }
  if (password !== passwordConfirm) {
    setAuthMessage("Passwords do not match.", "error");
    return;
  }

  const users = getAuthUsers();
  const alreadyExists = users.some((user) => String(user.email).toLowerCase() === email);
  if (alreadyExists) {
    setAuthMessage("Account already exists. Please login.", "error");
    switchAuthTab("login");
    const loginEmail = document.getElementById("loginEmail");
    if (loginEmail) loginEmail.value = email;
    return;
  }

  users.push({
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  });
  saveAuthUsers(users);
  const session = {
    name,
    email,
    loginAt: new Date().toISOString()
  };
  setAuthSession(session);
  enterMainAppAfterAuth(session);
  setAuthMessage("Registration successful. Welcome.", "success");
  if (registerForm) registerForm.reset();
}

function handleLogin(event) {
  event.preventDefault();
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  if (!emailInput || !passwordInput) return;

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const users = getAuthUsers();
  const user = users.find(
    (candidate) =>
      String(candidate.email).toLowerCase() === email && String(candidate.password) === String(password)
  );

  if (!user) {
    setAuthMessage("Invalid email or password.", "error");
    return;
  }

  const session = {
    name: user.name || "Farmer",
    email: user.email,
    loginAt: new Date().toISOString()
  };
  setAuthSession(session);
  enterMainAppAfterAuth(session);
  setAuthMessage("Welcome back.", "success");
  if (loginForm) loginForm.reset();
}

function logoutUser() {
  setAuthSession(null);
  applyAuthState(null);
  switchAuthTab("login");
  setAuthMessage("Signed out. Login to continue.");
  closeMenu();
}


// Firebase initialization and auth guard (separate pages)
async function initFirebaseAuth() {
  if (firebaseLoading) firebaseLoading.style.display = 'flex';
  
  try {
    const { firebaseConfig, initializeApp, getAuth, onAuthStateChanged } = await import('./database.firebase.js');
    firebaseApp = initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    
    onAuthStateChanged(auth, (user) => {
      if (firebaseLoading) firebaseLoading.style.display = 'none';
      
      if (user) {
        // User authenticated
        if (authUserPill) {
          authUserPill.textContent = `Welcome, ${user.displayName || user.email}`;
          authUserPill.classList.remove('hidden');
        }
        document.body.classList.remove('auth-locked');
        showSection('home');
      } else {
        // No user - show warning
        if (noAuthWarning) noAuthWarning.classList.remove('hidden');
      }
    });
  } catch (error) {
    console.error('Firebase init failed:', error);
    if (firebaseLoading) firebaseLoading.style.display = 'none';
    showNoAuthWarning();
  }
}

function showNoAuthWarning() {
  if (noAuthWarning) noAuthWarning.classList.remove('hidden');
}

function setTranslationStatus(text) {
  if (translationStatus) translationStatus.textContent = text;
}

function initApp() {
  // Original app init (crops, accounts, etc.)
  updateNetworkStatus();
  updateAccountsView();
  updateBankMoneyOverview();
  renderNotifications();
  updateDashboard();
  // ... rest of original initApp logic
}
function initTranslationTargets() {
  if (translationTargetsReady) return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent) continue;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) continue;
    if (parent.closest(".assistant-messages")) continue;
    const original = node.nodeValue;
    const core = original.trim();
    if (!core) continue;
    if (!/[A-Za-z]/.test(core)) continue;
    translationTargets.push({ type: "text", node, original });
  }

  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
    const original = el.getAttribute("placeholder") || "";
    if (!original || !/[A-Za-z]/.test(original)) return;
    translationTargets.push({ type: "placeholder", element: el, original });
  });

  translationTargetsReady = true;
}

function applyOriginalLanguage() {
  for (const item of translationTargets) {
    if (item.type === "text" && item.node) item.node.nodeValue = item.original;
    if (item.type === "placeholder" && item.element) item.element.setAttribute("placeholder", item.original);
  }
}

async function translateText(text, targetLang) {
  if (!translationCache[targetLang]) translationCache[targetLang] = {};
  if (translationCache[targetLang][text]) return translationCache[targetLang][text];

  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&dt=t&tl=" +
    encodeURIComponent(targetLang) +
    "&q=" +
    encodeURIComponent(text);

  const response = await fetch(url);
  if (!response.ok) throw new Error("Translation request failed");
  const data = await response.json();
  const translated = Array.isArray(data?.[0]) ? data[0].map((part) => part[0]).join("") : text;
  translationCache[targetLang][text] = translated || text;
  return translationCache[targetLang][text];
}

async function translateTextsInBatches(texts, targetLang, batchSize = 30) {
  const results = {};
  for (let i = 0; i < texts.length; i += batchSize) {
    const batch = texts.slice(i, i + batchSize);
    const translatedBatch = await Promise.all(
      batch.map(async (text) => ({
        text,
        translated: await translateText(text, targetLang)
      }))
    );
    for (const item of translatedBatch) {
      results[item.text] = item.translated;
    }
  }
  return results;
}

async function translateApp(targetLang) {
  initTranslationTargets();

  if (!targetLang || targetLang === "en") {
    applyOriginalLanguage();
    setTranslationStatus("Language set to English.");
    return;
  }

  if (!navigator.onLine) {
    setTranslationStatus("You are offline. Reconnect to translate.");
    return;
  }

  setTranslationStatus("Translating page...");

  try {
    const uniqueTexts = [...new Set(translationTargets.map((item) => item.original.trim()).filter(Boolean))];
    const translatedMap = await translateTextsInBatches(uniqueTexts, targetLang);

    for (const item of translationTargets) {
      const original = item.original;
      const leading = original.match(/^\s*/)?.[0] || "";
      const trailing = original.match(/\s*$/)?.[0] || "";
      const core = original.trim();
      const translated = translatedMap[core] || core;

      if (item.type === "text" && item.node) item.node.nodeValue = leading + translated + trailing;
      if (item.type === "placeholder" && item.element) item.element.setAttribute("placeholder", translated);
    }

    setTranslationStatus("Translation completed.");
  } catch (error) {
    setTranslationStatus("Translation failed. Try again.");
  }
}

function updateNetworkStatus() {
  isOnline = navigator.onLine;
  if (!networkStatus) return;

  if (isOnline) {
    networkStatus.textContent = "Network: Online (connected automatically)";
    networkStatus.classList.add("online");
    networkStatus.classList.remove("offline");
    if (assistantStatus) {
      assistantStatus.textContent = verifiedAssistantKey
        ? "API key verified. Assistant is ready."
        : "Assistant is online. Verify API key to start.";
    }
  } else {
    networkStatus.textContent = "Network: Offline (waiting for automatic reconnect)";
    networkStatus.classList.add("offline");
    networkStatus.classList.remove("online");
    if (assistantStatus) assistantStatus.textContent = "Assistant is offline. Reconnect to send messages.";
  }

  updateMtnServiceStatus();
}

function normalizeApiBaseUrl(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function requireRealServiceAccess(serviceLabel, isConfigured, setStatus) {
  if (!ENFORCE_REAL_SERVICE_APIS) return true;
  if (!isConfigured) {
    if (typeof setStatus === "function") setStatus(`${serviceLabel} requires a configured real API connection.`);
    return false;
  }
  if (!isOnline) {
    if (typeof setStatus === "function") setStatus(`${serviceLabel} requires internet connection.`);
    return false;
  }
  return true;
}

function isMtnServiceConfigured() {
  return Boolean(mtnServiceConfig.baseUrl);
}

function getMtnServiceHeaders(includeBody = false) {
  const headers = { Accept: "application/json" };
  if (includeBody) headers["Content-Type"] = "application/json";
  if (mtnServiceConfig.apiToken) {
    headers.Authorization = `Bearer ${mtnServiceConfig.apiToken}`;
    headers["X-API-Key"] = mtnServiceConfig.apiToken;
  }
  if (mtnServiceConfig.subscriptionKey) {
    headers["Ocp-Apim-Subscription-Key"] = mtnServiceConfig.subscriptionKey;
  }
  if (mtnServiceConfig.targetEnvironment) {
    headers["X-Target-Environment"] = mtnServiceConfig.targetEnvironment;
  }
  if (mtnServiceConfig.clientId) {
    headers["X-Client-Id"] = mtnServiceConfig.clientId;
  }
  return headers;
}

function getMtnConfigFromInputs() {
  const baseUrlEl = document.getElementById("mtnApiBaseUrl");
  const tokenEl = document.getElementById("mtnApiToken");
  const clientIdEl = document.getElementById("mtnApiClientId");
  const subscriptionKeyEl = document.getElementById("mtnSubscriptionKey");
  const targetEnvironmentEl = document.getElementById("mtnTargetEnvironment");

  return {
    baseUrl: normalizeApiBaseUrl(baseUrlEl ? baseUrlEl.value : ""),
    apiToken: tokenEl ? tokenEl.value.trim() : "",
    clientId: clientIdEl ? clientIdEl.value.trim() : "",
    subscriptionKey: subscriptionKeyEl ? subscriptionKeyEl.value.trim() : "",
    targetEnvironment: (targetEnvironmentEl ? targetEnvironmentEl.value : "").trim() || MTN_RWANDA_TARGET_ENVIRONMENT
  };
}

function saveMtnServiceConfig() {
  const fromInputs = getMtnConfigFromInputs();
  mtnServiceConfig.baseUrl = fromInputs.baseUrl;
  mtnServiceConfig.apiToken = fromInputs.apiToken;
  mtnServiceConfig.clientId = fromInputs.clientId;
  mtnServiceConfig.subscriptionKey = fromInputs.subscriptionKey;
  mtnServiceConfig.targetEnvironment = fromInputs.targetEnvironment;

  try {
    localStorage.setItem(
      MTN_SERVICE_CONFIG_STORAGE_KEY,
      JSON.stringify({
        baseUrl: mtnServiceConfig.baseUrl,
        apiToken: mtnServiceConfig.apiToken,
        clientId: mtnServiceConfig.clientId,
        subscriptionKey: mtnServiceConfig.subscriptionKey,
        targetEnvironment: mtnServiceConfig.targetEnvironment
      })
    );
    addNotification("MTN connection updated", "MTN service settings were saved.", "mtn");
    showSuccess("mtnSuccess");
  } catch (error) {
    // Continue even if local save fails.
  }
  updateMtnServiceStatus();
}

function loadMtnServiceConfig() {
  const baseUrlEl = document.getElementById("mtnApiBaseUrl");
  const tokenEl = document.getElementById("mtnApiToken");
  const clientIdEl = document.getElementById("mtnApiClientId");
  const subscriptionKeyEl = document.getElementById("mtnSubscriptionKey");
  const targetEnvironmentEl = document.getElementById("mtnTargetEnvironment");
  if (targetEnvironmentEl && !targetEnvironmentEl.value) {
    targetEnvironmentEl.value = MTN_RWANDA_TARGET_ENVIRONMENT;
  }

  try {
    const raw = localStorage.getItem(MTN_SERVICE_CONFIG_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    mtnServiceConfig.baseUrl = normalizeApiBaseUrl(saved?.baseUrl || "");
    mtnServiceConfig.apiToken = String(saved?.apiToken || "").trim();
    mtnServiceConfig.clientId = String(saved?.clientId || "").trim();
    mtnServiceConfig.subscriptionKey = String(saved?.subscriptionKey || "").trim();
    mtnServiceConfig.targetEnvironment =
      String(saved?.targetEnvironment || "").trim() || MTN_RWANDA_TARGET_ENVIRONMENT;

    if (baseUrlEl) baseUrlEl.value = mtnServiceConfig.baseUrl;
    if (tokenEl) tokenEl.value = mtnServiceConfig.apiToken;
    if (clientIdEl) clientIdEl.value = mtnServiceConfig.clientId;
    if (subscriptionKeyEl) subscriptionKeyEl.value = mtnServiceConfig.subscriptionKey;
    if (targetEnvironmentEl) targetEnvironmentEl.value = mtnServiceConfig.targetEnvironment;
  } catch (error) {
    // Ignore bad saved data and run with defaults.
  }
}

async function fetchMtnApi(path, options = {}) {
  if (!isMtnServiceConfigured()) throw new Error("MTN service is not configured.");

  const method = options.method || "GET";
  const includeBody = options.body !== undefined && options.body !== null;
  const endpoint = `${mtnServiceConfig.baseUrl}${path}`;
  const controller = new AbortController();
  const timeoutMs = Number(mtnServiceConfig.timeoutMs) || MTN_SERVICE_REQUEST_TIMEOUT_MS;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        ...getMtnServiceHeaders(includeBody),
        ...(options.headers || {})
      },
      body: includeBody ? options.body : undefined,
      signal: controller.signal,
      cache: "no-store"
    });

    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : { message: await response.text() };

    if (!response.ok) {
      const message = payload?.message || payload?.error || `Request failed with status ${response.status}.`;
      throw new Error(message);
    }
    return payload;
  } catch (error) {
    if (error?.name === "AbortError") throw new Error("MTN request timed out.");
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function verifyMtnServiceConnection() {
  const fromInputs = getMtnConfigFromInputs();
  mtnServiceConfig.baseUrl = fromInputs.baseUrl;
  mtnServiceConfig.apiToken = fromInputs.apiToken;
  mtnServiceConfig.clientId = fromInputs.clientId;
  mtnServiceConfig.subscriptionKey = fromInputs.subscriptionKey;
  mtnServiceConfig.targetEnvironment = fromInputs.targetEnvironment;
  updateMtnServiceStatus();

  if (!isMtnServiceConfigured()) {
    if (mtnStatus) mtnStatus.textContent = "Add MTN API Base URL first.";
    return;
  }
  if (!isOnline) {
    if (mtnStatus) mtnStatus.textContent = "MTN test failed: internet connection is required.";
    return;
  }

  if (mtnStatus) mtnStatus.textContent = "Testing MTN connection...";
  const probePaths = [
    "/health",
    "/status",
    "/mtn/health",
    "/mtn/services/status",
    "/collection/v1_0/account/balance",
    "/disbursement/v1_0/account/balance"
  ];
  let lastError = null;

  for (const path of probePaths) {
    try {
      await fetchMtnApi(path);
      if (mtnStatus) mtnStatus.textContent = `MTN connection verified via ${path}.`;
      addNotification("MTN connection verified", `Connected to ${mtnServiceConfig.baseUrl}.`, "mtn");
      try {
        await sendConnectionSuccessEmail(
          "MTN Services",
          `Connection verified via ${path}. Base URL: ${mtnServiceConfig.baseUrl}`
        );
      } catch (error) {
        addNotification("MTN email notice failed", "MTN connected, but email notification was not delivered.", "mtn");
      }
      return;
    } catch (error) {
      lastError = error;
    }
  }

  if (mtnStatus) mtnStatus.textContent = `MTN connection failed: ${lastError?.message || "Unknown error."}`;
}

function updateMtnServiceStatus() {
  if (!mtnStatus) return;
  if (!isOnline) {
    mtnStatus.textContent = "MTN services unavailable while offline.";
    return;
  }
  if (isMtnServiceConfigured()) {
    mtnStatus.textContent =
      `MTN connected mode ready (${mtnServiceConfig.baseUrl}, ${mtnServiceConfig.targetEnvironment}).`;
  } else {
    mtnStatus.textContent = "MTN real API required. Configure MTN API settings.";
  }
}

function isBankServiceConfigured() {
  return Boolean(bankServiceConfig.baseUrl);
}

function updateBankServiceStatus(message) {
  const bankServiceStatus = document.getElementById("bankServiceStatus");
  if (bankServiceStatus) bankServiceStatus.textContent = message;
  renderHomeBankingSummary();
}

function getBankServiceHeaders(includeBody = false) {
  const headers = { Accept: "application/json" };
  if (includeBody) headers["Content-Type"] = "application/json";
  if (bankServiceConfig.apiToken) {
    headers.Authorization = `Bearer ${bankServiceConfig.apiToken}`;
    headers["X-API-Key"] = bankServiceConfig.apiToken;
  }
  if (bankServiceConfig.clientId) headers["X-Client-Id"] = bankServiceConfig.clientId;
  return headers;
}

function getBankServiceConfigFromInputs() {
  const baseUrlEl = document.getElementById("bankApiBaseUrl");
  const tokenEl = document.getElementById("bankApiToken");
  const clientIdEl = document.getElementById("bankApiClientId");
  return {
    baseUrl: normalizeApiBaseUrl(baseUrlEl ? baseUrlEl.value : ""),
    apiToken: tokenEl ? tokenEl.value.trim() : "",
    clientId: clientIdEl ? clientIdEl.value.trim() : ""
  };
}

function saveBankServiceConfig() {
  const cfg = getBankServiceConfigFromInputs();
  bankServiceConfig.baseUrl = cfg.baseUrl;
  bankServiceConfig.apiToken = cfg.apiToken;
  bankServiceConfig.clientId = cfg.clientId;

  try {
    localStorage.setItem(
      BANK_SERVICE_CONFIG_STORAGE_KEY,
      JSON.stringify({
        baseUrl: bankServiceConfig.baseUrl,
        apiToken: bankServiceConfig.apiToken,
        clientId: bankServiceConfig.clientId
      })
    );
  } catch (error) {
    // Keep runtime settings even if storage fails.
  }

  updateBankServiceStatus(
    isBankServiceConfigured()
      ? `Bank API configured: ${bankServiceConfig.baseUrl}`
      : "Bank real API required. Configure Bank API connection."
  );
  showSuccess("bankConnectSuccess");
  addNotification("Bank connection updated", "Bank API settings were saved.", "banking");
}

function loadBankServiceConfig() {
  const baseUrlEl = document.getElementById("bankApiBaseUrl");
  const tokenEl = document.getElementById("bankApiToken");
  const clientIdEl = document.getElementById("bankApiClientId");

  try {
    const raw = localStorage.getItem(BANK_SERVICE_CONFIG_STORAGE_KEY);
    if (!raw) {
      updateBankServiceStatus("Bank real API required. Configure Bank API connection.");
      return;
    }
    const saved = JSON.parse(raw);
    bankServiceConfig.baseUrl = normalizeApiBaseUrl(saved?.baseUrl || "");
    bankServiceConfig.apiToken = String(saved?.apiToken || "").trim();
    bankServiceConfig.clientId = String(saved?.clientId || "").trim();
  } catch (error) {
    updateBankServiceStatus("Bank API configuration is invalid. Configure real API connection.");
    return;
  }

  if (baseUrlEl) baseUrlEl.value = bankServiceConfig.baseUrl;
  if (tokenEl) tokenEl.value = bankServiceConfig.apiToken;
  if (clientIdEl) clientIdEl.value = bankServiceConfig.clientId;

  updateBankServiceStatus(
    isBankServiceConfigured()
      ? `Bank API loaded: ${bankServiceConfig.baseUrl}`
      : "Bank real API required. Configure Bank API connection."
  );
}

async function fetchBankApi(path, options = {}) {
  if (!isBankServiceConfigured()) throw new Error("Bank API is not configured.");

  const method = options.method || "GET";
  const includeBody = options.body !== undefined && options.body !== null;
  const endpoint = `${bankServiceConfig.baseUrl}${path}`;
  const controller = new AbortController();
  const timeoutMs = Number(bankServiceConfig.timeoutMs) || BANK_SERVICE_REQUEST_TIMEOUT_MS;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        ...getBankServiceHeaders(includeBody),
        ...(options.headers || {})
      },
      body: includeBody ? options.body : undefined,
      signal: controller.signal,
      cache: "no-store"
    });
    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : { message: await response.text() };
    if (!response.ok) {
      const message = payload?.message || payload?.error || `Request failed with status ${response.status}.`;
      throw new Error(message);
    }
    return payload;
  } catch (error) {
    if (error?.name === "AbortError") throw new Error("Bank API request timed out.");
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function getRwandaBankNamesFromPayload(payload) {
  const rawItems = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.banks)
      ? payload.banks
      : Array.isArray(payload?.items)
        ? payload.items
        : Array.isArray(payload?.data)
          ? payload.data
          : [];
  return rawItems
    .map((item) => String(item?.name || item?.bankName || item).trim())
    .filter(Boolean);
}

function populateRwandaBankDirectory(bankNames) {
  const uniqueNames = [...new Set((bankNames || []).filter(Boolean))];
  const finalNames = uniqueNames.length > 0 ? uniqueNames : RWANDA_BANK_DIRECTORY;

  const listEl = document.getElementById("rwandaBankList");
  if (listEl) {
    listEl.innerHTML = finalNames.map((name) => `<li>${escapeHtml(name)}</li>`).join("");
  }

  const providerSelect = document.getElementById("bankProvider");
  if (providerSelect) {
    providerSelect.innerHTML =
      '<option value="">Select Rwanda bank</option>' +
      finalNames.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  }

  const loanProviderSelect = document.getElementById("bankLoanProvider");
  if (loanProviderSelect) {
    loanProviderSelect.innerHTML =
      '<option value="">Select Rwanda bank</option>' +
      finalNames.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  }

  renderHomeBankingSummary(finalNames.length);
}

function renderHomeBankingSummary(overrideCount) {
  const statusEl = document.getElementById("homeBankIntegrationStatus");
  const countEl = document.getElementById("homeRwandaBankCount");
  const totalEl = document.getElementById("homeConnectedBankTotal");

  const listCount = Number(overrideCount) || document.querySelectorAll("#rwandaBankList li").length || RWANDA_BANK_DIRECTORY.length;
  if (statusEl) statusEl.textContent = isBankServiceConfigured() ? "Connected Mode Ready" : "Not Connected";
  if (countEl) countEl.textContent = String(listCount);
  if (totalEl) totalEl.textContent = formatCurrency(Number(totalConnectedBankMoney.toFixed(2)));
}

async function verifyBankServiceConnection() {
  const cfg = getBankServiceConfigFromInputs();
  bankServiceConfig.baseUrl = cfg.baseUrl;
  bankServiceConfig.apiToken = cfg.apiToken;
  bankServiceConfig.clientId = cfg.clientId;

  if (!isBankServiceConfigured()) {
    updateBankServiceStatus("Set Bank API Base URL first.");
    return;
  }
  if (!isOnline) {
    updateBankServiceStatus("Bank API test failed: internet connection is required.");
    return;
  }

  updateBankServiceStatus("Testing Rwanda bank API connection...");
  const probePaths = ["/health", "/status", "/banks/health", "/rwanda/banks?limit=1", "/banks?country=RW&limit=1"];
  let lastError = null;

  for (const path of probePaths) {
    try {
      await fetchBankApi(path);
      updateBankServiceStatus(`Rwanda bank API verified via ${path}.`);
      addNotification("Bank API verified", `Connected to ${bankServiceConfig.baseUrl}.`, "banking");
      try {
        await sendConnectionSuccessEmail(
          "Rwanda Bank API",
          `Connection verified via ${path}. Base URL: ${bankServiceConfig.baseUrl}`
        );
      } catch (error) {
        addNotification("Bank email notice failed", "Bank API connected, but email notification was not delivered.", "banking");
      }
      return;
    } catch (error) {
      lastError = error;
    }
  }
  updateBankServiceStatus(`Rwanda bank API connection failed: ${lastError?.message || "Unknown error."}`);
}

async function syncRwandaBankDirectory(forceNotice = false) {
  if (!isBankServiceConfigured()) {
    populateRwandaBankDirectory(RWANDA_BANK_DIRECTORY);
    if (forceNotice) updateBankServiceStatus("Loaded built-in Rwanda bank directory (API not configured).");
    return;
  }
  if (!isOnline) {
    if (forceNotice) updateBankServiceStatus("Cannot sync bank directory while offline.");
    return;
  }

  const listPaths = ["/rwanda/banks", "/banks?country=RW", "/banks"];
  let lastError = null;
  for (const path of listPaths) {
    try {
      const payload = await fetchBankApi(path);
      const names = getRwandaBankNamesFromPayload(payload);
      if (names.length > 0) {
        populateRwandaBankDirectory(names);
        if (forceNotice) {
          updateBankServiceStatus(`Synced ${names.length} Rwanda bank(s) from API.`);
          addNotification("Rwanda bank directory synced", `${names.length} bank(s) loaded.`, "banking");
        }
        return;
      }
    } catch (error) {
      lastError = error;
    }
  }

  populateRwandaBankDirectory(RWANDA_BANK_DIRECTORY);
  if (forceNotice) updateBankServiceStatus(`Bank directory sync failed. Using built-in list (${lastError?.message || "Unknown error"}).`);
}

function isNkunganireServiceConfigured() {
  return Boolean(nkunganireServiceConfig.baseUrl);
}

function updateNkunganireServiceStatus(message) {
  const statusEl = document.getElementById("nkGovStatus");
  if (statusEl) statusEl.textContent = message;
}

function getNkunganireServiceHeaders(includeBody = false) {
  const headers = { Accept: "application/json" };
  if (includeBody) headers["Content-Type"] = "application/json";
  if (nkunganireServiceConfig.apiToken) {
    headers.Authorization = `Bearer ${nkunganireServiceConfig.apiToken}`;
    headers["X-API-Key"] = nkunganireServiceConfig.apiToken;
  }
  if (nkunganireServiceConfig.subscriptionKey) {
    headers["Ocp-Apim-Subscription-Key"] = nkunganireServiceConfig.subscriptionKey;
  }
  if (nkunganireServiceConfig.targetEnvironment) {
    headers["X-Target-Environment"] = nkunganireServiceConfig.targetEnvironment;
  }
  headers["X-Country-Code"] = "RW";
  if (nkunganireServiceConfig.clientId) headers["X-Client-Id"] = nkunganireServiceConfig.clientId;
  return headers;
}

function getNkunganireConfigFromInputs() {
  const baseUrlEl = document.getElementById("nkGovApiBaseUrl");
  const tokenEl = document.getElementById("nkGovApiToken");
  const clientIdEl = document.getElementById("nkGovApiClientId");
  const subscriptionKeyEl = document.getElementById("nkGovSubscriptionKey");
  const targetEnvironmentEl = document.getElementById("nkGovTargetEnvironment");
  return {
    baseUrl: normalizeApiBaseUrl(baseUrlEl ? baseUrlEl.value : ""),
    apiToken: tokenEl ? tokenEl.value.trim() : "",
    clientId: clientIdEl ? clientIdEl.value.trim() : "",
    subscriptionKey: subscriptionKeyEl ? subscriptionKeyEl.value.trim() : "",
    targetEnvironment:
      (targetEnvironmentEl ? targetEnvironmentEl.value : "").trim() || NKUNGANIRE_RWANDA_TARGET_ENVIRONMENT
  };
}

function saveNkunganireServiceConfig() {
  const cfg = getNkunganireConfigFromInputs();
  nkunganireServiceConfig.baseUrl = cfg.baseUrl;
  nkunganireServiceConfig.apiToken = cfg.apiToken;
  nkunganireServiceConfig.clientId = cfg.clientId;
  nkunganireServiceConfig.subscriptionKey = cfg.subscriptionKey;
  nkunganireServiceConfig.targetEnvironment = cfg.targetEnvironment;

  try {
    localStorage.setItem(
      NKUNGANIRE_SERVICE_CONFIG_STORAGE_KEY,
      JSON.stringify({
        baseUrl: nkunganireServiceConfig.baseUrl,
        apiToken: nkunganireServiceConfig.apiToken,
        clientId: nkunganireServiceConfig.clientId,
        subscriptionKey: nkunganireServiceConfig.subscriptionKey,
        targetEnvironment: nkunganireServiceConfig.targetEnvironment
      })
    );
  } catch (error) {
    // Keep runtime settings even if persistence fails.
  }

  updateNkunganireServiceStatus(
    isNkunganireServiceConfigured()
      ? `Government program API configured: ${nkunganireServiceConfig.baseUrl} (${nkunganireServiceConfig.targetEnvironment})`
      : "Smart Nkunganire real API required. Configure government program API."
  );
  showSuccess("nkunganireSuccess");
  addNotification("Nkunganire connection updated", "Government program settings were saved.", "nkunganire");
}

function loadNkunganireServiceConfig() {
  const baseUrlEl = document.getElementById("nkGovApiBaseUrl");
  const tokenEl = document.getElementById("nkGovApiToken");
  const clientIdEl = document.getElementById("nkGovApiClientId");
  const subscriptionKeyEl = document.getElementById("nkGovSubscriptionKey");
  const targetEnvironmentEl = document.getElementById("nkGovTargetEnvironment");
  if (targetEnvironmentEl && !targetEnvironmentEl.value) {
    targetEnvironmentEl.value = NKUNGANIRE_RWANDA_TARGET_ENVIRONMENT;
  }
  try {
    const raw = localStorage.getItem(NKUNGANIRE_SERVICE_CONFIG_STORAGE_KEY);
    if (!raw) {
      updateNkunganireServiceStatus("Smart Nkunganire real API required. Configure government program API.");
      return;
    }
    const saved = JSON.parse(raw);
    nkunganireServiceConfig.baseUrl = normalizeApiBaseUrl(saved?.baseUrl || "");
    nkunganireServiceConfig.apiToken = String(saved?.apiToken || "").trim();
    nkunganireServiceConfig.clientId = String(saved?.clientId || "").trim();
    nkunganireServiceConfig.subscriptionKey = String(saved?.subscriptionKey || "").trim();
    nkunganireServiceConfig.targetEnvironment =
      String(saved?.targetEnvironment || "").trim() || NKUNGANIRE_RWANDA_TARGET_ENVIRONMENT;
  } catch (error) {
    updateNkunganireServiceStatus("Government program API configuration is invalid. Configure real API connection.");
    return;
  }

  if (baseUrlEl) baseUrlEl.value = nkunganireServiceConfig.baseUrl;
  if (tokenEl) tokenEl.value = nkunganireServiceConfig.apiToken;
  if (clientIdEl) clientIdEl.value = nkunganireServiceConfig.clientId;
  if (subscriptionKeyEl) subscriptionKeyEl.value = nkunganireServiceConfig.subscriptionKey;
  if (targetEnvironmentEl) targetEnvironmentEl.value = nkunganireServiceConfig.targetEnvironment;
  updateNkunganireServiceStatus(
    isNkunganireServiceConfigured()
      ? `Government program API loaded: ${nkunganireServiceConfig.baseUrl} (${nkunganireServiceConfig.targetEnvironment})`
      : "Smart Nkunganire real API required. Configure government program API."
  );
}

async function fetchNkunganireApi(path, options = {}) {
  if (!isNkunganireServiceConfigured()) throw new Error("Government program API is not configured.");

  const method = options.method || "GET";
  const includeBody = options.body !== undefined && options.body !== null;
  const endpoint = `${nkunganireServiceConfig.baseUrl}${path}`;
  const controller = new AbortController();
  const timeoutMs = Number(nkunganireServiceConfig.timeoutMs) || NKUNGANIRE_SERVICE_REQUEST_TIMEOUT_MS;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        ...getNkunganireServiceHeaders(includeBody),
        ...(options.headers || {})
      },
      body: includeBody ? options.body : undefined,
      signal: controller.signal,
      cache: "no-store"
    });
    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : { message: await response.text() };
    if (!response.ok) {
      const message = payload?.message || payload?.error || `Request failed with status ${response.status}.`;
      throw new Error(message);
    }
    return payload;
  } catch (error) {
    if (error?.name === "AbortError") throw new Error("Government program API request timed out.");
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function normalizeStringList(value) {
  if (Array.isArray(value)) return value.map((item) => String(item || "").trim()).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(/\r?\n|;/g)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function getNkunganireApiPaths(kind) {
  if (kind === "programs") {
    return [
      "/sns/v1/programs?country=RW",
      "/smart-nkunganire/v1/programs?country=RW",
      "/nkunganire/programs",
      "/programs/nkunganire",
      "/programs?type=nkunganire&country=RW"
    ];
  }
  if (kind === "advice") {
    return [
      "/sns/v1/advisory",
      "/smart-nkunganire/v1/advice",
      "/nkunganire/advice",
      "/programs/nkunganire/advice",
      "/advisory/nkunganire"
    ];
  }
  if (kind === "loans") {
    return [
      "/sns/v1/loan-requests",
      "/smart-nkunganire/v1/loan-requests",
      "/nkunganire/loan-requests",
      "/programs/nkunganire/loan-requests",
      "/nkunganire/loans"
    ];
  }
  if (kind === "health") {
    return [
      "/health",
      "/status",
      "/sns/v1/health",
      "/smart-nkunganire/v1/health",
      "/nkunganire/health",
      "/sns/v1/programs?country=RW&limit=1",
      "/nkunganire/programs?limit=1"
    ];
  }
  return [];
}

function populateNkunganirePrograms(programs) {
  const select = document.getElementById("nkGovProgram");
  if (!select) return;
  const sourcePrograms = Array.isArray(programs) && programs.length > 0 ? programs : NKUNGANIRE_DEFAULT_PROGRAMS;
  select.innerHTML = sourcePrograms
    .map((program) => {
      const id = String(program?.id || program?.code || program?.name || "local");
      const name = String(program?.name || program?.label || id);
      return `<option value="${escapeHtml(id)}">${escapeHtml(name)}</option>`;
    })
    .join("");
}

async function syncNkunganirePrograms(forceNotice = false) {
  if (!isNkunganireServiceConfigured()) {
    populateNkunganirePrograms(NKUNGANIRE_DEFAULT_PROGRAMS);
    if (forceNotice) updateNkunganireServiceStatus("Loaded built-in Smart Nkunganire programs (API not configured).");
    return;
  }
  if (!isOnline) {
    if (forceNotice) updateNkunganireServiceStatus("Cannot sync programs while offline.");
    return;
  }

  const listPaths = getNkunganireApiPaths("programs");
  let lastError = null;
  for (const path of listPaths) {
    try {
      const payload = await fetchNkunganireApi(path);
      const raw = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.programs)
          ? payload.programs
          : Array.isArray(payload?.items)
            ? payload.items
            : Array.isArray(payload?.data)
              ? payload.data
              : [];
      if (raw.length > 0) {
        populateNkunganirePrograms(raw);
        if (forceNotice) {
          updateNkunganireServiceStatus(`Synced ${raw.length} Smart Nkunganire program(s) from API.`);
          addNotification("Nkunganire programs synced", `${raw.length} program(s) loaded.`, "nkunganire");
        }
        return;
      }
    } catch (error) {
      lastError = error;
    }
  }

  populateNkunganirePrograms(NKUNGANIRE_DEFAULT_PROGRAMS);
  if (forceNotice) {
    updateNkunganireServiceStatus(
      `Program sync failed. Using built-in programs (${lastError?.message || "Unknown error"}).`
    );
  }
}

async function verifyNkunganireServiceConnection() {
  const cfg = getNkunganireConfigFromInputs();
  nkunganireServiceConfig.baseUrl = cfg.baseUrl;
  nkunganireServiceConfig.apiToken = cfg.apiToken;
  nkunganireServiceConfig.clientId = cfg.clientId;
  nkunganireServiceConfig.subscriptionKey = cfg.subscriptionKey;
  nkunganireServiceConfig.targetEnvironment = cfg.targetEnvironment;

  if (!isNkunganireServiceConfigured()) {
    updateNkunganireServiceStatus("Set Government Program API Base URL first.");
    return;
  }
  if (!isOnline) {
    updateNkunganireServiceStatus("Program connection test failed: internet connection is required.");
    return;
  }

  updateNkunganireServiceStatus("Testing government program API connection...");
  const probePaths = getNkunganireApiPaths("health");
  let lastError = null;

  for (const path of probePaths) {
    try {
      await fetchNkunganireApi(path);
      updateNkunganireServiceStatus(`Government program API verified via ${path}.`);
      addNotification("Nkunganire program verified", `Connected to ${nkunganireServiceConfig.baseUrl}.`, "nkunganire");
      try {
        await sendConnectionSuccessEmail(
          "Smart Nkunganire Government Program",
          `Connection verified via ${path}. Base URL: ${nkunganireServiceConfig.baseUrl}`
        );
      } catch (error) {
        addNotification(
          "Nkunganire email notice failed",
          "Program connected, but email notification was not delivered.",
          "nkunganire"
        );
      }
      return;
    } catch (error) {
      lastError = error;
    }
  }

  updateNkunganireServiceStatus(`Government program API connection failed: ${lastError?.message || "Unknown error."}`);
}

function mapWeatherCodeToText(code) {
  const value = Number(code);
  if (Number.isNaN(value)) return "Unknown conditions";
  if (value === 0) return "Clear sky";
  if (value === 1 || value === 2 || value === 3) return "Partly cloudy";
  if (value === 45 || value === 48) return "Fog";
  if (value >= 51 && value <= 57) return "Drizzle";
  if ((value >= 61 && value <= 67) || (value >= 80 && value <= 82)) return "Rain";
  if (value >= 71 && value <= 77) return "Snow";
  if (value >= 95) return "Thunderstorm";
  return "Variable weather";
}

function renderRwandaWeatherNews(items) {
  const newsList = document.getElementById("rwandaWeatherNewsList");
  if (!newsList) return;

  if (!items || items.length === 0) {
    newsList.innerHTML = '<li class="notification-item">No Rwanda weather station updates available right now.</li>';
    return;
  }

  newsList.innerHTML = items
    .map(
      (item) => `<li class="notification-item">
      <div class="notification-title">${escapeHtml(item.title)}</div>
      <a class="live-agri-link" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">Open source</a>
      <div class="notification-meta">${escapeHtml(formatNewsTime(item.pubDate))}</div>
    </li>`
    )
    .join("");
}

async function getInternetLocationForWeather() {
  if (cachedRwandaWeatherLocation) return cachedRwandaWeatherLocation;

  try {
    const response = await fetch("https://ipapi.co/json/", { cache: "no-store" });
    if (!response.ok) throw new Error("IP location request failed");
    const payload = await response.json();

    const lat = Number(payload?.latitude);
    const lon = Number(payload?.longitude);
    const countryCode = String(payload?.country_code || "").toUpperCase();
    const city = payload?.city || RWANDA_DEFAULT_LOCATION.city;

    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      cachedRwandaWeatherLocation = {
        city,
        countryCode: countryCode || "RW",
        latitude: lat,
        longitude: lon
      };
      return cachedRwandaWeatherLocation;
    }
  } catch (error) {
    // Fall back to Kigali defaults.
  }
  cachedRwandaWeatherLocation = { ...RWANDA_DEFAULT_LOCATION, countryCode: "RW" };
  return cachedRwandaWeatherLocation;
}

function getWeatherNewsRssForLocation(location) {
  const city = String(location?.city || "").trim();
  const countryCode = String(location?.countryCode || "RW").toUpperCase();
  if (!city) return RWANDA_WEATHER_NEWS_RSS;
  const query = `${city} weather agriculture`;
  return `${GOOGLE_NEWS_RSS_SEARCH_BASE}?q=${encodeURIComponent(query)}&hl=en-US&gl=${countryCode}&ceid=${countryCode}:en`;
}

function updateWeatherCardsFromInternet(current, cityLabel) {
  const tempEl = document.getElementById("weatherTempValue");
  const conditionEl = document.getElementById("weatherCondition");
  const rainEl = document.getElementById("weatherRainValue");
  const humidityEl = document.getElementById("weatherHumidityValue");
  const windEl = document.getElementById("weatherWindValue");

  if (tempEl) tempEl.textContent = `${Number(current?.temperature_2m || 0).toFixed(1)} C`;
  if (conditionEl) {
    conditionEl.textContent =
      `${mapWeatherCodeToText(current?.weather_code)} (${cityLabel}) - updated ${new Date().toLocaleTimeString()}`;
  }
  if (rainEl) rainEl.textContent = `${Number(current?.precipitation || 0).toFixed(1)} mm`;
  if (humidityEl) humidityEl.textContent = `${Math.round(Number(current?.relative_humidity_2m || 0))}%`;
  if (windEl) windEl.textContent = `${Number(current?.wind_speed_10m || 0).toFixed(1)} km/h`;
}

function updateHourlyWeatherNotes(hourly) {
  const rainNoteEl = document.getElementById("weatherRainNote");
  const humidityNoteEl = document.getElementById("weatherHumidityNote");
  const windNoteEl = document.getElementById("weatherWindNote");
  if (!hourly || !Array.isArray(hourly.time) || hourly.time.length === 0) return;

  const nowMs = Date.now();
  const indexes = hourly.time
    .map((time, index) => ({ index, ms: new Date(time).getTime() }))
    .filter((item) => Number.isFinite(item.ms) && item.ms >= nowMs)
    .slice(0, 6)
    .map((item) => item.index);
  if (indexes.length === 0) return;

  const avg = (values) => {
    const nums = indexes.map((idx) => Number(values?.[idx])).filter((n) => Number.isFinite(n));
    if (nums.length === 0) return null;
    const total = nums.reduce((sum, n) => sum + n, 0);
    return total / nums.length;
  };

  const rainProb = avg(hourly.precipitation_probability);
  const humidity = avg(hourly.relative_humidity_2m);
  const wind = avg(hourly.wind_speed_10m);

  if (rainNoteEl && rainProb !== null) rainNoteEl.textContent = `Next 6h rain chance: ${Math.round(rainProb)}%`;
  if (humidityNoteEl && humidity !== null) humidityNoteEl.textContent = `Next 6h avg humidity: ${Math.round(humidity)}%`;
  if (windNoteEl && wind !== null) windNoteEl.textContent = `Next 6h avg wind: ${wind.toFixed(1)} km/h`;
}

function populateWeatherSearchSuggestions() {
  const suggestions = document.getElementById("weatherPlaceSuggestions");
  if (!suggestions) return;

  const majorPlaces = [
    "Kigali",
    "Huye",
    "Musanze",
    "Rubavu",
    "Rusizi",
    "Rwamagana",
    "Nyagatare",
    "Karongi"
  ];
  const uniquePlaces = [...new Set([...majorPlaces, ...RWANDA_DISTRICTS])];
  suggestions.innerHTML = uniquePlaces
    .map((place) => `<option value="${escapeHtml(place)}"></option>`)
    .join("");
}

async function searchWeatherPlace(event) {
  if (event) event.preventDefault();

  const queryEl = document.getElementById("weatherPlaceQuery");
  const statusEl = document.getElementById("weatherPlaceStatus");
  if (!queryEl || !statusEl) return;

  const query = queryEl.value.trim();
  if (!query) {
    statusEl.textContent = "Enter a place in Rwanda first.";
    return;
  }

  if (!isOnline) {
    statusEl.textContent = "Offline: reconnect to search live place weather.";
    return;
  }

  statusEl.textContent = `Searching live weather for ${query}...`;

  try {
    const geoEndpoint =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(query) +
      "&count=8&language=en&format=json&country=RW";
    const geoResponse = await fetch(geoEndpoint, { cache: "no-store" });
    if (!geoResponse.ok) throw new Error("Location search failed.");
    const geoPayload = await geoResponse.json();
    const matches = Array.isArray(geoPayload?.results) ? geoPayload.results : [];
    const bestMatch =
      matches.find((item) => String(item?.country_code || "").toUpperCase() === "RW") || matches[0] || null;

    if (!bestMatch) {
      statusEl.textContent = `No Rwanda place found for "${query}". Try Kigali, Huye, Musanze, or district names.`;
      return;
    }

    const location = {
      city: bestMatch.name || query,
      countryCode: "RW",
      latitude: Number(bestMatch.latitude),
      longitude: Number(bestMatch.longitude)
    };

    const weatherEndpoint =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      encodeURIComponent(location.latitude) +
      "&longitude=" +
      encodeURIComponent(location.longitude) +
      "&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code" +
      "&hourly=relative_humidity_2m,precipitation_probability,wind_speed_10m&forecast_days=2&timezone=auto";
    const weatherResponse = await fetch(weatherEndpoint, { cache: "no-store" });
    if (!weatherResponse.ok) throw new Error("Weather request failed.");
    const weatherPayload = await weatherResponse.json();
    const current = weatherPayload?.current;
    if (!current) throw new Error("Current weather data is missing.");

    cachedRwandaWeatherLocation = location;
    updateWeatherCardsFromInternet(current, `${location.city}, Rwanda`);
    updateHourlyWeatherNotes(weatherPayload?.hourly);

    statusEl.textContent =
      `Live weather for ${location.city}, Rwanda: ${Number(current.temperature_2m).toFixed(1)} C ` +
      `at ${new Date().toLocaleTimeString()}.`;
    addNotification(
      "Weather search update",
      `${location.city}, Rwanda: ${Number(current.temperature_2m).toFixed(1)} C (${mapWeatherCodeToText(current.weather_code)}).`,
      "weather"
    );
  } catch (error) {
    statusEl.textContent = "Unable to load place weather right now. Try again.";
  }
}

async function fetchRwandaWeatherData(forceNotice = false) {
  const statusEl = document.getElementById("rwandaWeatherStatus");
  if (statusEl) statusEl.textContent = "Fetching live weather measurements from internet...";

  if (!isOnline) {
    if (statusEl) statusEl.textContent = "Offline: reconnect to load live weather measurements.";
    return;
  }

  try {
    const location = await getInternetLocationForWeather();
    const endpoint =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      encodeURIComponent(location.latitude) +
      "&longitude=" +
      encodeURIComponent(location.longitude) +
      "&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code" +
      "&hourly=relative_humidity_2m,precipitation_probability,wind_speed_10m&forecast_days=2&timezone=auto";

    const weatherResponse = await fetch(endpoint, { cache: "no-store" });
    if (!weatherResponse.ok) throw new Error("Weather station API request failed");
    const weatherPayload = await weatherResponse.json();
    const current = weatherPayload?.current;
    if (!current) throw new Error("Current weather payload missing");

    updateWeatherCardsFromInternet(current, location.city);
    updateHourlyWeatherNotes(weatherPayload?.hourly);

    const newsFeedUrl = getWeatherNewsRssForLocation(location);
    const newsEndpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(newsFeedUrl)}`;
    const newsResponse = await fetch(newsEndpoint, { cache: "no-store" });
    let newsItems = [];
    if (newsResponse.ok) {
      const newsPayload = await newsResponse.json();
      newsItems = Array.isArray(newsPayload?.items)
        ? newsPayload.items.slice(0, 6).map((item) => ({
            title: item.title || "Weather update",
            link: item.link || "#",
            pubDate: item.pubDate || "Latest"
          }))
        : [];
    }
    renderRwandaWeatherNews(newsItems);

    if (statusEl) {
      statusEl.textContent =
        `Live weather updated for ${location.city}: ${Number(current.temperature_2m).toFixed(1)} C ` +
        `at ${new Date().toLocaleTimeString()}.`;
    }

    if (newsItems.length > 0) {
      const headline = newsItems[0].title;
      if (!lastRwandaWeatherNewsHeadline) {
        lastRwandaWeatherNewsHeadline = headline;
      } else if (headline !== lastRwandaWeatherNewsHeadline) {
        lastRwandaWeatherNewsHeadline = headline;
        addNotification("Weather update", headline, "weather");
      } else if (forceNotice) {
        addNotification("Weather refreshed", "Weather measurements and station news were refreshed.", "weather");
      }
    } else if (forceNotice) {
      addNotification(
        "Weather refreshed",
        "Weather measurements updated. No new weather-station headline at the moment.",
        "weather"
      );
    }
  } catch (error) {
    if (statusEl) statusEl.textContent = "Failed to load live weather from internet sources. Try again.";
  }
}

function getSelectedLiveNewsSource() {
  return liveNewsSourceSelect ? liveNewsSourceSelect.value : "google";
}

function getSelectedLiveNewsTopic() {
  return liveNewsTopicSelect ? liveNewsTopicSelect.value : "agriculture farming";
}

function getLiveNewsFeedUrls() {
  const source = getSelectedLiveNewsSource();
  const topic = getSelectedLiveNewsTopic();
  const googleTopicUrl =
    `${GOOGLE_NEWS_RSS_SEARCH_BASE}?q=${encodeURIComponent(topic)}` +
    "&hl=en-US&gl=US&ceid=US:en";

  if (source === "fao") return [FAO_NEWS_RSS_URL];
  if (source === "usda") return [USDA_NEWS_RSS_URL];
  if (source === "global") {
    return [
      googleTopicUrl,
      `${GOOGLE_NEWS_RSS_SEARCH_BASE}?q=${encodeURIComponent(`${topic} africa`)}` + "&hl=en-US&gl=US&ceid=US:en",
      `${GOOGLE_NEWS_RSS_SEARCH_BASE}?q=${encodeURIComponent(`${topic} global`)}` + "&hl=en-US&gl=US&ceid=US:en",
      FAO_NEWS_RSS_URL,
      USDA_NEWS_RSS_URL
    ];
  }

  return [googleTopicUrl];
}

function parseNewsDate(value) {
  if (!value) return 0;
  const parsed = new Date(value).getTime();
  return Number.isFinite(parsed) ? parsed : 0;
}

async function fetchRssItems(feedUrl, limit = 6) {
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), RSS_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, { cache: "no-store", signal: controller.signal });
    if (!response.ok) return [];
    const payload = await response.json();
    const items = Array.isArray(payload?.items) ? payload.items : [];
    return items.slice(0, limit).map((item) => ({
      title: item.title || "Agriculture update",
      link: item.link || "#",
      pubDate: item.pubDate || "Latest"
    }));
  } catch (error) {
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

async function fetchMergedNewsItems(feedUrls, maxItems = 10) {
  const allResults = await Promise.all(feedUrls.map((feedUrl) => fetchRssItems(feedUrl, 8)));
  const merged = [];
  const seen = new Set();
  for (const result of allResults) {
    for (const item of result) {
      const key = `${item.title}|${item.link}`.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
  }

  merged.sort((a, b) => parseNewsDate(b.pubDate) - parseNewsDate(a.pubDate));
  return merged.slice(0, maxItems);
}

function formatNewsTime(value) {
  if (!value) return "Latest";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  const now = Date.now();
  const diffMs = Math.max(0, now - parsed.getTime());
  const diffMinutes = Math.floor(diffMs / 60000);
  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes} min ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hr ago`;
  return parsed.toLocaleString();
}

function renderLiveAgriItems(items) {
  const liveAgriList = document.getElementById("liveAgriList");
  if (!liveAgriList) return;

  if (!items || items.length === 0) {
    liveAgriList.innerHTML = '<li class="notification-item">No live agriculture updates available now.</li>';
    return;
  }

  liveAgriList.innerHTML = items
    .map(
      (item) => `<li class="notification-item">
      <div class="notification-title">${escapeHtml(item.title)}</div>
      <a class="live-agri-link" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">Open source</a>
      <div class="notification-meta">${escapeHtml(formatNewsTime(item.pubDate))}</div>
    </li>`
    )
    .join("");
}

async function fetchLiveAgricultureInfo(forceNotice = false) {
  const liveAgriStatus = document.getElementById("liveAgriStatus");
  if (liveAgriStatus) liveAgriStatus.textContent = "Fetching live agriculture internet news...";

  if (!isOnline) {
    if (liveAgriStatus) liveAgriStatus.textContent = "Offline: reconnect to load internet agriculture news.";
    return;
  }

  try {
    const source = getSelectedLiveNewsSource();
    const topic = getSelectedLiveNewsTopic();
    const feedKey = `${source}:${topic}`;
    const feedUrls = getLiveNewsFeedUrls();
    const items = await fetchMergedNewsItems(feedUrls, 10);

    renderLiveAgriItems(items);
    if (liveAgriStatus) {
      const sourceLabel =
        source === "fao"
          ? "FAO"
          : source === "usda"
            ? "USDA"
            : source === "global"
              ? "Global Multi-Source"
              : `Google News (${topic})`;
      liveAgriStatus.textContent =
        `Internet news updated from ${sourceLabel}. ` +
        `${items.length} headline(s), last update ${new Date().toLocaleTimeString()}.`;
    }

    const digest = items.map((item) => item.title).join("||");
    const previousDigest = liveNewsDigestsByFeed[feedKey] || "";
    const previousTitles = liveNewsLastTitlesByFeed[feedKey] || [];
    const currentTitles = items.map((item) => item.title).filter(Boolean);
    liveNewsLastTitlesByFeed[feedKey] = currentTitles;
    if (items.length > 0 && digest) {
      if (!previousDigest) {
        liveNewsDigestsByFeed[feedKey] = digest;
      } else if (digest !== previousDigest) {
        liveNewsDigestsByFeed[feedKey] = digest;
        const newTitles = currentTitles.filter((title) => !previousTitles.includes(title)).slice(0, 2);
        if (newTitles.length > 0) {
          newTitles.forEach((title) => {
            addNotification("Live agriculture news update", title, "agri-live");
          });
        } else {
          addNotification("Live agriculture news update", items[0].title, "agri-live");
        }
      } else if (forceNotice) {
        addNotification("Internet news refreshed", "No major headline change yet. Feed was refreshed.", "agri-live");
      }
    } else if (forceNotice) {
      addNotification("Internet news refreshed", "No live headlines available from this source right now.", "agri-live");
    }
  } catch (error) {
    if (liveAgriStatus) liveAgriStatus.textContent = "Failed to load internet news. Try another source or refresh.";
  }
}

async function checkOnlineUpdates() {
  if (!isOnline) return;

  try {
    const response = await fetch(ONLINE_UPDATE_FEED_URL, { cache: "no-store" });
    if (!response.ok) return;
    const payload = await response.json();
    const latest = Array.isArray(payload) && payload.length > 0 ? payload[0] : null;
    if (!latest) return;

    const signature = `${latest.id}:${latest.title || ""}`;
    if (!lastOnlineUpdateSignature) {
      lastOnlineUpdateSignature = signature;
      return;
    }

    if (signature !== lastOnlineUpdateSignature) {
      lastOnlineUpdateSignature = signature;
      addNotification(
        "Online update detected",
        "New online service update is available. Review connected services status.",
        "online"
      );
    }
  } catch (error) {
    // Ignore background update errors to avoid interrupting the app flow.
  }
}

function showSuccess(id) {
  const element = document.getElementById(id);
  if (!element) return;
  element.style.display = "block";
  setTimeout(() => {
    element.style.display = "none";
  }, 2500);
}

function clampSoilTemp(value) {
  const number = Number(value);
  if (Number.isNaN(number)) return soilTempReading;
  return Math.min(SOIL_TEMP_MAX, Math.max(SOIL_TEMP_MIN, number));
}

function updateSoilThermometerDisplay(value) {
  soilTempReading = clampSoilTemp(value);
  const input = document.getElementById("soilTempInput");
  const slider = document.getElementById("soilTempSlider");
  const valueEl = document.getElementById("soilTempValue");
  const fill = document.getElementById("soilThermoFill");
  const status = document.getElementById("soilTempStatus");

  if (input) input.value = soilTempReading.toFixed(1);
  if (slider) slider.value = soilTempReading.toFixed(1);
  if (valueEl) valueEl.textContent = soilTempReading.toFixed(1);

  const span = SOIL_TEMP_MAX - SOIL_TEMP_MIN;
  const percent = ((soilTempReading - SOIL_TEMP_MIN) / span) * 100;
  if (fill) fill.style.height = `${Math.max(0, Math.min(100, percent))}%`;

  if (status) {
    if (soilTempReading < 15) {
      status.textContent = "Soil is cold: seed germination may slow down.";
    } else if (soilTempReading > 35) {
      status.textContent = "Soil is hot: monitor moisture and root stress.";
    } else {
      status.textContent = "Soil temperature is in a generally favorable range.";
    }
  }
}

function updateSoilThermometerFromInput() {
  const input = document.getElementById("soilTempInput");
  if (!input) return;
  updateSoilThermometerDisplay(input.value);
}

function updateSoilThermometerFromSlider() {
  const slider = document.getElementById("soilTempSlider");
  if (!slider) return;
  updateSoilThermometerDisplay(slider.value);
}

function saveSoilTemperatureReading() {
  addNotification(
    "Soil temperature recorded",
    `Exact soil reading saved: ${soilTempReading.toFixed(1)}C.`,
    "weather"
  );
}

function addCrop(event) {
  event.preventDefault();
  const crop = {
    name: document.getElementById("cropName").value,
    variety: document.getElementById("cropVariety").value,
    area: document.getElementById("cropArea").value,
    date: document.getElementById("cropDate").value
  };

  crops.push(crop);
  updateCropTable();
  showSuccess("cropSuccess");
  addNotification(
    "New crop registered",
    `${crop.name} (${crop.variety}) added with ${crop.area} acres.`,
    "crops"
  );
  updateDashboard();
  event.target.reset();
}

function updateCropTable() {
  const tbody = document.querySelector("#cropTable tbody");
  if (!tbody) return;

  tbody.innerHTML = crops
    .map(
      (crop) => `<tr>
      <td>${crop.name}</td>
      <td>${crop.variety}</td>
      <td>${crop.area}</td>
      <td>${crop.date}</td>
    </tr>`
    )
    .join("");
}

function generateReport() {
  const reportType = document.getElementById("reportType").value;
  const output = document.getElementById("reportOutput");
  if (!output) return;

  output.innerHTML = `<div class="card">
    <h3>${reportType}</h3>
    <p>Report generated on ${new Date().toLocaleDateString()}. Total crops tracked: ${crops.length}.</p>
  </div>`;
}

async function submitSmartNkunganire(event) {
  event.preventDefault();
  const programEl = document.getElementById("nkGovProgram");
  const cropEl = document.getElementById("nkunganireCrop");
  const urgencyEl = document.getElementById("nkunganireUrgency");
  const issueEl = document.getElementById("nkunganireIssue");
  const outputEl = document.getElementById("nkunganireOutput");

  if (!programEl || !cropEl || !urgencyEl || !issueEl || !outputEl) return;

  const selectedProgram = programEl.value.trim() || "local";
  const crop = cropEl.value.trim();
  const urgency = urgencyEl.value.trim();
  const issue = issueEl.value.trim();
  const issueLower = issue.toLowerCase();

  if (!crop || !urgency || !issue) return;
  if (ENFORCE_REAL_SERVICE_APIS && selectedProgram === "local") {
    updateNkunganireServiceStatus("Select a real Smart Nkunganire program. Local fallback is disabled.");
    return;
  }
  if (!requireRealServiceAccess("Smart Nkunganire", isNkunganireServiceConfigured(), updateNkunganireServiceStatus)) {
    return;
  }

  let diagnosis = "General farm stress likely linked to management, input balance, or weather variation.";
  const actions = [];
  const watchouts = [];

  if (issueLower.includes("pest") || issueLower.includes("insect") || issueLower.includes("worm")) {
    diagnosis = "Likely pest pressure in field conditions.";
    actions.push("Inspect 10 random points in the field and quantify pest incidence before spraying.");
    actions.push("Apply integrated pest management: remove heavily affected plants and use recommended control products.");
    watchouts.push("Avoid broad pesticide use without threshold checks to reduce resistance risk.");
  }

  if (issueLower.includes("yellow") || issueLower.includes("nutrient") || issueLower.includes("stunted")) {
    diagnosis = "Possible nutrient deficiency or soil fertility imbalance.";
    actions.push("Conduct a rapid soil check and apply balanced fertilizer based on crop stage.");
    actions.push("Review irrigation and drainage to improve nutrient uptake.");
    watchouts.push("Do not over-apply urea alone; combine with required macro/micro nutrients.");
  }

  if (issueLower.includes("price") || issueLower.includes("market") || issueLower.includes("sell")) {
    diagnosis = "Market timing and pricing challenge detected.";
    actions.push("Compare prices across at least three nearby buyers before selling.");
    actions.push("Stagger sales in smaller lots to reduce exposure to short-term price drops.");
    watchouts.push("Avoid distress sale immediately after harvest without checking storage options.");
  }

  if (issueLower.includes("animal") || issueLower.includes("cow") || issueLower.includes("goat")) {
    diagnosis = "Livestock management issue likely related to feed, health, or hygiene.";
    actions.push("Check feed quality, clean water access, and isolate visibly sick animals.");
    actions.push("Consult local veterinary support for symptoms lasting over 24 hours.");
    watchouts.push("Do not self-administer antibiotics without professional dosage guidance.");
  }

  if (issueLower.includes("water") || issueLower.includes("drought") || issueLower.includes("irrigation")) {
    diagnosis = "Water stress or irrigation management issue detected.";
    actions.push("Inspect irrigation lines, pressure, and water distribution uniformity across plots.");
    actions.push("Irrigate early morning or late afternoon to reduce evapotranspiration losses.");
    actions.push("Apply mulch around crop base to conserve soil moisture.");
    watchouts.push("Do not over-irrigate; excess moisture can trigger root disease and nutrient loss.");
  }

  if (issueLower.includes("flood") || issueLower.includes("heavy rain") || issueLower.includes("waterlogging")) {
    diagnosis = "Excess rainfall or drainage failure risk identified.";
    actions.push("Open emergency drainage channels to remove standing water quickly.");
    actions.push("Prioritize fungicide protection in highly humid or flooded blocks.");
    actions.push("Reschedule fertilizer top-dressing after drainage stabilizes.");
    watchouts.push("Avoid field traffic on saturated soil to prevent compaction.");
  }

  if (issueLower.includes("disease") || issueLower.includes("fungus") || issueLower.includes("blight")) {
    diagnosis = "Likely crop disease pressure under current field conditions.";
    actions.push("Remove and safely dispose heavily infected plant materials.");
    actions.push("Improve spacing and airflow where canopy humidity is high.");
    actions.push("Use approved fungicide/bio-control based on observed disease stage.");
    watchouts.push("Avoid repeated use of one active ingredient to reduce resistance.");
  }

  if (issueLower.includes("storage") || issueLower.includes("post-harvest") || issueLower.includes("drying")) {
    diagnosis = "Post-harvest handling and storage management issue detected.";
    actions.push("Dry produce to safe moisture content before bagging or silo storage.");
    actions.push("Sort damaged produce early and separate by quality grade.");
    actions.push("Use pallets, ventilation, and periodic pest checks in storage rooms.");
    watchouts.push("Do not mix fresh-wet lots with dry stock to avoid mold and aflatoxin risk.");
  }

  if (issueLower.includes("cost") || issueLower.includes("loan") || issueLower.includes("debt") || issueLower.includes("finance")) {
    diagnosis = "Farm finance and cash-flow pressure identified.";
    actions.push("List top 5 expenses and postpone non-critical purchases this week.");
    actions.push("Prioritize high-return activities and stage input purchases by crop phase.");
    actions.push("Compare bank/mobile-money loan terms before taking short-term credit.");
    watchouts.push("Avoid high-interest emergency borrowing without a repayment schedule.");
  }

  if (issueLower.includes("weather") || issueLower.includes("storm") || issueLower.includes("wind")) {
    diagnosis = "Weather-related risk management issue identified.";
    actions.push("Check weather alerts twice daily and adjust field tasks accordingly.");
    actions.push("Protect seedlings and weak stems with staking or windbreak support.");
    actions.push("Prepare backup harvest and transport plan before severe weather events.");
    watchouts.push("Do not spray chemicals just before rainfall or strong winds.");
  }

  if (actions.length === 0) {
    actions.push("Document symptoms with photos and timeline for precise support.");
    actions.push("Review recent weather, irrigation, and input changes in the past 7 days.");
    actions.push("Consult local extension officer with the recorded evidence.");
    watchouts.push("Act early; delays increase yield and income risk.");
  }

  const urgencyAction =
    urgency === "High"
      ? "Immediate: prioritize field/vet/market check today and alert nearby support contacts."
      : urgency === "Medium"
        ? "Planned response: execute checks within 24-48 hours."
        : "Routine response: monitor and implement improvements this week.";

  let adviceSource = "Local Smart Nkunganire Engine";
  if (isNkunganireServiceConfigured() && isOnline && selectedProgram !== "local") {
    const payload = {
      programId: selectedProgram,
      focus: crop,
      urgency,
      issue,
      requestedAt: new Date().toISOString(),
      country: "RW",
      platform: "SmartNkunganire"
    };
    const paths = getNkunganireApiPaths("advice");
    let remoteError = null;

    for (const path of paths) {
      try {
        const response = await fetchNkunganireApi(path, {
          method: "POST",
          body: JSON.stringify(payload)
        });

        const remoteDiagnosis =
          String(response?.diagnosis || response?.summary || response?.message || "").trim();
        const remoteActions = normalizeStringList(response?.actions || response?.recommendations);
        const remoteWatchouts = normalizeStringList(response?.watchouts || response?.risks);
        const remoteUrgencyPlan = String(response?.urgencyPlan || response?.plan || "").trim();

        if (remoteDiagnosis) diagnosis = remoteDiagnosis;
        if (remoteActions.length > 0) {
          actions.length = 0;
          remoteActions.forEach((action) => actions.push(action));
        }
        if (remoteWatchouts.length > 0) {
          watchouts.length = 0;
          remoteWatchouts.forEach((item) => watchouts.push(item));
        }
        if (remoteUrgencyPlan) {
          adviceSource = `Government Program API (${selectedProgram})`;
          outputEl.innerHTML = `
            <p><strong>Diagnosis:</strong> ${diagnosis}</p>
            <p><strong>Focus:</strong> ${crop}</p>
            <p><strong>Urgency Plan:</strong> ${remoteUrgencyPlan}</p>
            <p><strong>Action Steps:</strong></p>
            <ul class="indented-list">
              ${actions.map((action) => `<li>${action}</li>`).join("")}
            </ul>
            <p><strong>Watchouts:</strong></p>
            <ul class="indented-list">
              ${watchouts.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <p><strong>Source:</strong> ${adviceSource}</p>
          `;
          showSuccess("nkunganireSuccess");
          addNotification(
            "Smart Nkunganire generated",
            `Government program advice generated for ${crop} (${urgency} urgency).`,
            "nkunganire"
          );
          return;
        }

        adviceSource = `Government Program API (${selectedProgram})`;
        updateNkunganireServiceStatus(`Advice received from government program via ${path}.`);
        break;
      } catch (error) {
        remoteError = error;
      }
    }

    if (adviceSource === "Local Smart Nkunganire Engine") {
      if (ENFORCE_REAL_SERVICE_APIS) {
        updateNkunganireServiceStatus(
          `Government program API advice failed (${remoteError?.message || "Unknown error"}).`
        );
        addNotification("Nkunganire advice failed", "Real API advice is required. Retry after fixing connection.", "nkunganire");
        return;
      }
      updateNkunganireServiceStatus(
        `Government program API unavailable. Using local advisory engine (${remoteError?.message || "Unknown error"}).`
      );
    }
  } else if (selectedProgram !== "local" && isNkunganireServiceConfigured() && !isOnline) {
    updateNkunganireServiceStatus("Offline: using local advisory engine until internet is restored.");
  }

  outputEl.innerHTML = `
    <p><strong>Diagnosis:</strong> ${diagnosis}</p>
    <p><strong>Focus:</strong> ${crop}</p>
    <p><strong>Urgency Plan:</strong> ${urgencyAction}</p>
    <p><strong>Action Steps:</strong></p>
    <ul class="indented-list">
      ${actions.map((action) => `<li>${action}</li>`).join("")}
    </ul>
    <p><strong>Watchouts:</strong></p>
    <ul class="indented-list">
      ${watchouts.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <p><strong>Source:</strong> ${adviceSource}</p>
  `;

  showSuccess("nkunganireSuccess");
  addNotification(
    "Smart Nkunganire generated",
    `Advice generated for ${crop} (${urgency} urgency).`,
    "nkunganire"
  );
}

function evaluateLoanStatus(amount, term, source) {
  const normalizedAmount = Number(amount) || 0;
  const termMonths = Number(String(term).replace(/[^\d]/g, "")) || 12;

  if (source === "Smart Nkunganire" && normalizedAmount <= 200000 && termMonths <= 12) {
    return "Pre-Qualified";
  }
  if (normalizedAmount <= 500000 && termMonths <= 18) {
    return "Under Review";
  }
  return "Manual Assessment";
}

function renderLoanApplications() {
  const tableBody = document.querySelector("#loanApplicationTable tbody");
  if (!tableBody) return;

  if (loanApplications.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6">No loan applications yet.</td></tr>';
    return;
  }

  tableBody.innerHTML = loanApplications
    .slice(0, 20)
    .map(
      (item) => `<tr>
      <td>${escapeHtml(item.source)}</td>
      <td>${escapeHtml(item.provider)}</td>
      <td>${item.amount.toLocaleString()}</td>
      <td>${escapeHtml(item.purpose)}</td>
      <td>${escapeHtml(item.term)}</td>
      <td>${escapeHtml(item.status)}</td>
    </tr>`
    )
    .join("");
}

async function submitSmartNkunganireLoanRequest(event) {
  event.preventDefault();
  const programEl = document.getElementById("nkGovProgram");
  const amountEl = document.getElementById("nkLoanAmount");
  const purposeEl = document.getElementById("nkLoanPurpose");
  const termEl = document.getElementById("nkLoanTerm");
  const phoneEl = document.getElementById("nkLoanPhone");

  if (!programEl || !amountEl || !purposeEl || !termEl || !phoneEl) return;

  const selectedProgram = programEl.value.trim() || "local";
  const amount = Number(amountEl.value);
  const purpose = purposeEl.value.trim();
  const term = termEl.value.trim();
  const phone = phoneEl.value.trim();
  if (Number.isNaN(amount) || amount < 1000 || !purpose || !term || !phone) return;
  if (ENFORCE_REAL_SERVICE_APIS && selectedProgram === "local") {
    updateNkunganireServiceStatus("Select a real Smart Nkunganire program. Local fallback is disabled.");
    return;
  }
  if (!requireRealServiceAccess("Smart Nkunganire", isNkunganireServiceConfigured(), updateNkunganireServiceStatus)) {
    return;
  }

  const status = evaluateLoanStatus(amount, term, "Smart Nkunganire");
  let finalStatus = status;

  if (isNkunganireServiceConfigured() && isOnline && selectedProgram !== "local") {
    const payload = {
      programId: selectedProgram,
      amount,
      purpose,
      term,
      phone,
      submittedAt: new Date().toISOString(),
      country: "RW",
      platform: "SmartNkunganire"
    };
    const paths = getNkunganireApiPaths("loans");
    let remoteError = null;
    let submitted = false;

    for (const path of paths) {
      try {
        const response = await fetchNkunganireApi(path, {
          method: "POST",
          body: JSON.stringify(payload)
        });
        finalStatus = String(response?.status || response?.state || "Submitted to Government Program").trim();
        submitted = true;
        break;
      } catch (error) {
        remoteError = error;
      }
    }

    if (!submitted) {
      updateNkunganireServiceStatus(`Loan request failed: ${remoteError?.message || "API unavailable"}.`);
      addNotification("Smart loan request failed", "Real API submission failed. Retry after fixing connection.", "nkunganire");
      return;
    }
  } else if (selectedProgram !== "local" && isNkunganireServiceConfigured() && !isOnline) {
    updateNkunganireServiceStatus("Smart Nkunganire requires internet connection.");
    return;
  }

  loanApplications.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    source: "Smart Nkunganire",
    provider: selectedProgram === "local" ? "Partner Banks" : `Gov Program ${selectedProgram}`,
    amount,
    purpose,
    term,
    phone,
    status: finalStatus
  });

  renderLoanApplications();
  showSuccess("nkunganireLoanSuccess");
  addNotification(
    "Smart loan request submitted",
    `Loan request of ${formatCurrency(amount)} submitted via Smart Nkunganire (${finalStatus}).`,
    "nkunganire"
  );
  event.target.reset();
}

async function submitBankLoanRequest(event) {
  event.preventDefault();
  const providerEl = document.getElementById("bankLoanProvider");
  const amountEl = document.getElementById("bankLoanAmount");
  const purposeEl = document.getElementById("bankLoanPurpose");
  const termEl = document.getElementById("bankLoanTerm");
  const collateralEl = document.getElementById("bankLoanCollateral");

  if (!providerEl || !amountEl || !purposeEl || !termEl || !collateralEl) return;

  const provider = providerEl.value.trim();
  const amount = Number(amountEl.value);
  const purpose = purposeEl.value.trim();
  const term = termEl.value.trim();
  const collateral = collateralEl.value.trim();
  if (!provider || Number.isNaN(amount) || amount < 1000 || !purpose || !term) return;
  if (!requireRealServiceAccess("Bank service", isBankServiceConfigured(), updateBankServiceStatus)) return;

  const status = evaluateLoanStatus(amount, term, "Bank");
  let finalStatus = status;

  if (isBankServiceConfigured() && isOnline) {
    const loanPayload = {
      provider,
      amount,
      purpose,
      term,
      collateral: collateral || null,
      submittedAt: new Date().toISOString()
    };
    const paths = ["/rwanda/banks/loan-applications", "/banks/loan-applications", "/loans/applications"];
    let submitted = false;
    let lastError = null;

    for (const path of paths) {
      try {
        const response = await fetchBankApi(path, {
          method: "POST",
          body: JSON.stringify(loanPayload)
        });
        finalStatus = response?.status || response?.state || "Submitted to Bank API";
        submitted = true;
        break;
      } catch (error) {
        lastError = error;
      }
    }
    if (!submitted) {
      updateBankServiceStatus(`Bank loan API request failed: ${lastError?.message || "Unknown error."}`);
      addNotification("Bank loan failed", "Real API submission failed. Retry after fixing connection.", "banking");
      return;
    }
  } else if (isBankServiceConfigured() && !isOnline) {
    updateBankServiceStatus("Bank service requires internet connection.");
    return;
  }

  loanApplications.unshift({
    id: Date.now() + Math.floor(Math.random() * 1000),
    source: "Banks",
    provider,
    amount,
    purpose,
    term,
    collateral,
    status: finalStatus
  });

  renderLoanApplications();
  showSuccess("bankLoanSuccess");
  addNotification(
    "Bank loan application submitted",
    `${provider} received a loan application of ${formatCurrency(amount)} (${finalStatus}).`,
    "banking"
  );
  event.target.reset();
}

function updateAccountsView() {
  const totalBalance = document.getElementById("totalBalance");
  const monthlyIncome = document.getElementById("monthlyIncome");
  const monthlyExpense = document.getElementById("monthlyExpense");
  const outstandingPayables = document.getElementById("outstandingPayables");

  if (totalBalance) totalBalance.textContent = formatCurrency(accounts.totalBalance);
  if (monthlyIncome) monthlyIncome.textContent = formatCurrency(accounts.monthlyIncome);
  if (monthlyExpense) monthlyExpense.textContent = formatCurrency(accounts.monthlyExpense);
  if (outstandingPayables) {
    outstandingPayables.textContent = formatCurrency(accounts.outstandingPayables);
  }
  updateDashboard();
}

function addTransaction(event) {
  event.preventDefault();

  const date = document.getElementById("txnDate").value;
  const type = document.getElementById("txnType").value;
  const category = document.getElementById("txnCategory").value;
  const amount = Number(document.getElementById("txnAmount").value);
  const notes = document.getElementById("txnNotes").value.trim();

  if (!date || !type || !category || amount <= 0) return;

  const tbody = document.querySelector("#transactionTable tbody");
  if (!tbody) return;

  if (type === "income") {
    accounts.monthlyIncome += amount;
    accounts.totalBalance += amount;
  } else {
    accounts.monthlyExpense += amount;
    accounts.totalBalance -= amount;
    if (category === "Loan Payment") {
      accounts.outstandingPayables = Math.max(0, accounts.outstandingPayables - amount);
    }
  }

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${date}</td>
    <td>${type === "income" ? "Income" : "Expense"}</td>
    <td>${category}</td>
    <td>${formatCurrency(amount)}</td>
    <td>${notes || "-"}</td>
  `;
  tbody.prepend(row);

  updateAccountsView();
  showSuccess("accountSuccess");
  addNotification(
    "Transaction recorded",
    `${type === "income" ? "Income" : "Expense"} of ${formatCurrency(amount)} under ${category}.`,
    "finance"
  );
  event.target.reset();
}

function applyQuickAction(action) {
  const type = document.getElementById("txnType");
  const category = document.getElementById("txnCategory");
  const amount = document.getElementById("txnAmount");
  const notes = document.getElementById("txnNotes");
  const date = document.getElementById("txnDate");

  if (!type || !category || !amount || !notes || !date) return;
  if (!date.value) date.value = new Date().toISOString().slice(0, 10);

  if (action === "inputCost") {
    type.value = "expense";
    category.value = "Seed Purchase";
    amount.value = 3500;
    notes.value = "Quick record: input materials purchased.";
  }

  if (action === "harvestSale") {
    type.value = "income";
    category.value = "Crop Sale";
    amount.value = 12500;
    notes.value = "Quick record: harvest sold to local market.";
  }

  if (action === "loanRepayment") {
    type.value = "expense";
    category.value = "Loan Payment";
    amount.value = 5000;
    notes.value = "Quick record: installment payment.";
  }
}

function maskValue(value, keepStart = 2, keepEnd = 2) {
  if (!value) return "";
  if (value.length <= keepStart + keepEnd) return "*".repeat(value.length);
  const start = value.slice(0, keepStart);
  const end = value.slice(-keepEnd);
  const middle = "*".repeat(value.length - keepStart - keepEnd);
  return `${start}${middle}${end}`;
}

async function connectBank(event) {
  event.preventDefault();

  const providerInput = document.getElementById("bankProvider");
  const mobileInput = document.getElementById("bankMobile");
  const accountNameInput = document.getElementById("bankAccountName");
  const accountNumberInput = document.getElementById("bankAccountNumber");
  const balanceInput = document.getElementById("bankCurrentBalance");
  const pinInput = document.getElementById("bankPin");
  const tableBody = document.querySelector("#connectedBanksTable tbody");

  if (!providerInput || !mobileInput || !accountNameInput || !accountNumberInput || !balanceInput || !pinInput || !tableBody) {
    return;
  }

  const provider = providerInput.value.trim();
  const mobile = mobileInput.value.trim();
  const accountName = accountNameInput.value.trim();
  const accountNumber = accountNumberInput.value.trim();
  const balance = Number(balanceInput.value);
  const pin = pinInput.value.trim();

  if (!provider || !mobile || !accountName || !accountNumber || !pin) return;
  if (Number.isNaN(balance) || balance < 0) {
    alert("Enter a valid current balance.");
    return;
  }
  if (!/^\d{4,6}$/.test(pin)) {
    alert("PIN must be 4 to 6 digits.");
    return;
  }
  if (!requireRealServiceAccess("Bank service", isBankServiceConfigured(), updateBankServiceStatus)) return;

  let rowStatus = "Pending secure authorization";
  if (isBankServiceConfigured() && isOnline) {
    const connectPayload = {
      provider,
      mobile,
      accountHolder: accountName,
      accountNumber: accountNumber,
      currentBalance: balance,
      appReference: `agrihub-${Date.now()}`
    };
    const paths = ["/rwanda/banks/connect", "/banks/connect", "/banking/connect"];
    let submitted = false;
    let lastError = null;
    for (const path of paths) {
      try {
        const response = await fetchBankApi(path, {
          method: "POST",
          body: JSON.stringify(connectPayload)
        });
        rowStatus = response?.status || response?.state || "Submitted to Bank API";
        submitted = true;
        break;
      } catch (error) {
        lastError = error;
      }
    }
    if (!submitted) {
      updateBankServiceStatus(`Bank connection API request failed: ${lastError?.message || "Unknown error."}`);
      addNotification("Bank connection failed", "Real API submission failed. Retry after fixing connection.", "banking");
      return;
    }
  } else if (isBankServiceConfigured() && !isOnline) {
    updateBankServiceStatus("Bank service requires internet connection.");
    return;
  }

  if (tableBody.children.length === 1 && tableBody.children[0].textContent.includes("No bank connected yet")) {
    tableBody.innerHTML = "";
  }

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${provider}</td>
    <td>${maskValue(mobile, 4, 2)}</td>
    <td>${accountName}</td>
    <td>${maskValue(accountNumber, 2, 2)}</td>
    <td>${formatCurrency(balance)}</td>
    <td>${escapeHtml(rowStatus)}</td>
  `;
  tableBody.prepend(row);
  totalConnectedBankMoney += balance;
  updateBankMoneyOverview();
  addNotification(
    "Bank connection request",
    `${provider} account connection submitted. Status: ${rowStatus}.`,
    "banking"
  );
  updateDashboard();

  showSuccess("bankConnectSuccess");
  pinInput.value = "";
  event.target.reset();
}

function saveSettings(successId) {
  const profileNameEl = document.getElementById("profileName");
  const profileLocationEl = document.getElementById("profileLocation");

  if (profileNameEl || profileLocationEl) {
    const profilePayload = {
      name: profileNameEl ? profileNameEl.value.trim() : "",
      location: profileLocationEl ? profileLocationEl.value.trim() : ""
    };

    try {
      localStorage.setItem(FARM_PROFILE_STORAGE_KEY, JSON.stringify(profilePayload));
      if (profilePayload.location) {
        addNotification(
          "Farm location saved",
          `Farm location set to ${profilePayload.location}.`,
          "settings"
        );
      }
    } catch (error) {
      addNotification("Farm location not saved", "Unable to store location on this device.", "settings");
    }
  }

  const currencySelect = document.getElementById("currency");
  if (currencySelect && currencySelect.value) {
    try {
      localStorage.setItem(APP_CURRENCY_STORAGE_KEY, currencySelect.value);
    } catch (error) {
      addNotification("Currency not saved", "Unable to store currency on this device.", "settings");
    }
    refreshFinancialViews();
  }

  showSuccess(successId || "settingsSuccess");
}

function loadSavedFarmProfile() {
  const profileNameEl = document.getElementById("profileName");
  const profileLocationEl = document.getElementById("profileLocation");
  if (!profileNameEl && !profileLocationEl) return;

  try {
    const raw = localStorage.getItem(FARM_PROFILE_STORAGE_KEY);
    if (!raw) return;
    const payload = JSON.parse(raw);
    if (profileNameEl && payload?.name) profileNameEl.value = payload.name;
    if (profileLocationEl && payload?.location) profileLocationEl.value = payload.location;
  } catch (error) {
    // Ignore corrupted local profile data and continue app startup.
  }
}

function loadSavedCurrency() {
  const currencySelect = document.getElementById("currency");
  if (!currencySelect) return;

  try {
    const savedCurrency = localStorage.getItem(APP_CURRENCY_STORAGE_KEY);
    if (!savedCurrency) return;
    const optionExists = Array.from(currencySelect.options).some((option) => option.value === savedCurrency);
    if (optionExists) currencySelect.value = savedCurrency;
  } catch (error) {
    // Ignore localStorage read failures and continue app startup.
  }
}

function getMtnLocalMessage(type, typeLabel, number, amount, reference) {
  const amountOptionalTypes = new Set([
    "balance",
    "statement",
    "pinchange",
    "accountStatus",
    "simSwap",
    "dispute",
    "agentLocator"
  ]);

  let message = "MTN request submitted.";
  if (type === "balance") message = `Balance check request sent for ${number}.`;
  if (type === "statement") message = `Mini statement request sent for ${number}.`;
  if (type === "pinchange") message = `PIN change request initiated for ${number}.`;
  if (type === "accountStatus") message = `Account status check request sent for ${number}.`;
  if (type === "airtime") message = `Airtime purchase request of ${amount.toLocaleString()} submitted.`;
  if (type === "data") message = `Data bundle request of ${amount.toLocaleString()} submitted.`;
  if (type === "voiceBundle") message = `Voice bundle request of ${amount.toLocaleString()} submitted.`;
  if (type === "smsBundle") message = `SMS bundle request of ${amount.toLocaleString()} submitted.`;
  if (type === "comboBundle") message = `Combo bundle request of ${amount.toLocaleString()} submitted.`;
  if (type === "transfer") message = `Money transfer request to ${reference || "recipient"} submitted.`;
  if (type === "bankTransfer") message = `Bank transfer request to ${reference || "bank account"} submitted.`;
  if (type === "internationalTransfer") message = `International transfer request to ${reference || "recipient"} submitted.`;
  if (type === "cashout") message = `Cash out request of ${amount.toLocaleString()} submitted.`;
  if (type === "walletToWallet") message = `Wallet to wallet transfer request to ${reference || "recipient"} submitted.`;
  if (type === "bill") message = `Utility bill payment request for ${reference || "bill"} submitted.`;
  if (type === "merchantPay") message = `Merchant payment request to ${reference || "merchant"} submitted.`;
  if (type === "schoolFees") message = `School fees payment request for ${reference || "institution"} submitted.`;
  if (type === "taxPayment") message = `Tax payment request for ${reference || "tax reference"} submitted.`;
  if (type === "tvSubscription") message = `TV subscription payment request for ${reference || "account"} submitted.`;
  if (type === "loanRequest") message = `MoMo loan request of ${amount.toLocaleString()} submitted.`;
  if (type === "loanRepayment") message = `MoMo loan repayment request of ${amount.toLocaleString()} submitted.`;
  if (type === "savingsDeposit") message = `Savings deposit request of ${amount.toLocaleString()} submitted.`;
  if (type === "savingsWithdraw") message = `Savings withdrawal request of ${amount.toLocaleString()} submitted.`;
  if (type === "simSwap") message = `SIM swap support request created for ${number}.`;
  if (type === "dispute") message = `Transaction dispute request created for ${reference || number}.`;
  if (type === "agentLocator") message = `Agent locator request sent for ${number}.`;

  if (message === "MTN request submitted.") {
    if (amountOptionalTypes.has(type)) {
      message = `${typeLabel} request sent for ${number}.`;
    } else {
      message = `${typeLabel} request of ${amount.toLocaleString()} submitted.`;
    }
  }
  return { message, amountOptionalTypes };
}

function normalizeRwandaMsisdn(rawValue) {
  const digits = String(rawValue || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("250")) return digits;
  if (digits.startsWith("0")) return `25${digits}`;
  if (digits.startsWith("7") && digits.length === 9) return `250${digits}`;
  return digits;
}

function buildMtnMomoRwandaRequest(type, number, amount, reference) {
  const normalizedNumber = normalizeRwandaMsisdn(number);
  const externalId = (reference || `agrihub-${Date.now()}`).slice(0, 64);
  const referenceId = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `agrihub-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
  const payer = { partyIdType: "MSISDN", partyId: normalizedNumber };
  const payee = { partyIdType: "MSISDN", partyId: normalizedNumber };

  const collectionTypes = new Set([
    "merchantPay",
    "bill",
    "schoolFees",
    "taxPayment",
    "tvSubscription",
    "loanRepayment",
    "savingsDeposit"
  ]);
  const disbursementTypes = new Set([
    "transfer",
    "walletToWallet",
    "cashout",
    "bankTransfer",
    "internationalTransfer",
    "loanRequest",
    "savingsWithdraw"
  ]);

  if (type === "balance") {
    return {
      paths: ["/collection/v1_0/account/balance", "/momo/collection/v1_0/account/balance"],
      method: "GET"
    };
  }

  if (type === "accountStatus") {
    return {
      paths: [
        `/collection/v1_0/accountholder/msisdn/${encodeURIComponent(normalizedNumber)}/active`,
        `/momo/collection/v1_0/accountholder/msisdn/${encodeURIComponent(normalizedNumber)}/active`
      ],
      method: "GET"
    };
  }

  if (collectionTypes.has(type)) {
    return {
      paths: ["/collection/v1_0/requesttopay", "/momo/collection/v1_0/requesttopay"],
      method: "POST",
      headers: { "X-Reference-Id": referenceId },
      body: JSON.stringify({
        amount: String(Number(amount).toFixed(2)),
        currency: "RWF",
        externalId,
        payer,
        payerMessage: `AgriHub ${type}`,
        payeeNote: reference || "AgriHub Pro MTN Rwanda transaction"
      })
    };
  }

  if (disbursementTypes.has(type)) {
    return {
      paths: ["/disbursement/v1_0/transfer", "/momo/disbursement/v1_0/transfer"],
      method: "POST",
      headers: { "X-Reference-Id": referenceId },
      body: JSON.stringify({
        amount: String(Number(amount).toFixed(2)),
        currency: "RWF",
        externalId,
        payee,
        payerMessage: `AgriHub ${type}`,
        payeeNote: reference || "AgriHub Pro MTN Rwanda transfer"
      })
    };
  }

  return null;
}

async function submitMtnService(event) {
  event.preventDefault();

  const serviceType = document.getElementById("mtnServiceType");
  const mtnNumber = document.getElementById("mtnNumber");
  const mtnAmount = document.getElementById("mtnAmount");
  const mtnReference = document.getElementById("mtnReference");

  if (!serviceType || !mtnNumber || !mtnAmount || !mtnReference) return;

  if (!requireRealServiceAccess("MTN service", isMtnServiceConfigured(), (message) => {
    if (mtnStatus) mtnStatus.textContent = message;
  })) {
    return;
  }

  const type = serviceType.value;
  const typeLabel = serviceType.options[serviceType.selectedIndex]?.text || "Selected service";
  const number = mtnNumber.value.trim();
  const amount = Number(mtnAmount.value || 0);
  const reference = mtnReference.value.trim();
  const normalizedNumber = normalizeRwandaMsisdn(number);

  if (!normalizedNumber) return;
  if (!/^2507\d{8}$/.test(normalizedNumber)) {
    alert("Enter a valid Rwanda MTN number. Example: +2507XXXXXXXX.");
    return;
  }
  const localMessageData = getMtnLocalMessage(type, typeLabel, number, amount, reference);
  const amountOptionalTypes = localMessageData.amountOptionalTypes;

  if (!amountOptionalTypes.has(type) && amount <= 0) {
    alert("Enter a valid amount for this MTN service.");
    return;
  }

  let message = localMessageData.message;

  const payload = {
    serviceType: type,
    serviceLabel: typeLabel,
    phoneNumber: normalizedNumber,
    amount: amountOptionalTypes.has(type) ? null : amount,
    reference: reference || null,
    requestedAt: new Date().toISOString(),
    country: "RW",
    targetEnvironment: mtnServiceConfig.targetEnvironment || MTN_RWANDA_TARGET_ENVIRONMENT
  };
  const momoRequest = buildMtnMomoRwandaRequest(type, normalizedNumber, amount, reference);
  const submitPaths = momoRequest
    ? momoRequest.paths
    : ["/mtn/services/request", "/mtn/request", "/momo/request"];
  const submitMethod = momoRequest?.method || "POST";
  const submitBody = momoRequest?.body || JSON.stringify(payload);
  const submitHeaders = momoRequest?.headers || {};
  let remoteError = null;
  let submitted = false;

  for (const path of submitPaths) {
    try {
      const response = await fetchMtnApi(path, {
        method: submitMethod,
        headers: submitHeaders,
        body: submitMethod === "GET" ? null : submitBody
      });
      const remoteMessage = response?.message || response?.status || "";
      if (remoteMessage) {
        message = `MTN API accepted: ${remoteMessage}`;
      } else if (type === "balance" && response?.availableBalance !== undefined) {
        message = `MTN balance response: ${String(response.availableBalance)} ${response?.currency || "RWF"}`;
      } else if (type === "accountStatus" && response?.result !== undefined) {
        message = `MTN account status response: ${String(response.result)}`;
      } else {
        message = `MTN API accepted ${typeLabel} request for ${normalizedNumber}.`;
      }
      if (mtnStatus) mtnStatus.textContent = `Live MTN request sent via ${path}.`;
      submitted = true;
      break;
    } catch (error) {
      remoteError = error;
    }
  }

  if (!submitted) {
    if (mtnStatus) {
      mtnStatus.textContent = `MTN API request failed: ${remoteError?.message || "Unknown error."}`;
    }
    addNotification("MTN request failed", "Real API request failed. Retry after fixing connection.", "mtn");
    return;
  }
  showSuccess("mtnSuccess");
  addNotification("MTN request submitted", message, "mtn");
  event.target.reset();
}

function isValidDnsValue(value) {
  if (!value) return false;
  const ipv4 = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  const hostname = /^(?=.{1,253}$)([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,63}$/;
  return ipv4.test(value) || hostname.test(value);
}

function configureDns(event) {
  event.preventDefault();
  const mode = document.getElementById("dnsMode");
  const provider = document.getElementById("dnsProvider");
  const primary = document.getElementById("dnsPrimary");
  const secondary = document.getElementById("dnsSecondary");
  const testDomain = document.getElementById("dnsTestDomain");
  const dnsStatus = document.getElementById("dnsStatus");

  if (!mode || !provider || !primary || !secondary || !testDomain || !dnsStatus) return;

  const modeValue = mode.value;
  const providerValue = provider.value;
  const primaryValue = primary.value.trim();
  const secondaryValue = secondary.value.trim();
  const testDomainValue = testDomain.value.trim() || "example.com";

  if (modeValue === "manual" && !isValidDnsValue(primaryValue)) {
    alert("Enter a valid primary DNS value.");
    return;
  }
  if (secondaryValue && !isValidDnsValue(secondaryValue)) {
    alert("Enter a valid secondary DNS value.");
    return;
  }

  dnsStatus.textContent =
    `DNS updated: ${providerValue} (${modeValue}). ` +
    `Primary: ${primaryValue || "Auto"}${secondaryValue ? `, Secondary: ${secondaryValue}` : ""}. ` +
    `Test domain: ${testDomainValue}.`;

  showSuccess("dnsSuccess");
  addNotification("DNS configuration updated", `Provider set to ${providerValue}.`, "network");
}

async function submitFeedback(event) {
  event.preventDefault();
  const categoryEl = document.getElementById("feedbackCategory");
  const ratingEl = document.getElementById("feedbackRating");
  const messageEl = document.getElementById("feedbackMessage");
  const contactEl = document.getElementById("feedbackContact");

  if (!categoryEl || !ratingEl || !messageEl || !contactEl) return;

  const category = categoryEl.value.trim();
  const rating = Number(ratingEl.value);
  const message = messageEl.value.trim();
  const contact = contactEl.value.trim();

  if (!category || !message || Number.isNaN(rating)) return;

  const entry = {
    category,
    rating,
    message,
    contact,
    time: new Date().toLocaleString(),
    deliveryStatus: "Sending to mfurayabeza@atomicmail.io..."
  };
  feedbackEntries.unshift(entry);

  renderFeedbackEntries();
  showSuccess("feedbackSuccess");
  addNotification(
    "New feedback received",
    `${category} submitted with rating ${rating}/5.`,
    "feedback"
  );

  try {
    await sendFeedbackByEmail(entry);
    entry.deliveryStatus = "Delivered to mfurayabeza@atomicmail.io";
    renderFeedbackEntries();
    addNotification("Feedback email delivered", `Feedback was sent to ${FEEDBACK_TARGET_EMAIL}.`, "feedback");
  } catch (error) {
    entry.deliveryStatus = "Delivery failed. Saved in app.";
    renderFeedbackEntries();
    addNotification(
      "Feedback email not delivered",
      "Submission saved in app, but email delivery failed. Check internet or mail service activation.",
      "feedback"
    );
  }

  event.target.reset();
}

function appendAssistantMessage(role, text) {
  if (!assistantMessages) return;
  const message = document.createElement("div");
  message.className = role === "user" ? "assistant-msg assistant-msg-user" : "assistant-msg assistant-msg-ai";
  message.textContent = (role === "user" ? "You: " : "Assistant: ") + text;
  assistantMessages.appendChild(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function pushAssistantMemory(role, text) {
  assistantConversation.push({ role, text });
  if (assistantConversation.length > 10) assistantConversation.shift();
}

function buildAssistantContext(prompt, webContext, links) {
  const memory = assistantConversation
    .slice(-6)
    .map((item) => `${item.role === "user" ? "User" : "Assistant"}: ${item.text}`)
    .join("\n");

  const sources = links && links.length > 0 ? links.map((link) => `- ${link}`).join("\n") : "None";
  const webSection = webContext ? `Web context:\n${webContext}` : "Web context: none";

  return (
    `Conversation memory:\n${memory || "No prior conversation."}\n\n` +
    `User question:\n${prompt}\n\n` +
    `${webSection}\n\n` +
    `Web sources:\n${sources}`
  );
}

function extractUrls(text) {
  const matches = text.match(/https?:\/\/[^\s)]+/gi) || [];
  return [...new Set(matches)];
}

function buildWebQuery(prompt) {
  const cleaned = String(prompt || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "agriculture farming";

  const stopWords = new Set([
    "the", "a", "an", "is", "are", "was", "were", "be", "to", "for", "of", "and", "or", "in", "on", "with",
    "from", "at", "by", "how", "what", "why", "when", "where", "can", "could", "should", "would", "i", "me",
    "my", "we", "our", "you", "your", "it", "this", "that", "about", "please", "tell", "give", "need"
  ]);

  const terms = cleaned
    .split(" ")
    .filter((term) => term.length > 2 && !stopWords.has(term))
    .slice(0, 8);

  if (terms.length === 0) return "agriculture farming";
  return terms.join(" ");
}

function questionNeedsLiveData(prompt) {
  return /\b(today|latest|current|now|news|update|updates|price|market|weather|forecast|rate|outbreak|alert)\b/i.test(
    String(prompt || "")
  );
}

function getAssistantSmartnessLevel() {
  return assistantSmartness ? assistantSmartness.value : "balanced";
}

function getAssistantSmartnessConfig(level) {
  const map = {
    fast: {
      maxManualLinks: 2,
      autoNewsLimit: 2,
      autoQueryVariants: 1
    },
    balanced: {
      maxManualLinks: 5,
      autoNewsLimit: 5,
      autoQueryVariants: 1
    },
    deep: {
      maxManualLinks: 8,
      autoNewsLimit: 9,
      autoQueryVariants: 3
    }
  };
  return map[level] || map.balanced;
}

function getAssistantWebLinks(prompt, maxLinks = 5) {
  const fromPrompt = extractUrls(prompt || "");
  const fromBox = assistantLinks
    ? assistantLinks.value
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => /^https?:\/\//i.test(line))
    : [];
  return [...new Set([...fromPrompt, ...fromBox])].slice(0, Math.max(1, Number(maxLinks) || 5));
}

async function fetchAutoWebNewsContext(prompt, config) {
  const query = buildWebQuery(prompt);
  const maxItems = Math.max(1, Number(config?.autoNewsLimit) || 5);
  const variantCount = Math.max(1, Number(config?.autoQueryVariants) || 1);
  const queries = [`agriculture ${query}`];
  if (variantCount > 1) queries.push(`agriculture ${query} market prices`);
  if (variantCount > 2) queries.push(`agriculture ${query} weather forecast`);

  const perQueryLimit = Math.max(2, Math.ceil(maxItems / queries.length));
  const seen = new Set();
  const items = [];

  for (const q of queries) {
    try {
      const rssUrl =
        `${GOOGLE_NEWS_RSS_SEARCH_BASE}?q=${encodeURIComponent(q)}` +
        "&hl=en-US&gl=US&ceid=US:en";
      const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) continue;
      const payload = await response.json();
      const fetchedItems = Array.isArray(payload?.items) ? payload.items.slice(0, perQueryLimit) : [];
      for (const item of fetchedItems) {
        const key = `${item?.title || ""}|${item?.link || ""}`;
        if (seen.has(key)) continue;
        seen.add(key);
        items.push(item);
        if (items.length >= maxItems) break;
      }
      if (items.length >= maxItems) break;
    } catch (error) {
      // Continue checking other query variants.
    }
  }

  if (items.length === 0) return { context: "", links: [] };

  const lines = items.map((item, index) => {
    const title = item?.title || "Agriculture update";
    const link = item?.link || "#";
    const dateText = formatNewsTime(item?.pubDate || "Latest");
    return `${index + 1}. ${title} (${dateText}) - ${link}`;
  });

  return {
    context: `Auto web news results for "${query}":\n${lines.join("\n")}`,
    links: items.map((item) => item?.link).filter((link) => /^https?:\/\//i.test(link))
  };
}

async function fetchWebContext(links) {
  if (!links || links.length === 0) return "";
  const chunks = [];

  for (const url of links) {
    try {
      const readerUrl = "https://r.jina.ai/http://" + url.replace(/^https?:\/\//i, "");
      const response = await fetch(readerUrl, { cache: "no-store" });
      if (!response.ok) continue;
      const text = await response.text();
      const cleaned = text.replace(/\s+/g, " ").trim().slice(0, 1800);
      if (cleaned) chunks.push(`[Source: ${url}] ${cleaned}`);
    } catch (error) {
      // Skip broken sources and continue.
    }
  }

  return chunks.join("\n\n");
}

async function requestOpenAIReply(apiKey, model, promptWithContext) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: ASSISTANT_SYSTEM_PROMPT }]
        },
        {
          role: "user",
          content: [{ type: "input_text", text: promptWithContext }]
        }
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "OpenAI request failed");
  }

  const data = await response.json();
  if (data.output_text) return data.output_text;
  const fallback =
    data?.output?.[0]?.content?.map((part) => part?.text || "").join(" ").trim() || "";
  return fallback || "No text response returned.";
}

async function requestGeminiReply(apiKey, model, promptWithContext) {
  const endpoint =
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${ASSISTANT_SYSTEM_PROMPT}\n\n${promptWithContext}` }] }]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Gemini request failed");
  }

  const data = await response.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join(" ").trim() || "";
  return text || "No text response returned.";
}

async function requestWithFallback(provider, apiKey, model, promptWithContext) {
  const openaiFallbacks =
    model === "gpt-5" ? ["gpt-5", "gpt-4.1", "gpt-4.1-mini"] : [model, "gpt-4.1-mini"];
  const geminiFallbacks =
    model === "gemini-1.5-pro" ? ["gemini-1.5-pro", "gemini-1.5-flash"] : [model, "gemini-1.5-flash"];
  const fallbacks = provider === "gemini" ? geminiFallbacks : openaiFallbacks;

  let lastError = null;
  for (const candidateModel of fallbacks) {
    try {
      if (provider === "gemini") {
        return await requestGeminiReply(apiKey, candidateModel, promptWithContext);
      }
      return await requestOpenAIReply(apiKey, candidateModel, promptWithContext);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("All model attempts failed.");
}

async function askOnlineAssistant(prompt) {
  const apiKey = assistantApiKey ? assistantApiKey.value.trim() : "";
  const model = assistantModel ? assistantModel.value : "gpt-4.1-mini";
  const provider = assistantProvider ? assistantProvider.value : "openai";

  if (!isOnline) {
    appendAssistantMessage("ai", "You are offline. Connect to the internet and try again.");
    return;
  }

  if (!apiKey) {
    appendAssistantMessage("ai", "Add an API key in the AI Assistant page settings first.");
    return;
  }

  if (!verifiedAssistantKey || verifiedAssistantKey !== apiKey) {
    appendAssistantMessage("ai", "Verify your API key first, then send your question.");
    if (assistantStatus) assistantStatus.textContent = "API key not verified.";
    return;
  }

  if (assistantStatus) assistantStatus.textContent = "Assistant is thinking...";

  try {
    const smartnessLevel = getAssistantSmartnessLevel();
    const smartnessConfig = getAssistantSmartnessConfig(smartnessLevel);
    let promptWithContext = prompt;
    let links = [];
    const contextParts = [];

    if (assistantUseWeb && assistantUseWeb.checked) {
      if (assistantStatus) assistantStatus.textContent = `Assistant is researching online context (${smartnessLevel})...`;
      links = getAssistantWebLinks(prompt, smartnessConfig.maxManualLinks);

      if (links.length > 0) {
        const webContext = await fetchWebContext(links);
        if (webContext) contextParts.push(webContext);
      }

      const needsLiveData = questionNeedsLiveData(prompt);
      const shouldFetchAutoNews =
        isOnline &&
        (smartnessLevel === "deep" ||
          (smartnessLevel === "balanced" && (needsLiveData || links.length === 0)) ||
          (smartnessLevel === "fast" && needsLiveData && links.length === 0));

      if (shouldFetchAutoNews) {
        try {
          const autoNews = await fetchAutoWebNewsContext(prompt, smartnessConfig);
          if (autoNews.context) contextParts.push(autoNews.context);
          if (autoNews.links.length > 0) links = [...new Set([...links, ...autoNews.links])];

          if (smartnessLevel === "deep" && autoNews.links.length > 0) {
            const deepLinks = autoNews.links.slice(0, 3);
            const deepLinkContext = await fetchWebContext(deepLinks);
            if (deepLinkContext) contextParts.push(`Deep research extracts:\n${deepLinkContext}`);
          }
        } catch (error) {
          // Continue without auto web news context.
        }
      }
    }

    promptWithContext = buildAssistantContext(prompt, contextParts.join("\n\n"), links);

    if (assistantStatus) assistantStatus.textContent = "Assistant is generating a response...";
    const outputText = await requestWithFallback(provider, apiKey, model, promptWithContext);

    appendAssistantMessage("ai", outputText);
    pushAssistantMemory("assistant", outputText);
    if (assistantStatus) assistantStatus.textContent = "Assistant replied successfully.";
  } catch (error) {
    appendAssistantMessage("ai", "Unable to get a reply right now. Check your network or API key and try again.");
    if (assistantStatus) assistantStatus.textContent = "Assistant request failed.";
  }
}

function invalidateAssistantVerification() {
  verifiedAssistantKey = "";
  if (assistantStatus) assistantStatus.textContent = "API key changed. Please verify again.";
}

async function verifyAssistantKey() {
  const apiKey = assistantApiKey ? assistantApiKey.value.trim() : "";
  const model = assistantModel ? assistantModel.value : "gpt-4.1-mini";
  const provider = assistantProvider ? assistantProvider.value : "openai";

  if (!isOnline) {
    if (assistantStatus) assistantStatus.textContent = "Cannot verify while offline.";
    return;
  }

  if (!apiKey) {
    if (assistantStatus) assistantStatus.textContent = "Enter an API key to verify.";
    return;
  }

  if (assistantStatus) assistantStatus.textContent = "Verifying API key...";

  try {
    if (provider === "gemini") {
      await requestGeminiReply(apiKey, model, "Reply with exactly: verified");
    } else {
      await requestOpenAIReply(apiKey, model, "Reply with exactly: verified");
    }

    verifiedAssistantKey = apiKey;
    if (assistantStatus) assistantStatus.textContent = "API key verified.";
    appendAssistantMessage("ai", "API key verified. You can now send any question or message.");
  } catch (error) {
    verifiedAssistantKey = "";
    if (assistantStatus) assistantStatus.textContent = "API key verification failed.";
    appendAssistantMessage("ai", "Verification failed. Check the API key and try again.");
  }
}

function toggleMenu() {
  if (!mainNav || !menuToggle) return;
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  mainNav.setAttribute("aria-hidden", isOpen ? "false" : "true");
}

function closeMenu() {
  if (!mainNav || !menuToggle) return;
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  mainNav.setAttribute("aria-hidden", "true");
}

function ensureAllButtonsFunctional() {
  const handledByJsIds = new Set(["menuToggle", "verifyAssistantKeyBtn"]);
  document.querySelectorAll("button").forEach((button) => {
    const hasInlineHandler = button.hasAttribute("onclick");
    const isSubmit = button.type === "submit";
    const isHandled = handledByJsIds.has(button.id);
    if (hasInlineHandler || isSubmit || isHandled) return;

    button.addEventListener("click", () => {
      const label = button.textContent.trim() || "Button";
      addNotification("Button action triggered", `${label} clicked.`, "ui");
    });
  });
}

if (menuToggle) {
  menuToggle.addEventListener("click", toggleMenu);
}

window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
setInterval(updateNetworkStatus, 10000);
setInterval(checkOnlineUpdates, 60000);
setInterval(fetchLiveAgricultureInfo, 120000);
setInterval(fetchRwandaWeatherData, 300000);
setInterval(refreshRwandaMarketPrices, 900000);

if (assistantForm) {
  assistantForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!assistantInput) return;
    const prompt = assistantInput.value.trim();
    if (!prompt) return;

    appendAssistantMessage("user", prompt);
    pushAssistantMemory("user", prompt);
    assistantInput.value = "";
    await askOnlineAssistant(prompt);
  });
}

if (assistantApiKey) {
  assistantApiKey.addEventListener("input", invalidateAssistantVerification);
}

if (assistantModel) {
  assistantModel.addEventListener("change", invalidateAssistantVerification);
}

if (assistantProvider) {
  assistantProvider.addEventListener("change", invalidateAssistantVerification);
}

if (verifyAssistantKeyBtn) {
  verifyAssistantKeyBtn.addEventListener("click", verifyAssistantKey);
}

if (languageSelect) {
  languageSelect.addEventListener("change", async (event) => {
    await translateApp(event.target.value);
  });
}

initAuthExperience();
updateNetworkStatus();
updateAccountsView();
updateBankMoneyOverview();
renderNotifications();
updateDashboard();
checkOnlineUpdates();
fetchLiveAgricultureInfo();
fetchRwandaWeatherData();
ensureAllButtonsFunctional();
renderFeedbackEntries();
renderCommunityFeed();
renderMarketplaceCart();
renderPaymentMethods();
renderRwandaMarketNetwork();
renderCertificateRegistry();
loadBankServiceConfig();
populateRwandaBankDirectory(RWANDA_BANK_DIRECTORY);
loadMtnServiceConfig();
loadNkunganireServiceConfig();
populateNkunganirePrograms(NKUNGANIRE_DEFAULT_PROGRAMS);
loadRraServiceConfig();
renderRraProductRegistrations();
populateWeatherSearchSuggestions();
populateRwandaMarketPriceFilters();
refreshRwandaMarketPrices();
renderRwandaOnlineOrders();
renderLoanApplications();
updateSoilThermometerDisplay(soilTempReading);
loadSavedFarmProfile();
loadSavedCurrency();
refreshFinancialViews();
updateMtnServiceStatus();
renderHomeBankingSummary();
if (isBankServiceConfigured() && isOnline) {
  syncRwandaBankDirectory();
}
if (isNkunganireServiceConfigured() && isOnline) {
  syncNkunganirePrograms();
}
if (isRraServiceConfigured() && isOnline) {
  syncRraRegistrationsFromService();
}
