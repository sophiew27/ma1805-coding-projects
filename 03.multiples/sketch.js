

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  //let i = 0;
 // while(i<100){
  //  r = random(20)
  // circle(50+r, 50+i, i);
  // i+=10;

  let select = 0;
  let rgb = [255, 0, 0];
  circle(50, 50, 50);

  fill(rgb);
  if(select == 1){
    rgb = [0, 255, 0];
  }

  for(let i=0; i<=100; i=i+3){
    r = random(70)
    circle(120+r, 30+i, i);
  }
}
  

function mouseClicked() {
  if (select==0){
      select=1;
  }else{
      select=0;
  }
  return false;
}

