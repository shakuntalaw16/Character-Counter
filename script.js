function countText() {
  var text = document.getElementById("text").value;
  var chars = document.getElementById("chars");
  var words = document.getElementById("words");
  var left = document.getElementById("left");

  chars.innerHTML = text.length;
  left.innerHTML = 100 - text.length;

  if (text.trim() == "") {
    words.innerHTML = 0;
  } else {
    words.innerHTML = text.trim().split(/\s+/).length;
  }
}
function clearText() {
  document.getElementById("text").value = "";
  countText();
}
