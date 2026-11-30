const searchInput = document.querySelector("#search-input");
const categorySelect = document.querySelector("#category-select");
const sortSelect = document.querySelector("#sort-select");
const namesBody = document.querySelector("#names-body");
const resultCount = document.querySelector("#result-count");
const showingCount = document.querySelector("#showing-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#detail-dialog");

let names = [];

async function loadNames() {
  try {
    const response = await fetch("./data/names.json");
    if (!response.ok) throw new Error(`Could not load names.json (${response.status})`);
    names = await response.json();
    populateCategories();
    render();
  } catch (error) {
    namesBody.innerHTML = `<tr><td colspan="4">Unable to load the database. Make sure you are viewing the site through GitHub Pages or a local web server.</td></tr>`;
    console.error(error);
  }
}

function populateCategories() {
  const categories = [...new Set(names.map(item => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  categorySelect.innerHTML = '<option value="">All categories</option>' +
    categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("");
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function getVisibleNames() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const category = categorySelect.value;
  const sort = sortSelect.value;

  return names.filter(item => {
    const searchable = [item.name, item.category, item.description, item.date].join(" ").toLocaleLowerCase();
    return (!query || searchable.includes(query)) && (!category || item.category === category);
  }).sort((a, b) => {
    if (sort === "name-desc") return b.name.localeCompare(a.name);
    if (sort === "date-desc") return b.date.localeCompare(a.date);
    if (sort === "date-asc") return a.date.localeCompare(b.date);
    return a.name.localeCompare(b.name);
  });
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return Number.isNaN(date.getTime()) ? dateString : new Intl.DateTimeFormat(undefined, {
    day: "numeric", month: "short", year: "numeric"
  }).format(date);
}

function render() {
  const visible = getVisibleNames();
  resultCount.textContent = visible.length;
  showingCount.textContent = `Showing ${visible.length} of ${names.length} names`;
  emptyState.hidden = visible.length !== 0;
  namesBody.innerHTML = visible.map(item => `
    <tr>
      <td class="name-cell">${escapeHtml(item.name)}</td>
      <td><span class="category-tag">${escapeHtml(item.category)}</span></td>
      <td class="date-cell">${escapeHtml(formatDate(item.date))}</td>
      <td><button class="open-record" data-id="${escapeHtml(item.id)}" aria-label="View ${escapeHtml(item.name)} details">↗</button></td>
    </tr>`).join("");
}

function openDetails(id) {
  const item = names.find(entry => entry.id === id);
  if (!item) return;
  document.querySelector("#detail-name").textContent = item.name;
  document.querySelector("#detail-category").textContent = item.category;
  document.querySelector("#detail-date").textContent = `Added ${formatDate(item.date)}`;
  document.querySelector("#detail-description").textContent = item.description;
  dialog.showModal();
}

searchInput.addEventListener("input", render);
categorySelect.addEventListener("change", render);
sortSelect.addEventListener("change", render);
namesBody.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (button) openDetails(button.dataset.id);
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
document.querySelector("#clear-button").addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "";
  render();
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

loadNames();
