function a() {
  document.getElementsByClassName("roe")[0].style.color = "red";
  document.getElementsByClassName("roe")[1].style.backgroundColor == "blue"
    ? (document.getElementsByClassName("roe")[1].style.backgroundColor = "red")
    : (document.getElementsByClassName("roe")[1].style.backgroundColor =
        "blue");
}

function left() {
  document.getElementsByClassName("left")[0].style.display =
    document.getElementsByClassName("left")[0].style.display == "block"
      ? "none"
      : "block";
}
