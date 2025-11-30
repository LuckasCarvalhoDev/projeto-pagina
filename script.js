document.querySelectorAll(".post img").forEach(img => {
    img.addEventListener("click", () => {
        img.classList.add("active-effect");

        setTimeout(() => {
            img.classList.remove("active-effect");
        }, 180);
    });
});