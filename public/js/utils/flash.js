export default class Flash {
    constructor() {
        this.flash = document.getElementById("flash-message");
    }

    show(type, message) {
        if (!this.flash) return;

        this.flash.textContent = message;
        this.flash.className =
            "fixed top-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded shadow-md text-white opacity-0 transition-opacity duration-500 z-50";

        if (type === "success") this.flash.classList.add("bg-green-500");
        if (type === "error") this.flash.classList.add("bg-red-500");
        if (type === "info") this.flash.classList.add("bg-blue-500");

        this.flash.classList.remove("hidden");

        setTimeout(() => this.flash.classList.remove("opacity-0"), 50);
        setTimeout(() => this.flash.classList.add("opacity-0"), 3000);
    }
}
