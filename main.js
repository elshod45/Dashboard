const grid = document.getElementById("grid");
const modal = document.getElementById("modal");
const input = document.getElementById("projectInput");

let projects = [];
let filter = "all";

/* RENDER */
function render() {
  grid.innerHTML = "";
  projects
    .filter((p) => filter === "all" || p.status === filter)
    .forEach((p, i) => {
      const div = document.createElement("div");
      div.className = "card " + (p.status === "done" ? "done" : "");
      div.innerHTML = `
        <h4>${p.name}</h4>
        <button onclick="toggle(${i})">Toggle</button>
      `;
      grid.appendChild(div);
    });
}

/* ACTIONS */
function toggle(i) {
  projects[i].status = projects[i].status === "active" ? "done" : "active";
  render();
}

/* ADD */
document.getElementById("addBtn").onclick = () => modal.classList.add("active");

document.getElementById("saveProject").onclick = () => {
  if (!input.value.trim()) return;
  projects.push({ name: input.value, status: "active" });
  input.value = "";
  modal.classList.remove("active");
  render();
};

/* FILTER */
document.querySelectorAll(".filters button").forEach((btn) => {
  btn.onclick = () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  };
});

render();
