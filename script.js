
let appointment = null;

function book() {
  const name = document.getElementById('pname').value.trim();
  if (!name) { alert('Enter your name'); return; }

  const hospital = document.getElementById('hospital').value;
  const doctor = document.getElementById('doctor').value;
  const time = document.getElementById('ptime').value || 'Any';
  const token = Math.floor(Math.random() * 90 + 10);

  appointment = { name, hospital, doctor, time, token, status: "Booked" };

  const msg = `
    <b>Appointment Confirmed!</b><br>
    Name: ${name}<br>
    Hospital: ${hospital}<br>
    Doctor: ${doctor}<br>
    Time: ${time}<br>
    Queue Number: <b>${token}</b><br>
    Status: ${appointment.status}
  `;
  const status = document.getElementById('status');
  status.innerHTML = msg;
  status.style.display = 'block';
}

function cancel() {
  if (!appointment) { alert('No appointment found to cancel'); return; }
  const confirmCancel = confirm("Do you want to cancel your appointment?");
  if (confirmCancel) {
    appointment.status = "Cancelled";
    document.getElementById('status').innerHTML =
      `<b>Your appointment has been cancelled.</b><br>Queue Number: ${appointment.token}`;
  }
}

const names = ["Nisha", "Arun", "Deepa", "Kumar", "Ravi"];
const doctors = ["Dr. Rao", "Dr. Singh"];
let queue = [];

if (document.getElementById('queueTable')) {
  for (let i = 0; i < 5; i++) {
    queue.push({ id: i + 1, name: names[i], doctor: doctors[i % 2], status: "waiting" });
  }
  renderQueue();
}

function renderQueue() {
  const body = document.querySelector("#queueTable tbody");
  if (!body) return;
  body.innerHTML = "";
  queue.forEach(q => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${q.id}</td>
      <td>${q.name}</td>
      <td>${q.doctor}</td>
      <td>${q.status}</td>
      <td>
        ${q.status === "waiting" ? `<button onclick="call(${q.id})">Call</button>` :
        q.status === "called" ? `<button onclick="done(${q.id})">Done</button>` : ""}
      </td>`;
    body.appendChild(tr);
  });
}

function call(id) {
  const p = queue.find(x => x.id === id);
  p.status = "called";
  alert("Calling " + p.name);
  renderQueue();
}

function done(id) {
  const p = queue.find(x => x.id === id);
  p.status = "done";
  alert(p.name + " marked done");
  renderQueue();
}
