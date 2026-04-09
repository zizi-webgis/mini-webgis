let map = document.getElementById("map");
let markers = [];

// CLASS MARKER
class Marker {
  constructor(x, y, type = "red") {
    this.x = x;
    this.y = y;
    this.type = type;

    this.element = document.createElement("div");
    this.element.className = "marker";

    this.element.style.left = x + "px";
    this.element.style.top = y + "px";

    this.setColor(type);

    this.element.addEventListener("click", () => this.onClick());
  }

  setColor(type) {
    if (type === "red") this.element.style.background = "red";
    if (type === "blue") this.element.style.background = "blue";
    if (type === "green") this.element.style.background = "green";
  }

  onClick() {
    alert(`Marker (${this.type}) di posisi (${this.x}, ${this.y})`);
  }

  addTo(map) {
    map.appendChild(this.element);
  }

  remove() {
    this.element.remove();
  }

  filter(type) {
    if (type === "all") {
      this.element.style.display = "block";
    } else {
      this.element.style.display = (this.type === type) ? "block" : "none";
    }
  }
}

// ADD MARKER (RANDOM RGB)
const types = ["red", "blue", "green"];

document.getElementById("btnAdd").addEventListener("click", () => {
  let x = Math.random() * 380;
  let y = Math.random() * 380;

  let randomType = types[Math.floor(Math.random() * types.length)];

  let marker = new Marker(x, y, randomType);
  marker.addTo(map);

  markers.push(marker);
});

// CLEAR ALL
document.getElementById("btnClear").addEventListener("click", () => {
  markers.forEach(marker => marker.remove());
  markers = [];
});

// FILTER BUTTONS
document.getElementById("showAll").addEventListener("click", () => {
  markers.forEach(marker => marker.filter("all"));
});

document.getElementById("showRed").addEventListener("click", () => {
  markers.forEach(marker => marker.filter("red"));
});

document.getElementById("showBlue").addEventListener("click", () => {
  markers.forEach(marker => marker.filter("blue"));
});

document.getElementById("showGreen").addEventListener("click", () => {
  markers.forEach(marker => marker.filter("green"));
});