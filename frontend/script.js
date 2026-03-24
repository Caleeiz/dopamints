const productImage = document.getElementById("product-image");
const dots = [...document.querySelectorAll(".dot")];
const orderNowButton = document.getElementById("order-now");
const learnMoreButton = document.getElementById("learn-more");
const toast = document.getElementById("toast");
const shopLanding = document.getElementById("shop-landing");
const detailView = document.getElementById("detail-view");
const headerAction = document.getElementById("header-action");
const backToShopButton = document.getElementById("back-to-shop");
const productCards = [...document.querySelectorAll(".product-card")];
const detailTitle = document.getElementById("detail-title");
const detailStock = document.getElementById("detail-stock");
const detailDescription = document.getElementById("detail-description");
const rail = document.getElementById("product-rail");
const railPrev = document.getElementById("rail-prev");
const railNext = document.getElementById("rail-next");

const slides = [
  {
    src: "../assets/product_dopamints.png",
    transform: "scale(1) rotate(0deg)",
    alt: "DOPAMINT Original Fresh mint pack",
  },
  {
    src: "../assets/product_dopamints.png",
    transform: "scale(1.03) rotate(-2deg)",
    alt: "DOPAMINT Original Fresh mint pack angled",
  },
  {
    src: "../assets/product_dopamints.png",
    transform: "scale(0.98) rotate(2deg)",
    alt: "DOPAMINT Original Fresh mint pack alternate angle",
  },
];

let currentSlide = 0;
let autoTimer = null;

function showLanding() {
  shopLanding.hidden = false;
  detailView.hidden = true;
  headerAction.textContent = "Explore Picks";
  window.clearInterval(autoTimer);
}

function showDetail(product) {
  if (product) {
    detailTitle.textContent = product.title;
    detailStock.textContent = `${product.stock} available`;
    detailDescription.textContent = product.description;
  }

  shopLanding.hidden = true;
  detailView.hidden = false;
  headerAction.textContent = "Back to Shop";
  activateSlide(0);
  startAutoRotate();
}

function activateSlide(index) {
  currentSlide = index;
  const slide = slides[index];

  productImage.src = slide.src;
  productImage.alt = slide.alt;
  productImage.style.transform = slide.transform;

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1600);
}

function startAutoRotate() {
  window.clearInterval(autoTimer);
  autoTimer = window.setInterval(() => {
    const next = (currentSlide + 1) % slides.length;
    activateSlide(next);
  }, 3200);
}

for (const dot of dots) {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.slide);
    if (Number.isInteger(index) && index >= 0 && index < slides.length) {
      activateSlide(index);
      startAutoRotate();
    }
  });
}

for (const card of productCards) {
  card.addEventListener("click", (event) => {
    if (!(event.currentTarget instanceof HTMLElement)) {
      return;
    }

    const product = {
      title: event.currentTarget.dataset.title || "DOPAMINT Original Fresh",
      stock: event.currentTarget.dataset.stock || "102",
      description:
        event.currentTarget.dataset.description ||
        "A cool refreshing mint that supports focus and freshness.",
    };

    showDetail(product);
    detailView.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const cardButton = card.querySelector(".card-btn");
  cardButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!(card instanceof HTMLElement)) {
      return;
    }

    const product = {
      title: card.dataset.title || "DOPAMINT Original Fresh",
      stock: card.dataset.stock || "102",
      description:
        card.dataset.description ||
        "A cool refreshing mint that supports focus and freshness.",
    };

    showDetail(product);
    detailView.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

headerAction.addEventListener("click", () => {
  if (detailView.hidden) {
    rail?.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Pick a product card to open details");
    return;
  }

  showLanding();
});

backToShopButton?.addEventListener("click", showLanding);

railPrev?.addEventListener("click", () => {
  rail?.scrollBy({ left: -220, behavior: "smooth" });
});

railNext?.addEventListener("click", () => {
  rail?.scrollBy({ left: 220, behavior: "smooth" });
});

orderNowButton?.addEventListener("click", () => {
  showToast("Added to cart: DOPAMINT Original Fresh");
});

learnMoreButton?.addEventListener("click", () => {
  const description = document.querySelector(".description");
  description?.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Scroll to explore product details");
});

showLanding();
