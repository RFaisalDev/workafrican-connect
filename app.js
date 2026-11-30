const opportunities = [
  {id:1,title:"Junior Web Developer",category:"Job",type:"Entry level",location:"Remote · Africa",description:"A sample entry-level role for people interested in building accessible web experiences.",skills:"html css javascript frontend"},
  {id:2,title:"Community Technology Intern",category:"Internship",type:"Internship",location:"Hybrid · Nigeria",description:"A sample internship supporting digital inclusion and community technology projects.",skills:"community technology digital inclusion"},
  {id:3,title:"Digital Skills Scholarship",category:"Scholarship",type:"Learning support",location:"Online · Africa",description:"A demonstration listing for a learning opportunity in digital and technology skills.",skills:"scholarship learning digital skills"},
  {id:4,title:"Cybersecurity Fundamentals",category:"Training",type:"Short course",location:"Online",description:"A sample training programme introducing security awareness and safe digital practices.",skills:"cybersecurity security training"},
  {id:5,title:"Graduate Project Assistant",category:"Job",type:"Graduate opportunity",location:"Kaduna · Nigeria",description:"A sample graduate opportunity supporting research, reporting and project coordination.",skills:"graduate research project assistant"},
  {id:6,title:"Product Design Intern",category:"Internship",type:"Internship",location:"Remote",description:"A demonstration internship for learners interested in user research and interface design.",skills:"design ui ux product"}
];

const grid = document.getElementById("listingGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");
const applyDialog = document.getElementById("applyDialog");
const signInDialog = document.getElementById("signInDialog");
const saveForm = document.getElementById("saveForm");
const toast = document.getElementById("toast");
let selectedOpportunity = null;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function renderOpportunities() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = opportunities.filter(item => {
    const matchesCategory = category === "all" || item.category === category;
    const searchable = `${item.title} ${item.category} ${item.type} ${item.location} ${item.description} ${item.skills}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  grid.innerHTML = filtered.map(item => `
    <article class="listing-card">
      <div class="listing-meta"><span class="tag">${item.category}</span><span class="tag">${item.type}</span></div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="listing-bottom"><span>⌖ ${escapeHTML(item.location)}</span><button class="text-button" type="button" data-save-id="${item.id}">View & save →</button></div>
    </article>`).join("");
  emptyState.hidden = filtered.length !== 0;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-save-id]");
  if (!button) return;
  selectedOpportunity = opportunities.find(item => item.id === Number(button.dataset.saveId));
  if (!selectedOpportunity) return;
  document.getElementById("dialogTitle").textContent = selectedOpportunity.title;
  document.getElementById("dialogDescription").textContent = `${selectedOpportunity.category} · ${selectedOpportunity.location}. This is a sample listing. Confirm real details with the official provider.`;
  saveForm.reset();
  applyDialog.showModal();
});

saveForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!selectedOpportunity) return;
  const formData = new FormData(saveForm);
  const saved = JSON.parse(localStorage.getItem("wacSavedInterests") || "[]");
  saved.push({
    opportunityId: selectedOpportunity.id,
    opportunityTitle: selectedOpportunity.title,
    name: String(formData.get("name")).trim(),
    email: String(formData.get("email")).trim(),
    savedAt: new Date().toISOString()
  });
  localStorage.setItem("wacSavedInterests", JSON.stringify(saved));
  applyDialog.close();
  showToast("Saved on this device. No application was submitted.");
});

document.getElementById("signInButton").addEventListener("click", () => signInDialog.showModal());
document.getElementById("continueBrowsing").addEventListener("click", () => signInDialog.close());
searchInput.addEventListener("input", renderOpportunities);
categoryFilter.addEventListener("change", renderOpportunities);
document.getElementById("year").textContent = new Date().getFullYear();
renderOpportunities();
