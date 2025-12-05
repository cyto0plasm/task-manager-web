export function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.classList.add("opacity-100"); // if you want a fade-in effect
}

export function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("opacity-100");
}

// optional: bind all buttons with data attributes
export function initModals() {
    document.querySelectorAll("[data-modal-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openModal(btn.dataset.modalOpen);
        });
    });
    document.querySelectorAll("[data-modal-close]").forEach((btn) => {
        btn.addEventListener("click", () => {
            closeModal(btn.dataset.modalClose);
        });
    });
}
