

window.onload = () => {
  let bars = document.querySelectorAll(".progress");

  bars.forEach(bar => {
    bar.style.width = bar.classList.contains("html") ? "90%" :
                      bar.classList.contains("css") ? "80%" :
                      "70%";
  });
};