document.getElementById('year').textContent = new Date().getFullYear();

let events = [
  {
    id: 1,
    name: "Tech Summit 2025",
    date: "2025-08-15",
    description: "A gathering of top tech innovators and developers from around the world."
  },
  {
    id: 2,
    name: "Music Fest",
    date: "2025-06-20",
    description: "An outdoor music festival featuring local and international artists."
  },
  {
    id: 3,
    name: "Art Exhibition",
    date: "2024-12-10",
    description: "A showcase of contemporary art from emerging and established artists."
  },
  {
    id: 4,
    name: "Startup Pitch Night",
    date: "2025-09-05",
    description: "Entrepreneurs pitch their ideas to investors and industry leaders."
  }
];

function isPast(dateStr) {
  return new Date(dateStr) < new Date(new Date().toDateString());
}

function sortEvents(arr) {
  return arr.slice().sort((a, b) => new Date(a.date) - new Date(b.date));
}

function renderEvents(list) {
  const eventList = document.getElementById('eventList');
  eventList.innerHTML = '';

  if (list.length === 0) {
    eventList.innerHTML = '<p style="color:#999;">No events found.</p>';
    return;
  }

  list.forEach(event => {
    const card = document.createElement('div');
    card.classList.add('event-card');
    if (isPast(event.date)) card.classList.add('past');

    card.innerHTML = `
      <h3>${event.name}</h3>
      <span class="event-date">📅 ${event.date}</span>
      <p>${event.description}</p>
      <button class="btn-delete" data-id="${event.id}">🗑 Delete</button>
    `;

    card.querySelector('.btn-delete').addEventListener('click', () => {
      events = events.filter(e => e.id !== event.id);
      applySearch();
    });

    eventList.appendChild(card);
  });
}

function applySearch() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const sorted = sortEvents(events);
  const filtered = sorted.filter(e =>
    e.name.toLowerCase().includes(query) || e.date.includes(query)
  );
  renderEvents(filtered);
}

document.getElementById('eventForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('eventName').value.trim();
  const date = document.getElementById('eventDate').value;
  const desc = document.getElementById('eventDesc').value.trim();
  const warning = document.getElementById('warningMsg');

  if (!name || !date || !desc) {
    warning.classList.remove('hidden');
    return;
  }

  warning.classList.add('hidden');

  events.push({
    id: Date.now(),
    name,
    date,
    description: desc
  });

  this.reset();
  applySearch();
});

document.getElementById('searchInput').addEventListener('input', applySearch);

applySearch();
