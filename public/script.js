const API = "http://localhost:5000";
let allEvents = [];

// Load all events
fetch(API + "/events")
.then(res => res.json())
.then(data => {
  allEvents = data;
});

// Show category events
function showCategory(category){
  document.getElementById("eventsSection").classList.remove("hidden");
  document.getElementById("title").innerText = category + " Events";

  const container = document.getElementById("events");
  container.innerHTML = "";

  const filtered = allEvents.filter(e => e.category === category);

  filtered.forEach(event => {
    container.innerHTML += `
      <div class="col-md-4">
        <div class="card event-card p-3 m-2 shadow">
          <h5>${event.name}</h5>
          <p>${event.description}</p>
          <p><b>Time:</b> ${event.startTime} - ${event.endTime}</p>
          <p><b>Seats:</b> ${event.seats}</p>

          <button class="btn btn-success" onclick="register('${event._id}')">
            Register
          </button>
        </div>
      </div>
    `;
  });
}

// Register
function register(id){
  localStorage.setItem("eventId", id);
  window.location.href = "register.html";
}