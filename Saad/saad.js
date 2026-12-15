const cards = document.querySelectorAll(".faculty-card");

cards.forEach(function (card) {
  card.addEventListener("click", function () {
    let name = card.querySelector("h3").textContent;
    let role = card.querySelector("p").textContent;
    alert(name + " - " + role);
  });
});
```[cite: 1]
