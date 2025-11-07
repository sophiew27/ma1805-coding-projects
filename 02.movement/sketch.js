let i = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  circle(50, 50 ,5+i);

  i=i+1;
  if(i>100){
    i=0;
  }
}
