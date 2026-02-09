function upDate(previewPic) {
  console.log("Focus or mouseover triggered");
  console.log("Alt:", previewPic.alt);
  console.log("Source:", previewPic.src);

  let imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.textContent = previewPic.alt;
}

function undo() {
  console.log("Blur or mouseleave triggered");

  let imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("Page loaded - adding tabindex");

  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
