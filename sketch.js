let x, y,d,r,g,b;
let centerX, centerY; 
let xDir, yDir;        
let range = 20;     
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);
  
  x = width/2;
  y = height/2;
  d = 200;
  background(255,255,255);
  xDir = random(-0.5,0.5);
  yDir = random(-0.5,0.5);

  centerX = width / 2;
  centerY = height / 2;

}

function draw() {
  fill(255, 10);
  noStroke();
  rect(0, 0, width, height);


  r = random(10,255);
  g = random(10,255);
  b = random(10,255);
  
  noStroke();
  fill(r,g,b,25);
  circle(x,y,100);
  noStroke();
  fill(243,179,178,35);
  circle(x,y,d);
  noStroke();
  fill(226,165,199,35);
  circle(x / 2,y / 2,100);
   fill(96,176,229,35);
  circle(x / 4,y / 4,50);
   fill(226,165,199,25);
  circle(x * 1.5,y * 1.5,100);
  fill(96,176,229,25);
  circle(x * 1.7,y * 1.7,50);



  x += xDir;
  y += yDir;


  let distFromCenter = dist(x, y, centerX, centerY);
  if (distFromCenter > range) {
  
    let angle = atan2(y - centerY, x - centerX);
    x = centerX + cos(angle) * range; 
    y = centerY + sin(angle) * range;

 
    xDir = -xDir;
    yDir = -yDir;
  }


if (mouseIsPressed)
{


fill(96,176,229);
circle(mouseX,mouseY,50);



}
function keyPressed(){

if (key === 'c')
{
setup();
}
}
}




