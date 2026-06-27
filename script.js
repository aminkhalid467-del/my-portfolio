// Modal Element Targets
const modal = document.getElementById("cvModal");
const openBtn = document.getElementById("openCvBtn");
const closeBtn = document.querySelector(".close-btn");

// View CV trigger
openBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

// Close trigger (X button)
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close trigger (Outside click)
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});