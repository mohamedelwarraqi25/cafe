let styles = ["theme1", "theme2", "theme3", "theme4"];
let orderButtons = document.querySelectorAll(".order");

orderButtons.forEach(function (btn) {
  let oldText = btn.textContent.trim();

  btn.addEventListener("click", function () {
    let randomIndex = Math.trunc(Math.random() * styles.length);

    document.body.classList.remove(...styles);
    document.body.classList.add(styles[randomIndex]);

    btn.textContent = " ❤️طلبك هيوصلك يا باشا";

    setTimeout(function () {
      btn.textContent = oldText;
    }, 2000);
  });
});