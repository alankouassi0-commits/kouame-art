document.addEventListener("DOMContentLoaded", () => {

  /* ========================= */
  /* POPUP GALERIE             */
  /* ========================= */

  const popup = document.getElementById("popup");
  const popupImg = document.getElementById("popupImg");
  const closePopup = document.getElementById("closePopup");
  const images = document.querySelectorAll(".gallery-item img");

  if (popup && popupImg && closePopup && images.length > 0) {

    const openPopup = (img) => {
      popup.classList.add("show");
      popup.setAttribute("aria-hidden", "false");
      popupImg.src = img.src;
      popupImg.alt = img.alt;
      document.body.style.overflow = "hidden";
    };

    const closePopupFunc = () => {
      popup.classList.remove("show");
      popup.setAttribute("aria-hidden", "true");
      popupImg.src = "";
      document.body.style.overflow = "";
    };

    images.forEach(img => {
      img.addEventListener("click", () => openPopup(img));
    });

    closePopup.addEventListener("click", closePopupFunc);

    popup.addEventListener("click", (e) => {
      if (e.target === popup) closePopupFunc();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popup.classList.contains("show")) {
        closePopupFunc();
      }
    });
  }

  /* ========================= */
  /* SMOOTH SCROLL             */
  /* ========================= */

  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", function(e) {

      const targetId = this.getAttribute("href");

      if (targetId.length > 1) {
        const target = document.querySelector(targetId);

        if (target) {
          e.preventDefault();

          target.scrollIntoView({
            behavior: "smooth"
          });
        }
      }

    });
  });

  /* ========================= */
  /* ANIMATION AU SCROLL       */
  /* ========================= */

  const elements = document.querySelectorAll(
    ".style-card, .gallery-item, .about-content, .contact-container"
  );

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }

    });

  }, {
    threshold: 0.15
  });

  elements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
  });

});