const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTopBtn = document.querySelector(".back-to-top");

function setMenu(open) {
  navLinks.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars", !open);
  icon.classList.toggle("fa-times", open);
}

menuToggle?.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("active"));
});

// Close menu after clicking a link (mobile)
document.querySelectorAll(".nav-links a").forEach((a) => {
  a.addEventListener("click", () => setMenu(false));
});

// Smooth scroll with navbar offset
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const el = document.querySelector(targetId);
    if (!el) return;

    e.preventDefault();
    const y = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: y, behavior: "smooth" });
  });
});

// Back-to-top visibility
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) backToTopBtn?.classList.add("show");
  else backToTopBtn?.classList.remove("show");
});

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animate skill bars when visible
const fills = document.querySelectorAll(".fill");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const fill = entry.target;
      const w = fill.style.getPropertyValue("--w") || "70%";
      fill.style.width = w;

      io.unobserve(fill);
    });
  },
  { threshold: 0.35 }
);

fills.forEach((f) => io.observe(f));

// Contact form -> open mail draft (no backend needed)
const form = document.querySelector(".contact-form");
form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.querySelector('input[name="name"]').value.trim();
  const email = form.querySelector('input[name="email"]').value.trim();
  const subject = form.querySelector('input[name="subject"]').value.trim();
  const message = form.querySelector('textarea[name="message"]').value.trim();

  // Replace with your real email:
  const to = "yourmail@example.com";

  const mailSubject = encodeURIComponent(subject || `Portfolio message from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  window.location.href = `mailto:${to}?subject=${mailSubject}&body=${body}`;
});
