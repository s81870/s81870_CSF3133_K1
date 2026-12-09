//Automatic Slideshow
const slides = [
  {
    src: "https://picsum.photos/id/1015/800/350",
    caption: "Mountain River View"
  },
  {
    src: "https://picsum.photos/id/1016/800/350",
    caption: "Canyon Valley"
  },
  {
    src: "https://picsum.photos/id/1025/800/350",
    caption: "Friendly Pup"
  }
];

let index = 0;

setInterval(function () {
  index = index + 1;
  if (index >= slides.length) {
    index = 0;
  }
  document.getElementById("slide-img").src = slides[index].src;
  document.getElementById("slide-caption").textContent = slides[index].caption;
}, 3000);

//Collapsible Section
function toggleBox() {
  const panel = document.getElementById("collapse-panel");
  if (panel.style.display === "block") {
    panel.style.display = "none";
  } else {
    panel.style.display = "block";
  }
}

//Form Message
function showLoginMessage(event) {
  event.preventDefault();
  const username = document.getElementById("user").value;
  document.getElementById("login-msg").textContent = "Logged in as " + username;
  return false;
}