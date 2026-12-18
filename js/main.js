// Đánh dấu hỗ trợ hiệu ứng cuộn mượt
document.documentElement.classList.add("js-ready");

// Tô sáng mục menu của trang đang mở
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach(a => {
  if (a.getAttribute("href") === current) {
    a.classList.add("active");
    a.setAttribute("aria-current", "page");
  }
});

// Nút ☰ trên điện thoại
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Đóng menu khi bấm vào một liên kết hoặc bấm ra ngoài trên điện thoại
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Thanh tiến độ đọc, đổ bóng header khi cuộn & nút về đầu trang
const header = document.querySelector(".site-header");
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
progressBar.setAttribute("aria-hidden", "true");
document.body.prepend(progressBar);

const backToTopBtn = document.createElement("button");
backToTopBtn.type = "button";
backToTopBtn.className = "back-to-top";
backToTopBtn.setAttribute("aria-label", "Cuộn lên đầu trang");
backToTopBtn.title = "Lên đầu trang";
backToTopBtn.textContent = "↑";
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.body.appendChild(backToTopBtn);

let scrollScheduled = false;
function updateScrollUI() {
  scrollScheduled = false;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

  progressBar.style.width = `${pct.toFixed(1)}%`;
  if (header) header.classList.toggle("scrolled", scrollTop > 12);
  backToTopBtn.classList.toggle("visible", scrollTop > 320);
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  },
  { passive: true }
);
updateScrollUI();

// Hiệu ứng xuất hiện nhẹ nhàng khi cuộn tới các khối nội dung
const revealTargets = document.querySelectorAll(
  ".card, .lab-panel, .ppt-deck, .stat-chip"
);
if ("IntersectionObserver" in window && revealTargets.length > 0) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );

  revealTargets.forEach(el => {
    el.classList.add("reveal");
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add("is-visible");
    } else {
      observer.observe(el);
    }
  });
}
