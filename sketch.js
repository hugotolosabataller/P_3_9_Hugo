let img;
var bg=document.getElementById("bg");
var bgColor=0;
var guarda;

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("canvasWrapper");
  background(0);

  let uploadElement = document.getElementById("imageUpload");
  uploadElement.addEventListener("change", handleImageUpload);
}

function handleImageUpload(event) {
  let file = event.target.files[0];
  if (file) {
    let reader = new FileReader();
    reader.onload = function (e) {
      img = loadImage(e.target.result);
    };
    reader.readAsDataURL(file);
  }
}

function draw() {

  if(guarda== false){
    background(bgColor);
  }else{}

  if (img != null) {
    push();
    translate(mouseX, mouseY);
    image(img, 0, 0, 50, 50);
    //image(img, 0, 0, width, height);
    pop();
  }
}

function keyPressed(){
  if(key==="b"){
    guarda=true;
    bgColor=random(255);
    background(0);
  }else{}
}

function saveImg(){
  saveCanvas(canvas);
}