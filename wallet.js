// ==========================
// PAGE LOAD ANIMATION
// ==========================
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

document.body.style.opacity = "0";
document.body.style.transition = "opacity 0.4s ease";


// ==========================
// TOGGLE ONLINE / OFFLINE
// ==========================
const toggle = document.querySelector(".toggle input");
const statusText = document.querySelector(".status-box p");
const statusDot = document.querySelector(".status-box .dot");

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        statusText.textContent = "Online";
        statusDot.style.background = "#22c55e";
        statusDot.style.boxShadow = "0 0 10px #22c55e";
    } else {
        statusText.textContent = "Offline";
        statusDot.style.background = "#ef4444";
        statusDot.style.boxShadow = "0 0 10px #ef4444";
    }
});


// ==========================
// SIDEBAR ACTIVE LINK
// ==========================
const navItems = document.querySelectorAll(".nav-options li");

navItems.forEach(item => {
    item.addEventListener("click", () => {
        navItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    });
});


// ==========================
// NOTIFY BUTTON (FAKE API UX)
// ==========================
const notifyBtn = document.querySelector(".type button");

notifyBtn.addEventListener("click", () => {
    notifyBtn.textContent = "Added ✔";
    notifyBtn.style.background = "#22c55e";

    setTimeout(() => {
        notifyBtn.textContent = "Notify Me When It's Ready";
        notifyBtn.style.background = "";
    }, 2000);
});


// ==========================
// SCROLL ANIMATION (FADE IN)
// ==========================
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.1
});

const fadeElements = document.querySelectorAll(".box, .main, .head");

fadeElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
});


// ==========================
// LOGOUT BUTTON UX
// ==========================
const logoutBtns = document.querySelectorAll(".log, .btn-primary");

logoutBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        btn.textContent = "Logging out...";
        btn.style.opacity = "0.7";

        setTimeout(() => {
            alert("Logged out successfully!");
            btn.textContent = "Logout";
            btn.style.opacity = "1";
        }, 1200);
    });
});


// ==========================
// HOVER SOUND FEEDBACK (optional premium feel)
// ==========================
const clickable = document.querySelectorAll("button, li");

clickable.forEach(el => {
    el.addEventListener("mouseenter", () => {
        el.style.transform += " scale(1.02)";
    });

    el.addEventListener("mouseleave", () => {
        el.style.transform = el.style.transform.replace(" scale(1.02)", "");
    });
});


// ==========================
// SIMPLE NOTIFICATION TOAST
// ==========================
function showToast(message) {
    const toast = document.createElement("div");
    toast.textContent = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#1B2A4A";
    toast.style.color = "#fff";
    toast.style.padding = "12px 18px";
    toast.style.borderRadius = "10px";
    toast.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    toast.style.transition = "all 0.4s ease";
    toast.style.zIndex = "9999";

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    }, 100);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}


// ==========================
// USE TOAST ON BUTTON CLICK
// ==========================
notifyBtn.addEventListener("click", () => {
    showToast("You will be notified when wallet is ready 🚀");
});


// ==========================
// SMOOTH SCROLL (if links used later)
// ==========================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});