### `script.js`

```javascript

// Animated Stats

let members = 0;

let matches = 0;

const membersTarget = 120;

const matchesTarget = 45;

const membersCount = document.getElementById("members-count");

const matchesCount = document.getElementById("matches-count");

let statInterval = setInterval(() => {

  if (members < membersTarget) {

    members++;

    membersCount.textContent = members;

  }

  if (matches < matchesTarget) {

    matches++;

    matchesCount.textContent = matches;

  }

  if (members >= membersTarget && matches >= matchesTarget) {

    clearInterval(statInterval);

  }

}, 50);

// Fixtures Data

const fixtures = [

  { opponent: "Tigers", date: "2025-09-10" },

  { opponent: "Wolves", date: "2025-09-15" },

  { opponent: "Lions", date: "2025-09-20" }

];

const fixturesList = document.getElementById("fixtures-list");

fixtures.forEach(fix => {

  const li = document.createElement("li");

  const matchDate = new Date(fix.date);

  const now = new Date();

  let status = matchDate > now ? `Upcoming (${matchDate.toDateString()})` : "Completed";

  li.textContent = `${fix.opponent} - ${status}`;

  fixturesList.appendChild(li);

});

// Results Table

const results = [

  { match: "Vs Hawks", score: "3-1" },

  { match: "Vs Eagles", score: "2-2" },

  { match: "Vs Panthers", score: "0-1" }

];

const resultsTable = document.getElementById("results-table");

results.forEach(r => {

  const tr = document.createElement("tr");

  const [team, opp] = r.score.split("-").map(Number);

  let outcome = team > opp ? "Win" : team < opp ? "Loss" : "Draw";

  tr.innerHTML = `<td>${r.match}</td><td>${r.score}</td><td>${outcome}</td>`;

  resultsTable.appendChild(tr);

});

// Testimonials Auto-Rotate

const testimonials = [

  "This club transformed my career!",

  "The coaches are world-class!",

  "I found lifelong friends here!"

];

let tIndex = 0;

const testimonialEl = document.getElementById("testimonial");

setInterval(() => {

  tIndex = (tIndex + 1) % testimonials.length;

  testimonialEl.textContent = testimonials[tIndex];

}, 3000);

// Membership Form

const form = document.getElementById("membership-form");

const feeDisplay = document.getElementById("fee");

function updateFee() {

  let fee = 100;

  if (document.getElementById("student").checked) {

    fee -= 30;

  }

  feeDisplay.textContent = `$${fee}`;

}

form.addEventListener("change", updateFee);

form.addEventListener("submit", e => {

  e.preventDefault();

  const name = document.getElementById("name").value;

  localStorage.setItem("memberName", name);

  alert(`Welcome to the club, ${name}!`);

});

// Theme Toggle

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

});

```