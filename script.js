const submitBtn = document.querySelector(".submit-btn");
const firstScreen = document.querySelector(".first-screen");
const secondScreen = document.querySelector(".second-screen");
const ratingMsg = document.querySelector(".rating-msg")

submitBtn.addEventListener("click", () => {
    firstScreen.classList.add("delete");
    secondScreen.classList.add("show")
})

document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        ratingMsg.innerText = `You selected ${btn.innerText} out of 5`
        document.querySelectorAll(".btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active")
    })
})