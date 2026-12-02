let classifier;

let imageModelURL = "https://teachablemachine.withgoogle.com/models/IkjZVK1Ao/";

let video;
let label = "Model loading...";
let pendingLabel = null;
let pendingLabelSince = 0;
const labelConfirmationTime = 1000;

async function setup() {
  classifier = await ml5.imageClassifier(imageModelURL);
 
  createCanvas(800, 600);

  video = createCapture(VIDEO, { flipped: true });
  video.size(800, 600);
  video.hide();

  classifier.classifyStart(video, gotResult);

   textSize(32);
}

function draw() {
  noStroke();

  fill(0, 0, 0);
  rect(0, 0, width, 60);
  text(label, 20, 40);

  if (label == "Turkey") {
    push();
    tint(255, 0, 0);
    image(video, 0, 0);
    fill('orange');
    text("Gobble Gobble!", 20, 100);
    pop();

  } else if (label == "Reindeer") {
    push();
    tint(0, 255, 0);
    image(video, 0, 0);
    fill('red');
    text("Merry Christmas!", 20, 100);
    pop();
  } else if (label == "Default"){
    push();
    tint(255, 255, 255);
    image(video, 0, 0);
    fill('blue');
    text("Default", 20, 100);
    pop();
  }
}

function gotResult(results) {
  const resultLabel = results[0].label;

  if (resultLabel === label) {
    pendingLabel = null;
    return;
  }

  if (resultLabel !== pendingLabel) {
    pendingLabel = resultLabel;
    pendingLabelSince = millis();
    return;
  }

  if (millis() - pendingLabelSince >= labelConfirmationTime) {
    label = pendingLabel;
    pendingLabel = null;
  }
}