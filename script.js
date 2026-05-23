const openBtn = document.getElementById("openBtn");
const messageSection = document.getElementById("messageSection");

openBtn.addEventListener("click", () => {
  messageSection.classList.remove("hidden");

  messageSection.scrollIntoView({
    behavior: "smooth"
  });
});

const heartBtn = document.getElementById("heartBtn");
const heartMessage = document.getElementById("heartMessage");

heartBtn.addEventListener("click", () => {
  heartMessage.classList.remove("hidden");
});