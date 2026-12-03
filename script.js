document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Build an illustrative 13-week consistency heatmap.
  const heatmap = document.querySelector(".heatmap");
  if (heatmap) {
    const levels = [0,1,2,1,3,2,0,1,4,2,3,1,0,2,3,4,2,1,0,3,2,1,4,3,2,0,1,2,3,1,4,2,1,0,3,2,4,1,2,3,0,1,2,4,3,2,1,0,3,4,2,1,3,2,4,1,0,2,3,4,2,1,3,2,4,3,1,2,0,3,4,2,1,3,2,4,1,3,2,0,4,3,2,1,3,4,2,1,3,2,4];
    levels.forEach(level => {
      const cell = document.createElement("span");
      cell.className = `heat-cell ${level ? `level-${level}` : ""}`;
      heatmap.appendChild(cell);
    });
  }

  // Mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const header = document.querySelector(".site-header");
  if (menuButton && header) {
    const nav = document.createElement("nav");
    nav.className = "mobile-nav";
    nav.setAttribute("aria-label", "Mobile navigation");
    nav.innerHTML = '<a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#coach">AI coach</a><a href="#waitlist">Join the waitlist</a>';
    header.appendChild(nav);
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  // Client-side validation. FormSubmit handles delivery after the form is submitted.
  const form = document.getElementById("waitlist-form");
  const message = document.getElementById("form-message");
  if (form) {
    form.addEventListener("submit", event => {
      const action = form.getAttribute("action") || "";
      if (action.includes("YOUR_EMAIL_HERE")) {
        event.preventDefault();
        message.textContent = "Add your email address in index.html first: replace YOUR_EMAIL_HERE in the form action.";
        message.classList.add("form-error");
        return;
      }
      if (!form.reportValidity()) {
        event.preventDefault();
        return;
      }
      message.textContent = "Sending your request…";
    });
  }
});
