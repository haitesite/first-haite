// تعاملات ساده صفحات فروشگاه هایت
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

const cartButton = document.querySelector(".add-cart");
if (cartButton) {
  cartButton.addEventListener("click", () => {
    const count = Number(localStorage.getItem("haiteCartCount") || 0) + 1;
    localStorage.setItem("haiteCartCount", String(count));
    cartButton.innerHTML = "به سبد خرید اضافه شد <span>✓</span>";
    cartButton.classList.add("added");
    window.setTimeout(() => {
      cartButton.innerHTML = "افزودن به سبد خرید <span>＋</span>";
      cartButton.classList.remove("added");
    }, 2200);
  });
}

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const feedback = contactForm.querySelector(".form-feedback");
    feedback.textContent = "پیام شما در این نسخه نمایشی ثبت شد. برای دریافت واقعی پیام‌ها باید فرم به یک سرویس یا بک‌اند متصل شود.";
    contactForm.reset();
  });
}