// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: "smooth",
      });

      // Close mobile menu after clicking
      const navbarCollapse = document.querySelector(".navbar-collapse");
      if (navbarCollapse.classList.contains("show")) {
        (bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false })).hide();
      }
    }
  });
});

// Navbar background change on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }
});

// Contact form: membuka aplikasi email pengunjung dengan pesan yang sudah terisi.
// Isi CONTACT_EMAIL dengan alamat email tujuan agar form aktif.
const CONTACT_EMAIL = "";

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = this.elements.name.value.trim();
  const email = this.elements.email.value.trim();
  const message = this.elements.message.value.trim();
  const status = document.getElementById("formStatus");

  if (!CONTACT_EMAIL) {
    status.innerHTML =
      '<div class="alert alert-warning mb-0">Form kontak belum aktif. Silakan hubungi saya lewat GitHub dulu.</div>';
    return;
  }

  const subject = encodeURIComponent(`Pesan dari ${name} (portofolio)`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  status.innerHTML =
    '<div class="alert alert-success mb-0">Aplikasi email kamu akan terbuka. Tinggal tekan kirim di sana.</div>';
  this.reset();
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Initialize tooltips
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl);
});
