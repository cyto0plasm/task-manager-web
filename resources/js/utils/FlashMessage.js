export default class Flash {
    constructor() {
        this.queue = [];
        this.isShowing = false;

        let flash = document.getElementById("flash-message");
        if (!flash) {
            flash = document.createElement("div");
            flash.id = "flash-message";
            flash.className = "hidden";
            document.body.appendChild(flash);
        }
        this.flash = flash;
    }

    show(type, message, duration = 3000) {
        this.queue.push({ type, message, duration });
        if (!this.isShowing) this.next();
    }

    next() {
        if (this.queue.length === 0) {
            this.isShowing = false;
            return;
        }

        this.isShowing = true;
        const { type, message, duration } = this.queue.shift();

        this.flash.textContent = message;
        this.flash.className =
            "fixed top-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded shadow-md text-white opacity-0 transition-opacity duration-500 z-50";
        const typeClass =
            {
                success: "bg-green-500",
                error: "bg-red-500",
                info: "bg-blue-500",
            }[type] || "bg-gray-500";
        this.flash.classList.add(typeClass);
        this.flash.classList.remove("hidden");

        requestAnimationFrame(() => this.flash.classList.remove("opacity-0"));

        setTimeout(() => {
            this.flash.classList.add("opacity-0");
            setTimeout(() => {
                this.flash.classList.add("hidden");
                this.next();
            }, 500);
        }, duration);
    }
}
