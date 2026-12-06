


let rabbit;
let x = 75;
let speed = 3;

async function setup() {
  createCanvas(500, 400);
  rabbit = await loadImage('rabbit.png');
  imageMode(CENTER);
}

function draw() {
  background(220, 240, 255);

  // 토끼 캐릭터 그리기
  image(rabbit, x, 200, 150, 150);

  // 토끼 이동하기
  x = x + speed;

  // 화면 끝에서 방향 바꾸기
  if (x >= 425 || x <= 75) {
    speed = -speed;
  }
}
