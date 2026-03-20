function toggleTheme() {
  document.body.classList.toggle("light")

  const icon = document.querySelector("#toggle i")

  if (document.body.classList.contains("light")) {
    icon.classList.replace("fa-moon", "fa-circle-half-stroke")
  } else {
    icon.classList.replace("fa-circle-half-stroke", "fa-moon")
  }
}
