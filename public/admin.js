const API = "http://localhost:5000";

let users = [];
let events = {};

// Load events
fetch(API + "/events")
.then(res => res.json())
.then(data => {
  data.forEach(e => {
    events[e._id] = e.name;
    document.getElementById("filter").innerHTML +=
      `<option value="${e._id}">${e.name}</option>`;
  });
});

// Load users
async function loadUsers() {
  const res = await fetch(API + "/register");
  users = await res.json();
  display(users);
}

function display(data){
  const table = document.getElementById("table");
  table.innerHTML = "";

  data.forEach(u => {
    table.innerHTML += `
      <tr>
        <td>${u.name || "No Name"}</td>
        <td>${u.email}</td>
        <td>${events[u.eventId]}</td>
        <td>
          <button class="btn btn-danger" onclick="deleteUser('${u._id}')">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// Delete user
async function deleteUser(id){
  await fetch(API + "/register/" + id, { method: "DELETE" });
  loadUsers();
}

// Search
document.getElementById("search").onkeyup = function(){
  const val = this.value.toLowerCase();
  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(val) ||
    u.email.toLowerCase().includes(val)
  );
  display(filtered);
};

// Filter
document.getElementById("filter").onchange = function(){
  const val = this.value;
  if (!val) return display(users);

  const filtered = users.filter(u => u.eventId === val);
  display(filtered);
};

// Export CSV
function exportData(){
  let csv = "Name,Email,Event\n";

  users.forEach(u => {
    csv += `${u.name},${u.email},${events[u.eventId]}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "participants.csv";
  a.click();
}

loadUsers();