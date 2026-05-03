const counters = document.querySelectorAll(".count");
let started = false;

const startCounter = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const duration = 2500; // ⏱️ 2.5 seconds mein complete hoga
    const stepTime = 20;   // har 20ms pe update
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const updateCount = () => {
      current += increment;
      if (current < target) {
        counter.innerText = Math.ceil(current) + '+';
        setTimeout(updateCount, stepTime);
      } else {
        counter.innerText = target + '+'; // ✅ final value
      }
    };

    updateCount();
  });
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      startCounter();
      started = true;
    }
  });
}, { threshold: 0.3 });

observer.observe(document.querySelector(".stats"));

/* =========================
   WORKERS DATA
========================= */
const workers = [
  { name: "Ahmed Khan", service: "plumber", city: "karachi", rating: 4.5 },
  { name: "Ali Raza", service: "plumber", city: "lahore", rating: 4.2 },
  { name: "Hassan Ali", service: "plumber", city: "islamabad", rating: 4.8 },
  { name: "Usman Ghani", service: "plumber", city: "karachi", rating: 4.6 },
  { name: "Usman Ali", service: "electrician", city: "lahore", rating: 5.0 },
  { name: "Saad Khan", service: "electrician", city: "karachi", rating: 4.4 },
  { name: "Imran Shah", service: "electrician", city: "peshawar", rating: 4.7 },
  { name: "Zain Malik", service: "electrician", city: "islamabad", rating: 4.3 },
  { name: "Bilal Hussain", service: "painter", city: "islamabad", rating: 4.0 },
  { name: "Ahsan Tariq", service: "painter", city: "lahore", rating: 4.6 },
  { name: "Fahad Ali", service: "painter", city: "karachi", rating: 4.2 },
  { name: "Rizwan Khan", service: "painter", city: "peshawar", rating: 4.5 },
  { name: "Farhan Raza", service: "carpenter", city: "peshawar", rating: 4.5 },
  { name: "Naveed Iqbal", service: "carpenter", city: "karachi", rating: 4.1 },
  { name: "Shahid Mehmood", service: "carpenter", city: "lahore", rating: 4.6 },
  { name: "Kashif Ali", service: "carpenter", city: "islamabad", rating: 4.3 },
  { name: "Zoya Khan", service: "cleaner", city: "karachi", rating: 4.7 },
  { name: "Ayesha Malik", service: "cleaner", city: "lahore", rating: 4.5 },
  { name: "Sara Ahmed", service: "cleaner", city: "islamabad", rating: 4.8 },
  { name: "Hina Shah", service: "cleaner", city: "peshawar", rating: 4.4 }
];

/* =========================
   DISPLAY WORKERS (Improved)
========================= */
function displayWorkers(data) {
  const container = document.getElementById("cards");

  if (!data || data.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:60px 20px; font-size:1.1rem; color:#666;">
      No workers found matching your search 😢
    </p>`;
    return;
  }

  container.innerHTML = `
    <div class="results-wrapper">
      <h2 class="result-title">Available Workers (${data.length})</h2>
      <div class="workers-grid">
        ${data.map(worker => {
          let img = "";
          if (worker.service === "plumber") img = "./assets/plumber.jpg";
          else if (worker.service === "electrician") img = "./assets/electrician.jpg";
          else if (worker.service === "painter") img = "./assets/painter.jpg";
          else if (worker.service === "carpenter") img = "./assets/carpentair.avif";
          else img = "./assets/user.png";

          return `
            <div class="worker-result-card">
              <div class="worker-img">
                <img src="${img}" alt="${worker.name}">
              </div>
              <div class="worker-info">
                <h3>${worker.name}</h3>
                <p class="service">${worker.service.charAt(0).toUpperCase() + worker.service.slice(1)}</p>
                <p class="city">📍 ${worker.city}</p>
                <p class="rating">⭐ ${worker.rating}</p>
                <button class="hire-btn">Hire Now</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

/* =========================
   SEARCH FUNCTION
========================= */
const searchBtn = document.querySelector(".search-box button");
function searchWorkers() {
  const serviceInput = document.querySelector(".search-box input").value.trim().toLowerCase();
  const location = document.querySelector(".location-dropdown").value.toLowerCase();

  const filtered = workers.filter(worker => {

    const matchService = serviceInput
      ? worker.service === serviceInput
      : true;

    const matchLocation = location
      ? worker.city === location
      : true;

    return matchService && matchLocation;
  });

  displayWorkers(filtered);

  document.getElementById("cards").scrollIntoView({ behavior: "smooth" });
}
/* =========================
   FAQ ACCORDION
========================= */

document.addEventListener("DOMContentLoaded", function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// Script tag mein ye add karo
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});

/* OPTIONAL: link click pe close */
document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    hamburger.classList.remove("active");
    document.body.classList.remove("menu-open");
  });
});

const video = document.getElementById("heroVideo");

function setVideo() {
  if (window.innerWidth <= 768) {
    video.src = "./assets/phone-video.mp4";
  } else {
    video.src = "./assets/coverr-interior-renovation-6673-1080p.mp4";
  }

  video.load(); // 🔥 MOST IMPORTANT (reload video)
}

setVideo();

window.addEventListener("resize", setVideo);

// ================ AUTO REDIRECT IF LOGGED IN ================
// firebase.initializeApp({
//   apiKey: "AIzaSyAZDXtyBvwcRtKWR32XVmMF_nOoFtSjuHM",
//   authDomain: "home-assists-2c9c1.firebaseapp.com",
//   projectId: "home-assists-2c9c1"
// });

// firebase.auth().onAuthStateChanged((user) => {
//   if (user) {
//     // Agar user logged in hai → direct dashboard pe bhej do
//     location.href = "dashboard.html";
//   }
// });

document.getElementById("cards").innerHTML = "";

searchBtn.addEventListener("click", searchWorkers);

