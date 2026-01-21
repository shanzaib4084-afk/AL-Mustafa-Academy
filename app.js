  const toggleBtn = document.getElementById("navbarToggle");
  const menu = document.getElementById("navbarMenu");

  toggleBtn.addEventListener("click", () => {
    if (menu.style.display === "flex") {
      menu.style.display = "none";
    } else {
      menu.style.display = "flex";
    }
  });
