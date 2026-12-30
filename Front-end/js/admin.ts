interface AdminWork {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

interface AdminWorksResponse {
  works: AdminWork[];
}

interface AdminQuote {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
}

interface AdminQuotesResponse {
  quotes: AdminQuote[];
}

interface AdminReview {
  id: string;
  name: string;
  location?: string;
  rating?: number;
  avatar: string;
  comment: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
}

interface AdminReviewsResponse {
  comments: AdminReview[];
}

interface AdminAnalyticsDaily {
  date: string;
  pageViews: number;
  uniqueVisitors: number;
}

interface AdminAnalyticsPage {
  path: string;
  pageViews: number;
}

interface AdminAnalyticsResponse {
  startDate: string;
  endDate: string;
  totals: {
    pageViews: number;
    uniqueVisitors: number;
  };
  daily: AdminAnalyticsDaily[];
  pages: AdminAnalyticsPage[];
}

interface AdminTeamMember {
  id: string;
  name: string;
  jobTitle: string;
  phone: string;
  role: "owner" | "employee";
  profilePhotoUrl: string | null;
}

interface AdminTeamResponse {
  team: AdminTeamMember[];
  profilePhotosEnabled: boolean;
}

const keyForm = document.getElementById("adminKeyForm");
const keyInput = document.getElementById("adminKey");
const adminPanel = document.getElementById("adminPanel");
const keyStatus = document.getElementById("keyStatus");
const workForm = document.getElementById("workForm");
const workStatus = document.getElementById("workStatus");
const adminWorksList = document.getElementById("adminWorksList");
const adminQuotesList = document.getElementById("adminQuotesList");
const quoteStatus = document.getElementById("quoteStatus");
const adminReviewsList = document.getElementById("adminReviewsList");
const pendingReviewStatusElement = document.getElementById("reviewStatus");
const logoutButton = document.getElementById("adminLogout");
const refreshQuotesButton = document.getElementById("refreshQuotes");
const refreshReviewsButton = document.getElementById("refreshReviews");
const analyticsStatus = document.getElementById("analyticsStatus");
const analyticsSummary = document.getElementById("analyticsSummary");
const analyticsDailyList = document.getElementById("analyticsDailyList");
const analyticsPagesList = document.getElementById("analyticsPagesList");
const analyticsRangeSelect = document.getElementById("analyticsRange");
const analyticsCustomDates = document.getElementById("analyticsCustomDates");
const analyticsStartDateInput = document.getElementById("analyticsStartDate");
const analyticsEndDateInput = document.getElementById("analyticsEndDate");
const refreshAnalyticsButton = document.getElementById("refreshAnalytics");
const applyAnalyticsRangeButton = document.getElementById(
  "applyAnalyticsRange",
);
const teamManagerToggle = document.getElementById("toggleTeamManager");
const teamManagerPanel = document.getElementById("teamManagementPanel");
const adminTeamList = document.getElementById("adminTeamList");
const employeeForm = document.getElementById("employeeForm");
const teamStatus = document.getElementById("teamStatus");
const employeePhotoInputElement = document.getElementById("employeePhoto");
const employeePhotoAvailabilityElement = document.getElementById(
  "employeePhotoAvailability",
);
const adminApiUrl = window.mmdApiUrl("/api/works");
const adminQuotesApiUrl = window.mmdApiUrl("/api/quotes");
const adminReviewsApiUrl = window.mmdApiUrl("/api/comments");
const adminAnalyticsApiUrl = window.mmdApiUrl("/api/analytics");
const adminTeamApiUrl = window.mmdApiUrl("/api/team");
let currentAdminKey = "";
const teamPhotoObjectUrls: string[] = [];

if (!(keyForm instanceof HTMLFormElement)) {
  throw new Error('The admin page is missing the "#adminKeyForm" form.');
}
if (!(keyInput instanceof HTMLInputElement)) {
  throw new Error('The admin page is missing the "#adminKey" field.');
}
if (!(adminPanel instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#adminPanel" section.');
}
if (!(keyStatus instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#keyStatus" status area.');
}
if (!(workForm instanceof HTMLFormElement)) {
  throw new Error('The admin page is missing the "#workForm" form.');
}
if (!(workStatus instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#workStatus" status area.');
}
if (!(adminWorksList instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#adminWorksList" list.');
}
if (!(adminQuotesList instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#adminQuotesList" list.');
}
if (!(quoteStatus instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#quoteStatus" status area.');
}
if (!(adminReviewsList instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#adminReviewsList" list.');
}
if (!(pendingReviewStatusElement instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#reviewStatus" status area.');
}
if (!(logoutButton instanceof HTMLButtonElement)) {
  throw new Error('The admin page is missing the "#adminLogout" button.');
}
if (!(refreshQuotesButton instanceof HTMLButtonElement)) {
  throw new Error('The admin page is missing the "#refreshQuotes" button.');
}
if (!(refreshReviewsButton instanceof HTMLButtonElement)) {
  throw new Error('The admin page is missing the "#refreshReviews" button.');
}
if (!(analyticsStatus instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#analyticsStatus" status area.');
}
if (!(analyticsSummary instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#analyticsSummary" area.');
}
if (!(analyticsDailyList instanceof HTMLOListElement)) {
  throw new Error('The admin page is missing the "#analyticsDailyList" list.');
}
if (!(analyticsPagesList instanceof HTMLOListElement)) {
  throw new Error('The admin page is missing the "#analyticsPagesList" list.');
}
if (!(analyticsRangeSelect instanceof HTMLSelectElement)) {
  throw new Error('The admin page is missing the "#analyticsRange" selector.');
}
if (!(analyticsCustomDates instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#analyticsCustomDates" fields.');
}
if (!(analyticsStartDateInput instanceof HTMLInputElement)) {
  throw new Error('The admin page is missing the "#analyticsStartDate" field.');
}
if (!(analyticsEndDateInput instanceof HTMLInputElement)) {
  throw new Error('The admin page is missing the "#analyticsEndDate" field.');
}
if (!(refreshAnalyticsButton instanceof HTMLButtonElement)) {
  throw new Error('The admin page is missing the "#refreshAnalytics" button.');
}
if (!(applyAnalyticsRangeButton instanceof HTMLButtonElement)) {
  throw new Error('The admin page is missing the "#applyAnalyticsRange" button.');
}
if (!(teamManagerToggle instanceof HTMLButtonElement)) {
  throw new Error('The admin page is missing the "#toggleTeamManager" button.');
}
if (!(teamManagerPanel instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#teamManagementPanel" section.');
}
if (!(adminTeamList instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#adminTeamList" list.');
}
if (!(employeeForm instanceof HTMLFormElement)) {
  throw new Error('The admin page is missing the "#employeeForm" form.');
}
if (!(teamStatus instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#teamStatus" status area.');
}
if (!(employeePhotoInputElement instanceof HTMLInputElement)) {
  throw new Error('The admin page is missing the "#employeePhoto" field.');
}
if (!(employeePhotoAvailabilityElement instanceof HTMLElement)) {
  throw new Error('The admin page is missing the "#employeePhotoAvailability" status.');
}

const adminKeyForm: HTMLFormElement = keyForm;
const adminKeyInput: HTMLInputElement = keyInput;
const adminPanelElement: HTMLElement = adminPanel;
const adminKeyStatus: HTMLElement = keyStatus;
const adminWorkForm: HTMLFormElement = workForm;
const adminWorkStatus: HTMLElement = workStatus;
const adminWorksContainer: HTMLElement = adminWorksList;
const adminQuotesContainer: HTMLElement = adminQuotesList;
const adminQuoteStatus: HTMLElement = quoteStatus;
const adminReviewsContainer: HTMLElement = adminReviewsList;
const adminReviewStatus: HTMLElement = pendingReviewStatusElement;
const adminLogoutButton: HTMLButtonElement = logoutButton;
const adminRefreshQuotesButton: HTMLButtonElement = refreshQuotesButton;
const adminRefreshReviewsButton: HTMLButtonElement = refreshReviewsButton;
const adminAnalyticsStatus: HTMLElement = analyticsStatus;
const adminAnalyticsSummary: HTMLElement = analyticsSummary;
const adminAnalyticsDailyList: HTMLOListElement = analyticsDailyList;
const adminAnalyticsPagesList: HTMLOListElement = analyticsPagesList;
const adminAnalyticsRangeSelect: HTMLSelectElement = analyticsRangeSelect;
const adminAnalyticsCustomDates: HTMLElement = analyticsCustomDates;
const adminAnalyticsStartDate: HTMLInputElement = analyticsStartDateInput;
const adminAnalyticsEndDate: HTMLInputElement = analyticsEndDateInput;
const adminRefreshAnalyticsButton: HTMLButtonElement = refreshAnalyticsButton;
const adminApplyAnalyticsRangeButton: HTMLButtonElement =
  applyAnalyticsRangeButton;
const adminTeamManagerToggle: HTMLButtonElement = teamManagerToggle;
const adminTeamManagerPanel: HTMLElement = teamManagerPanel;
const adminTeamContainer: HTMLElement = adminTeamList;
const adminEmployeeForm: HTMLFormElement = employeeForm;
const adminTeamStatus: HTMLElement = teamStatus;
const adminEmployeePhotoInput: HTMLInputElement = employeePhotoInputElement;
const adminEmployeePhotoAvailability: HTMLElement =
  employeePhotoAvailabilityElement;
const initialAnalyticsEndDate = new Date().toISOString().slice(0, 10);
const initialAnalyticsStartDate = new Date(
  `${initialAnalyticsEndDate}T00:00:00.000Z`,
);
initialAnalyticsStartDate.setUTCDate(initialAnalyticsStartDate.getUTCDate() - 29);
adminAnalyticsStartDate.value = initialAnalyticsStartDate
  .toISOString()
  .slice(0, 10);
adminAnalyticsEndDate.value = initialAnalyticsEndDate;
adminAnalyticsStartDate.max = initialAnalyticsEndDate;
adminAnalyticsEndDate.max = initialAnalyticsEndDate;

const workImage = adminWorkForm.querySelector<HTMLInputElement>("#workImage");
const uploadButton = adminWorkForm.querySelector<HTMLButtonElement>(
  'button[type="submit"]',
);
const employeeAddButton = adminEmployeeForm.querySelector<HTMLButtonElement>(
  'button[type="submit"]',
);

if (!workImage) {
  throw new Error("The recent-work form is missing its photo field.");
}
if (!employeeAddButton) {
  throw new Error("The employee form is missing its submit button.");
}

function isAdminWork(value: unknown): value is AdminWork {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.category === "string" &&
    typeof record.description === "string" &&
    typeof record.imageUrl === "string" &&
    typeof record.createdAt === "string"
  );
}

function isAdminTeamMember(value: unknown): value is AdminTeamMember {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.name === "string" &&
    typeof record.jobTitle === "string" &&
    typeof record.phone === "string" &&
    (record.role === "owner" || record.role === "employee") &&
    (record.profilePhotoUrl === null ||
      typeof record.profilePhotoUrl === "string")
  );
}

function isAdminTeamResponse(value: unknown): value is AdminTeamResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  if (
    !Array.isArray(record.team) ||
    !record.team.every(isAdminTeamMember) ||
    typeof record.profilePhotosEnabled !== "boolean"
  ) {
    return false;
  }
  const team = record.team;
  return team[0]?.role === "owner" &&
    team.filter((member) => member.role === "owner").length === 1;
}

function isAdminWorksResponse(value: unknown): value is AdminWorksResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return Array.isArray(record.works) && record.works.every(isAdminWork);
}

function isAdminQuote(value: unknown): value is AdminQuote {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.name === "string" &&
    typeof record.email === "string" &&
    typeof record.phone === "string" &&
    typeof record.service === "string" &&
    typeof record.message === "string" &&
    typeof record.createdAt === "string"
  );
}

function isAdminQuotesResponse(value: unknown): value is AdminQuotesResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return Array.isArray(record.quotes) && record.quotes.every(isAdminQuote);
}

function isAdminReview(value: unknown): value is AdminReview {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.name === "string" &&
    (record.location === undefined || typeof record.location === "string") &&
    (record.rating === undefined ||
      (typeof record.rating === "number" &&
        Number.isInteger(record.rating) &&
        record.rating >= 1 &&
        record.rating <= 5)) &&
    typeof record.avatar === "string" &&
    (["🙂", "😊", "😎", "🤗", "🎨", "🏠", "🌟"].includes(record.avatar) ||
      /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(record.avatar)) &&
    typeof record.comment === "string" &&
    typeof record.createdAt === "string" &&
    (record.status === "pending" ||
      record.status === "approved" ||
      record.status === "rejected")
  );
}

function isAdminReviewsResponse(value: unknown): value is AdminReviewsResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return Array.isArray(record.comments) && record.comments.every(isAdminReview);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isAdminAnalyticsDaily(value: unknown): value is AdminAnalyticsDaily {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.date === "string" &&
    isNonNegativeInteger(record.pageViews) &&
    isNonNegativeInteger(record.uniqueVisitors)
  );
}

function isAdminAnalyticsPage(value: unknown): value is AdminAnalyticsPage {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.path === "string" &&
    isNonNegativeInteger(record.pageViews)
  );
}

function isAdminAnalyticsResponse(
  value: unknown,
): value is AdminAnalyticsResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  if (
    typeof record.startDate !== "string" ||
    typeof record.endDate !== "string" ||
    typeof record.totals !== "object" ||
    record.totals === null ||
    !Array.isArray(record.daily) ||
    !record.daily.every(isAdminAnalyticsDaily) ||
    !Array.isArray(record.pages) ||
    !record.pages.every(isAdminAnalyticsPage)
  ) {
    return false;
  }
  const totals = record.totals as Record<string, unknown>;
  return (
    isNonNegativeInteger(totals.pageViews) &&
    isNonNegativeInteger(totals.uniqueVisitors)
  );
}

function getAdminKey(): string {
  return currentAdminKey;
}

function clearAdminTeam(): void {
  for (const objectUrl of teamPhotoObjectUrls) {
    URL.revokeObjectURL(objectUrl);
  }
  teamPhotoObjectUrls.length = 0;
  adminTeamContainer.replaceChildren();
  adminEmployeeForm.reset();
  adminTeamManagerPanel.hidden = true;
  adminTeamManagerToggle.setAttribute("aria-expanded", "false");
  window.mmdSetTranslatedText(
    adminTeamManagerToggle,
    "Show team manager",
  );
  window.mmdSetTranslatedText(adminTeamStatus, "");
}

function setAuthenticated(isAuthenticated: boolean): void {
  adminKeyForm.hidden = isAuthenticated;
  adminPanelElement.hidden = !isAuthenticated;
  if (isAuthenticated) {
    window.mmdSetTranslatedText(adminKeyStatus, "");
  } else {
    clearAdminTeam();
  }
}

async function throwApiError(response: Response): Promise<never> {
  let message = window.mmdTranslateText("The server returned {status}.", {
    status: response.status,
  });
  try {
    const payload: unknown = await response.json();
    if (
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string"
    ) {
      message = payload.error;
    }
  } catch (error) {
    console.error("Could not read the API error response:", error);
  }

  if (response.status === 401) {
    currentAdminKey = "";
    setAuthenticated(false);
  }
  throw new Error(message);
}

async function requestJson(
  url: string,
  options: RequestInit = {},
): Promise<unknown> {
  const headers = new Headers(options.headers);
  headers.set("X-Admin-Key", getAdminKey());
  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    await throwApiError(response);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function requestBlob(url: string): Promise<Blob> {
  const headers = new Headers();
  headers.set("X-Admin-Key", getAdminKey());
  const response = await fetch(url, { headers });
  if (!response.ok) {
    await throwApiError(response);
  }
  return response.blob();
}

function getAnalyticsDateRange(): {
  startDate: string;
  endDate: string;
} | null {
  const endDate = new Date().toISOString().slice(0, 10);
  if (adminAnalyticsRangeSelect.value !== "custom") {
    const days = Number(adminAnalyticsRangeSelect.value);
    if (![7, 30, 365].includes(days)) {
      return null;
    }
    const start = new Date(`${endDate}T00:00:00.000Z`);
    start.setUTCDate(start.getUTCDate() - days + 1);
    return { startDate: start.toISOString().slice(0, 10), endDate };
  }

  const startDate = adminAnalyticsStartDate.value;
  const customEndDate = adminAnalyticsEndDate.value;
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (
    !datePattern.test(startDate) ||
    !datePattern.test(customEndDate) ||
    startDate > customEndDate ||
    customEndDate > endDate
  ) {
    return null;
  }

  const dayCount =
    Math.floor(
      (Date.parse(`${customEndDate}T00:00:00.000Z`) -
        Date.parse(`${startDate}T00:00:00.000Z`)) /
        86_400_000,
    ) + 1;
  if (dayCount > 365) {
    return null;
  }
  return { startDate, endDate: customEndDate };
}

function renderAdminAnalytics(analytics: AdminAnalyticsResponse): void {
  adminAnalyticsSummary.replaceChildren();
  for (const [label, count] of [
    ["Page views", analytics.totals.pageViews],
    ["Estimated visitors", analytics.totals.uniqueVisitors],
  ] as const) {
    const card = document.createElement("article");
    card.className = "analytics-card";
    const heading = document.createElement("h3");
    window.mmdSetTranslatedText(heading, label);
    const value = document.createElement("strong");
    value.textContent = count.toLocaleString();
    value.setAttribute("translate", "no");
    card.append(heading, value);
    adminAnalyticsSummary.append(card);
  }

  adminAnalyticsDailyList.replaceChildren();
  const maximumViews = Math.max(
    1,
    ...analytics.daily.map((day) => day.pageViews),
  );
  for (const day of [...analytics.daily].reverse()) {
    const item = document.createElement("li");
    item.className = "analytics-daily-row";
    const date = document.createElement("time");
    date.dateTime = day.date;
    date.textContent = new Date(`${day.date}T00:00:00.000Z`).toLocaleDateString(
      undefined,
      { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" },
    );
    date.setAttribute("translate", "no");

    const progress = document.createElement("progress");
    progress.max = maximumViews;
    progress.value = day.pageViews;
    progress.setAttribute(
      "aria-label",
      window.mmdTranslateText("Page views: {count}", {
        count: day.pageViews,
      }),
    );

    const counts = document.createElement("span");
    counts.className = "analytics-daily-count";
    window.mmdSetTranslatedText(
      counts,
      "{views} views · {visitors} browsers",
      {
        views: day.pageViews.toLocaleString(),
        visitors: day.uniqueVisitors.toLocaleString(),
      },
    );
    item.append(date, progress, counts);
    adminAnalyticsDailyList.append(item);
  }

  adminAnalyticsPagesList.replaceChildren();
  if (analytics.pages.length === 0) {
    const empty = document.createElement("li");
    window.mmdSetTranslatedText(empty, "No page views for this range.");
    adminAnalyticsPagesList.append(empty);
    return;
  }
  for (const page of analytics.pages) {
    const item = document.createElement("li");
    const path = document.createElement("span");
    path.textContent = page.path;
    path.setAttribute("translate", "no");
    const count = document.createElement("span");
    window.mmdSetTranslatedText(count, "{count} views", {
      count: page.pageViews.toLocaleString(),
    });
    item.append(path, count);
    adminAnalyticsPagesList.append(item);
  }
}

async function loadAdminAnalytics(
  range: { startDate: string; endDate: string },
): Promise<void> {
  adminRefreshAnalyticsButton.disabled = true;
  window.mmdSetTranslatedText(adminAnalyticsStatus, "Loading website analytics...");
  try {
    const parameters = new URLSearchParams({
      start: range.startDate,
      end: range.endDate,
    });
    const result = await requestJson(
      `${adminAnalyticsApiUrl}?${parameters.toString()}`,
    );
    if (!isAdminAnalyticsResponse(result)) {
      throw new Error("The server returned analytics in an unexpected format.");
    }
    renderAdminAnalytics(result);
    window.mmdSetTranslatedText(
      adminAnalyticsStatus,
      "Showing data from {start} through {end}.",
      { start: result.startDate, end: result.endDate },
    );
  } catch (error) {
    console.error("Could not load website analytics:", error);
    window.mmdSetTranslatedText(
      adminAnalyticsStatus,
      "Could not load website analytics. {message}",
      {
        message:
          error instanceof Error ? error.message : "Please try again.",
      },
    );
  } finally {
    adminRefreshAnalyticsButton.disabled = false;
  }
}

function loadSelectedAnalyticsRange(): void {
  const range = getAnalyticsDateRange();
  if (!range) {
    window.mmdSetTranslatedText(
      adminAnalyticsStatus,
      "Choose a valid date range of up to 365 days ending today or earlier.",
    );
    return;
  }
  void loadAdminAnalytics(range);
}

function renderAdminWorks(works: AdminWork[]): void {
  adminWorksContainer.replaceChildren();

  if (works.length === 0) {
    const empty = document.createElement("p");
    window.mmdSetTranslatedText(empty, "No recent work has been posted yet.");
    adminWorksContainer.append(empty);
    return;
  }

  for (const work of works) {
    const item = document.createElement("article");
    item.className = "admin-work-item";

    const image = document.createElement("img");
    image.src = window.mmdApiUrl(work.imageUrl);
    image.alt = work.title;
    image.width = 768;
    image.height = 1024;
    image.loading = "lazy";
    image.setAttribute("translate", "no");

    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = work.title;
    title.setAttribute("translate", "no");
    const category = document.createElement("p");
    category.textContent = work.category;
    category.setAttribute("translate", "no");
    details.append(title, category);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "btn btn-danger";
    window.mmdSetTranslatedText(removeButton, "Delete");
    removeButton.addEventListener("click", async () => {
      if (
        !window.confirm(
          window.mmdTranslateText('Delete "{title}" from recent work?', {
            title: work.title,
          }),
        )
      ) {
        return;
      }

      removeButton.disabled = true;
      window.mmdSetTranslatedText(adminWorkStatus, "Deleting project...");
      try {
        await requestJson(`${adminApiUrl}/${encodeURIComponent(work.id)}`, {
          method: "DELETE",
        });
        await loadAdminWorks();
        window.mmdSetTranslatedText(adminWorkStatus, "Project deleted.");
      } catch (error) {
        console.error("Could not delete recent work:", error);
        window.mmdSetTranslatedText(
          adminWorkStatus,
          error instanceof Error ? error.message : "Could not delete the project.",
        );
      } finally {
        removeButton.disabled = false;
      }
    });

    item.append(image, details, removeButton);
    adminWorksContainer.append(item);
  }
}

async function loadAdminWorks(): Promise<void> {
  const result = await requestJson(adminApiUrl);
  if (!isAdminWorksResponse(result)) {
    throw new Error("The server returned recent work in an unexpected format.");
  }
  renderAdminWorks(result.works);
}

function createTeamField(
  labelText: string,
  id: string,
  name: string,
  type: string,
  value = "",
  required = false,
  accept?: string,
): HTMLDivElement {
  const group = document.createElement("div");
  group.className = "form-group";
  const label = document.createElement("label");
  label.htmlFor = id;
  window.mmdSetTranslatedText(label, labelText);
  const input = document.createElement("input");
  input.id = id;
  input.name = name;
  input.type = type;
  input.required = required;
  if (type === "file") {
    input.accept = accept ?? "";
  } else {
    input.value = value;
  }
  if (name === "name") {
    input.maxLength = 120;
    input.autocomplete = "name";
  } else if (name === "jobTitle") {
    input.maxLength = 80;
  } else if (name === "phone") {
    input.maxLength = 40;
    input.autocomplete = "tel";
  }
  group.append(label, input);
  return group;
}

async function renderAdminTeam(
  team: AdminTeamMember[],
  profilePhotosEnabled: boolean,
): Promise<void> {
  for (const objectUrl of teamPhotoObjectUrls) {
    URL.revokeObjectURL(objectUrl);
  }
  teamPhotoObjectUrls.length = 0;
  adminTeamContainer.replaceChildren();

  for (const member of team) {
    const item = document.createElement("article");
    item.className = `admin-team-member${member.role === "owner" ? " admin-team-owner" : ""}`;

    const heading = document.createElement("div");
    heading.className = "admin-team-card-heading";
    const avatar = document.createElement("div");
    avatar.className = "admin-team-avatar";
    avatar.setAttribute("aria-hidden", "true");
    if (profilePhotosEnabled && member.profilePhotoUrl) {
      const image = document.createElement("img");
      image.src = URL.createObjectURL(
        await requestBlob(window.mmdApiUrl(member.profilePhotoUrl)),
      );
      image.alt = "";
      teamPhotoObjectUrls.push(image.src);
      avatar.append(image);
    } else {
      avatar.textContent = (member.name.trim().charAt(0) || "M").toUpperCase();
    }

    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent =
      member.name || (member.role === "owner" ? "Owner" : "Team member");
    name.setAttribute("translate", "no");
    const role = document.createElement("span");
    role.className = "admin-team-role";
    window.mmdSetTranslatedText(
      role,
      member.role === "owner" ? "Owner" : "Employee",
    );
    details.append(name, role);

    if (member.jobTitle) {
      const jobTitle = document.createElement("p");
      jobTitle.textContent = member.jobTitle;
      jobTitle.setAttribute("translate", "no");
      details.append(jobTitle);
    }
    if (member.phone) {
      const phone = document.createElement("p");
      window.mmdSetTranslatedText(phone, "Phone: {phone}", {
        phone: member.phone,
      });
      details.append(phone);
    }
    heading.append(avatar, details);
    item.append(heading);

    if (member.role === "owner") {
      const form = document.createElement("form");
      form.className = "contact-form admin-team-profile-form";
      const formHeading = document.createElement("h3");
      window.mmdSetTranslatedText(formHeading, "Edit owner profile");
      const nameField = createTeamField(
        "Owner name",
        "ownerName",
        "name",
        "text",
        member.name,
        true,
      );
      const jobTitleField = createTeamField(
        "Job title",
        "ownerJobTitle",
        "jobTitle",
        "text",
        member.jobTitle,
      );
      const phoneField = createTeamField(
        "Phone number (optional)",
        "ownerPhone",
        "phone",
        "tel",
        member.phone,
      );
      const photoField = createTeamField(
        "Profile photo (optional; JPEG, PNG, or WebP; up to 6 MB)",
        "ownerPhoto",
        "photo",
        "file",
        "",
        false,
        "image/jpeg,image/png,image/webp",
      );
      const photoInput = photoField.querySelector<HTMLInputElement>("input");
      if (!photoInput) {
        throw new Error("The owner form is missing its profile-photo field.");
      }
      photoInput.disabled = !profilePhotosEnabled;
      const photoNote = document.createElement("p");
      window.mmdSetTranslatedText(
        photoNote,
        profilePhotosEnabled
          ? "Leave the photo blank to keep the current profile photo."
          : "Profile photos are unavailable until profile storage is configured.",
      );
      const saveButton = document.createElement("button");
      saveButton.type = "submit";
      saveButton.className = "btn";
      window.mmdSetTranslatedText(saveButton, "Save owner profile");
      form.append(
        formHeading,
        nameField,
        jobTitleField,
        phoneField,
        photoField,
        photoNote,
        saveButton,
      );
      form.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault();
        void saveOwnerProfile(form, saveButton);
      });
      item.append(form);
    } else {
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "btn btn-danger";
      window.mmdSetTranslatedText(removeButton, "Delete");
      removeButton.addEventListener("click", () => {
        void deleteTeamMember(member, removeButton);
      });
      item.append(removeButton);
    }

    adminTeamContainer.append(item);
  }
}

async function loadAdminTeam(): Promise<boolean> {
  window.mmdSetTranslatedText(adminTeamStatus, "Loading team profiles...");
  try {
    const result = await requestJson(adminTeamApiUrl);
    if (!isAdminTeamResponse(result)) {
      throw new Error("The server returned team profiles in an unexpected format.");
    }
    adminEmployeePhotoInput.disabled = !result.profilePhotosEnabled;
    adminEmployeePhotoAvailability.hidden = result.profilePhotosEnabled;
    await renderAdminTeam(result.team, result.profilePhotosEnabled);
    window.mmdSetTranslatedText(adminTeamStatus, "");
    return true;
  } catch (error) {
    console.error("Could not load team profiles:", error);
    window.mmdSetTranslatedText(adminTeamStatus, "Could not load team profiles. {message}", {
      message: error instanceof Error ? error.message : "Please try again.",
    });
    return false;
  }
}

async function saveOwnerProfile(
  form: HTMLFormElement,
  button: HTMLButtonElement,
): Promise<void> {
  button.disabled = true;
  window.mmdSetTranslatedText(adminTeamStatus, "Saving owner profile...");
  try {
    await requestJson(`${adminTeamApiUrl}/owner`, {
      method: "PUT",
      body: new FormData(form),
    });
    const refreshed = await loadAdminTeam();
    window.mmdSetTranslatedText(
      adminTeamStatus,
      refreshed
        ? "Owner profile saved."
        : "Owner profile saved, but the team list could not be refreshed.",
    );
  } catch (error) {
    console.error("Could not save the owner profile:", error);
    window.mmdSetTranslatedText(
      adminTeamStatus,
      error instanceof Error ? error.message : "Could not save the owner profile.",
    );
  } finally {
    button.disabled = false;
  }
}

async function deleteTeamMember(
  member: AdminTeamMember,
  button: HTMLButtonElement,
): Promise<void> {
  if (
    !window.confirm(
      window.mmdTranslateText('Delete "{name}" from the team?', {
        name: member.name,
      }),
    )
  ) {
    return;
  }

  button.disabled = true;
  window.mmdSetTranslatedText(adminTeamStatus, "Deleting employee profile...");
  try {
    await requestJson(`${adminTeamApiUrl}/${encodeURIComponent(member.id)}`, {
      method: "DELETE",
    });
    const refreshed = await loadAdminTeam();
    window.mmdSetTranslatedText(
      adminTeamStatus,
      refreshed
        ? "Employee profile deleted."
        : "Employee profile deleted, but the team list could not be refreshed.",
    );
  } catch (error) {
    console.error("Could not delete the employee profile:", error);
    window.mmdSetTranslatedText(
      adminTeamStatus,
      error instanceof Error ? error.message : "Could not delete the employee profile.",
    );
  } finally {
    button.disabled = false;
  }
}

function renderAdminQuotes(quotes: AdminQuote[]): void {
  adminQuotesContainer.replaceChildren();

  if (quotes.length === 0) {
    const empty = document.createElement("p");
    window.mmdSetTranslatedText(empty, "No quote requests yet.");
    adminQuotesContainer.append(empty);
    return;
  }

  const serviceLabels: Record<string, string> = {
    interior: "Interior House Painting",
    exterior: "Exterior House Painting",
    both: "Interior + Exterior",
    cabinets: "Cabinet / Trim Painting",
    commercial: "Commercial Painting",
    other: "Other",
  };

  for (const quote of quotes) {
    const item = document.createElement("article");
    item.className = "admin-quote-item";

    const heading = document.createElement("div");
    heading.className = "admin-quote-heading";
    const name = document.createElement("h3");
    name.textContent = quote.name;
    name.setAttribute("translate", "no");

    const received = document.createElement("time");
    received.dateTime = quote.createdAt;
    const parsedDate = new Date(quote.createdAt);
    const displayDate = Number.isNaN(parsedDate.getTime())
      ? quote.createdAt
      : parsedDate.toLocaleString();
    window.mmdSetTranslatedText(received, "Received {date}", {
      date: displayDate,
    });
    heading.append(name, received);

    const email = document.createElement("p");
    window.mmdSetTranslatedText(email, "Email: {email}", {
      email: quote.email,
    });
    const phone = document.createElement("p");
    if (quote.phone) {
      window.mmdSetTranslatedText(phone, "Phone: {phone}", {
        phone: quote.phone,
      });
    }

    const service = document.createElement("p");
    const serviceTitle = document.createElement("strong");
    window.mmdSetTranslatedText(serviceTitle, "Service:");
    const serviceLabel = serviceLabels[quote.service] ?? quote.service;
    const serviceValue = document.createElement("span");
    window.mmdSetTranslatedText(serviceValue, serviceLabel);
    service.append(serviceTitle, " ", serviceValue);

    item.append(heading, email);
    if (quote.phone) {
      item.append(phone);
    }
    item.append(service);

    if (quote.message) {
      const message = document.createElement("p");
      message.className = "admin-quote-message";
      window.mmdSetTranslatedText(message, "Project details: {message}", {
        message: quote.message,
      });
      item.append(message);
    }

    adminQuotesContainer.append(item);
  }
}

async function loadAdminQuotes(): Promise<void> {
  adminRefreshQuotesButton.disabled = true;
  window.mmdSetTranslatedText(adminQuoteStatus, "Loading quote requests...");

  try {
    const result = await requestJson(adminQuotesApiUrl);
    if (!isAdminQuotesResponse(result)) {
      throw new Error("The server returned quote requests in an unexpected format.");
    }
    renderAdminQuotes(result.quotes);
    window.mmdSetTranslatedText(adminQuoteStatus, "");
  } catch (error) {
    console.error("Could not load quote requests:", error);
    window.mmdSetTranslatedText(adminQuoteStatus, "Could not load quote requests. {message}", {
      message: error instanceof Error ? error.message : "Please try again.",
    });
  } finally {
    adminRefreshQuotesButton.disabled = false;
  }
}

function renderAdminReviews(reviews: AdminReview[]): void {
  adminReviewsContainer.replaceChildren();

  if (reviews.length === 0) {
    const empty = document.createElement("p");
    window.mmdSetTranslatedText(empty, "No customer reviews to manage.");
    adminReviewsContainer.append(empty);
    return;
  }

  for (const review of reviews) {
    const item = document.createElement("article");
    item.className = "admin-quote-item admin-review-item";

    const heading = document.createElement("div");
    heading.className = "admin-review-heading";
    const avatar = document.createElement("span");
    avatar.className = "admin-review-avatar";
    avatar.setAttribute("aria-hidden", "true");
    if (review.avatar.startsWith("data:image/jpeg;base64,")) {
      const photo = document.createElement("img");
      photo.src = review.avatar;
      photo.alt = "";
      avatar.append(photo);
    } else {
      avatar.textContent = review.avatar;
    }

    const name = document.createElement("h3");
    name.textContent = review.name;
    name.setAttribute("translate", "no");
    const received = document.createElement("time");
    received.dateTime = review.createdAt;
    const parsedDate = new Date(review.createdAt);
    const displayDate = Number.isNaN(parsedDate.getTime())
      ? review.createdAt
      : parsedDate.toLocaleString();
    window.mmdSetTranslatedText(received, "Received {date}", {
      date: displayDate,
    });
    const status = document.createElement("span");
    status.className = `admin-review-status ${review.status}`;
    window.mmdSetTranslatedText(
      status,
      review.status === "pending"
        ? "Pending approval"
        : review.status === "approved"
          ? "Published"
          : "Rejected",
    );
    heading.append(avatar, name, status, received);

    const rating = document.createElement("p");
    rating.className = "review-rating";
    if (review.rating !== undefined) {
      rating.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
      rating.setAttribute(
        "aria-label",
        window.mmdTranslateText("Rating: {rating} out of 5", {
          rating: review.rating,
        }),
      );
    }

    const location = document.createElement("p");
    if (review.location) {
      window.mmdSetTranslatedText(location, "Location: {location}", {
        location: review.location,
      });
    }
    const comment = document.createElement("p");
    comment.className = "admin-quote-message";
    comment.textContent = review.comment;

    const actions = document.createElement("div");
    actions.className = "admin-review-actions";
    if (review.status === "pending") {
      const approveButton = document.createElement("button");
      approveButton.type = "button";
      approveButton.className = "btn";
      window.mmdSetTranslatedText(approveButton, "Approve");
      approveButton.addEventListener("click", () => {
        void moderateReview(review, approveButton, true);
      });
      actions.append(approveButton);
    }

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn btn-danger";
    window.mmdSetTranslatedText(deleteButton, "Delete");
    deleteButton.addEventListener("click", () => {
      void moderateReview(review, deleteButton, false);
    });
    actions.append(deleteButton);

    item.append(heading, rating);
    if (review.location) {
      item.append(location);
    }
    item.append(comment, actions);
    adminReviewsContainer.append(item);
  }
}

async function loadAdminReviews(): Promise<void> {
  adminRefreshReviewsButton.disabled = true;
  window.mmdSetTranslatedText(adminReviewStatus, "Loading customer reviews...");

  try {
    const result = await requestJson(`${adminReviewsApiUrl}/manage`);
    if (!isAdminReviewsResponse(result)) {
      throw new Error("The server returned customer reviews in an unexpected format.");
    }
    renderAdminReviews(result.comments);
    window.mmdSetTranslatedText(adminReviewStatus, "");
  } catch (error) {
    console.error("Could not load customer reviews:", error);
    window.mmdSetTranslatedText(
      adminReviewStatus,
      "Could not load customer reviews. {message}",
      {
        message: error instanceof Error ? error.message : "Please try again.",
      },
    );
  } finally {
    adminRefreshReviewsButton.disabled = false;
  }
}

async function moderateReview(
  review: AdminReview,
  button: HTMLButtonElement,
  approve: boolean,
): Promise<void> {
  if (
    !approve &&
    !window.confirm(
      window.mmdTranslateText('Delete "{name}"\'s review?', {
        name: review.name,
      }),
    )
  ) {
    return;
  }

  button.disabled = true;
  window.mmdSetTranslatedText(
    adminReviewStatus,
    approve ? "Approving review..." : "Deleting review...",
  );
  try {
    await requestJson(
      `${adminReviewsApiUrl}/${encodeURIComponent(review.id)}${approve ? "/approve" : ""}`,
      { method: approve ? "POST" : "DELETE" },
    );
    await loadAdminReviews();
    window.mmdSetTranslatedText(
      adminReviewStatus,
      approve ? "Review approved and published." : "Review deleted.",
    );
  } catch (error) {
    console.error("Could not moderate the review:", error);
    window.mmdSetTranslatedText(
      adminReviewStatus,
      error instanceof Error ? error.message : "Could not update the review.",
    );
  } finally {
    button.disabled = false;
  }
}

adminKeyForm.addEventListener("submit", async (event: SubmitEvent) => {
  event.preventDefault();
  const key = adminKeyInput.value.trim();
  if (!key) {
    window.mmdSetTranslatedText(
      adminKeyStatus,
      "Enter the admin key configured on the backend.",
    );
    return;
  }

  currentAdminKey = key;
  window.mmdSetTranslatedText(adminKeyStatus, "Checking admin key...");

  try {
    await requestJson(`${adminApiUrl}/verify`, { method: "POST" });
    await loadAdminWorks();
    setAuthenticated(true);
    await loadAdminQuotes();
    await loadAdminReviews();
    const analyticsRange = getAnalyticsDateRange();
    if (analyticsRange) {
      await loadAdminAnalytics(analyticsRange);
    }
  } catch (error) {
    console.error("Admin access could not be verified:", error);
    currentAdminKey = "";
    window.mmdSetTranslatedText(
      adminKeyStatus,
      error instanceof Error ? error.message : "Could not verify the admin key.",
    );
  }
});

adminLogoutButton.addEventListener("click", () => {
  currentAdminKey = "";
  adminKeyInput.value = "";
  adminQuotesContainer.replaceChildren();
  window.mmdSetTranslatedText(adminQuoteStatus, "");
  adminReviewsContainer.replaceChildren();
  window.mmdSetTranslatedText(adminReviewStatus, "");
  adminAnalyticsSummary.replaceChildren();
  adminAnalyticsDailyList.replaceChildren();
  adminAnalyticsPagesList.replaceChildren();
  window.mmdSetTranslatedText(adminAnalyticsStatus, "");
  setAuthenticated(false);
});

adminTeamManagerToggle.addEventListener("click", () => {
  const expanded = adminTeamManagerToggle.getAttribute("aria-expanded") !== "true";
  adminTeamManagerPanel.hidden = !expanded;
  adminTeamManagerToggle.setAttribute("aria-expanded", String(expanded));
  window.mmdSetTranslatedText(
    adminTeamManagerToggle,
    expanded ? "Hide team manager" : "Show team manager",
  );
  if (expanded) {
    void loadAdminTeam();
  }
});

adminEmployeeForm.addEventListener("submit", async (event: SubmitEvent) => {
  event.preventDefault();
  employeeAddButton.disabled = true;
  window.mmdSetTranslatedText(adminTeamStatus, "Adding employee profile...");
  try {
    await requestJson(adminTeamApiUrl, {
      method: "POST",
      body: new FormData(adminEmployeeForm),
    });
    adminEmployeeForm.reset();
    const refreshed = await loadAdminTeam();
    window.mmdSetTranslatedText(
      adminTeamStatus,
      refreshed
        ? "Employee profile added."
        : "Employee profile added, but the team list could not be refreshed.",
    );
  } catch (error) {
    console.error("Could not add the employee profile:", error);
    window.mmdSetTranslatedText(
      adminTeamStatus,
      error instanceof Error ? error.message : "Could not add the employee profile.",
    );
  } finally {
    employeeAddButton.disabled = false;
  }
});

adminRefreshQuotesButton.addEventListener("click", () => {
  void loadAdminQuotes();
});

adminRefreshReviewsButton.addEventListener("click", () => {
  void loadAdminReviews();
});

adminAnalyticsRangeSelect.addEventListener("change", () => {
  const isCustomRange = adminAnalyticsRangeSelect.value === "custom";
  adminAnalyticsCustomDates.hidden = !isCustomRange;
  if (!isCustomRange) {
    loadSelectedAnalyticsRange();
  }
});

adminRefreshAnalyticsButton.addEventListener("click", () => {
  loadSelectedAnalyticsRange();
});

adminApplyAnalyticsRangeButton.addEventListener("click", () => {
  loadSelectedAnalyticsRange();
});

adminWorkForm.addEventListener("submit", async (event: SubmitEvent) => {
  event.preventDefault();
  const images = Array.from(workImage.files ?? []);
  if (images.length === 0) {
    window.mmdSetTranslatedText(
      adminWorkStatus,
      "Choose at least one project photo to upload.",
    );
    return;
  }

  if (uploadButton) {
    uploadButton.disabled = true;
  }
  let uploadedCount = 0;

  try {
    for (const [index, image] of images.entries()) {
      window.mmdSetTranslatedText(
        adminWorkStatus,
        "Uploading photo {current} of {total}...",
        { current: index + 1, total: images.length },
      );
      const formData = new FormData();
      const title =
        image.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim().slice(0, 120) ||
        "Recent project";
      formData.set("title", title);
      formData.set("category", "");
      formData.set("description", "");
      formData.set("image", image);
      await requestJson(adminApiUrl, { method: "POST", body: formData });
      uploadedCount += 1;
    }

    await loadAdminWorks();
    workForm.reset();
    window.mmdSetTranslatedText(
      adminWorkStatus,
      uploadedCount === 1
        ? "{count} photo published on the home page."
        : "{count} photos published on the home page.",
      { count: uploadedCount },
    );
  } catch (error) {
    console.error("Could not publish recent work:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Could not publish the photos. Please try again.";
    window.mmdSetTranslatedText(
      adminWorkStatus,
      uploadedCount > 0
        ? "{uploaded} of {total} photos uploaded before an error: {message}"
        : message,
      { uploaded: uploadedCount, total: images.length, message },
    );
  } finally {
    if (uploadButton) {
      uploadButton.disabled = false;
    }
  }
});
