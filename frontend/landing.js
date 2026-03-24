const cards = [...document.querySelectorAll(".flavor-card")];
const modal = document.getElementById("product-modal");
const backdrop = document.getElementById("modal-backdrop");
const closeButton = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalStock = document.getElementById("modal-stock");
const modalDescription = document.getElementById("modal-description");
const modalPrice = document.getElementById("modal-price");
const modalImage = document.getElementById("modal-image");
const modalOrder = document.getElementById("modal-order");
const orderToast = document.getElementById("order-toast");
const orderLoading = document.getElementById("order-loading");
const orderLoadingPanel = document.querySelector(".order-loading-panel");
const orderLoadingSpinner = document.querySelector(".order-loading-spinner");
const orderLoadingText = orderLoadingPanel?.querySelector("p");

let selectedTitle = "DOPAMINT Original Fresh";
let isOrderProcessing = false;

function showOrderToast(message) {
  if (!orderToast) {
    return;
  }

  orderToast.textContent = message;
  orderToast.hidden = false;
  orderToast.classList.add("is-visible");

  window.clearTimeout(showOrderToast.timer);
  showOrderToast.timer = window.setTimeout(() => {
    orderToast.classList.remove("is-visible");
    window.setTimeout(() => {
      orderToast.hidden = true;
    }, 180);
  }, 1700);
}

function setOrderLoading(isVisible) {
  if (!orderLoading) {
    return;
  }

  orderLoading.hidden = !isVisible;
}

function setOrderLoadingState(state) {
  const isSuccess = state === "success";

  orderLoadingPanel?.classList.toggle("is-success", isSuccess);

  if (orderLoadingSpinner) {
    orderLoadingSpinner.hidden = isSuccess;
  }

  if (orderLoadingText) {
    orderLoadingText.textContent = isSuccess
      ? "Order Complete"
      : "Processing your order...";
  }
}

function openModalFromCard(card) {
  if (!(card instanceof HTMLElement) || !modal) {
    return;
  }

  const cardImage = card.querySelector(".product-visual img");
  const fallbackImage = "../assets/product_dopamints.png";

  selectedTitle = card.dataset.title || "DOPAMINT Original Fresh";
  modalTitle.textContent = selectedTitle;
  modalStock.textContent = card.dataset.stock || "102 available";
  modalDescription.textContent =
    card.dataset.description ||
    "A cool refreshing mint that supports focus and freshness.";
  modalPrice.textContent = card.dataset.price || "From 450P";
  modalImage.src = cardImage?.getAttribute("src") || fallbackImage;
  modalImage.alt = selectedTitle;

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeModal() {
  if (!modal) {
    return;
  }

  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

for (const card of cards) {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openModalFromCard(card);
  });
}

closeButton?.addEventListener("click", closeModal);
backdrop?.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeModal();
  }
});

modalOrder?.addEventListener("click", () => {
  if (isOrderProcessing) {
    return;
  }

  isOrderProcessing = true;
  modalOrder.disabled = true;
  setOrderLoadingState("processing");
  setOrderLoading(true);

  const waitMs = 2000 + Math.floor(Math.random() * 1001);
  window.setTimeout(() => {
    setOrderLoadingState("success");

    window.setTimeout(() => {
      setOrderLoading(false);
      setOrderLoadingState("processing");
      modalOrder.disabled = false;
      isOrderProcessing = false;
    }, 1300);
  }, waitMs);
});
