//4.22수정본

let img;
let table;
const margin=20;

const canvas1W=330;
const canvas1H=400;
const canvas2W=670;
const canvas2H=1000;
const canvas3W=670;
const canvas3H=480;

const box1X=20;
const box1Y=600+20;
const box2X=box1X+canvas1W+margin;
const box2Y=600;
const box3X=box2X+canvas1W+margin;
const box3Y=10;
const box4X=box3X+canvas2W+margin;
const box4Y=20;
const box5X=box4X;
const box5Y=500;

const mX=30;
const mY=530;

let data = [18, 11, 74, 67, 17, 28, 0, 7, 6, 2, 18, 31];
eu_data=[49/279, 24/279, 28/279, 36/279, 6/279, 1/279, 14/279, 121/279];

const canvasW = 670;
const canvasH = 480;
const rectW = 600;
const rectH = 400;
const padding = 20; // 그래프와 경계 사이 여백

let rectX, rectY;


function preload() {
img = loadImage('https://upload.wikimedia.org/wikipedia/commons/d/dc/Map_of_South_Korea-blank.svg');
}

function setup() {
createCanvas(2100, 1040);
background(40,35,35);
textAlign(CENTER, CENTER);
rectX = box4X+padding+margin;
rectY = box4Y+padding+margin;
}

function draw() {
    boxSet();
    box1_count_back();
    //box1_count_text();
    //background(0);
    //drawChartBox();
    //drawAxes(); 
    //drawLineGraph(); 그래프
    //drawLabelsAndTitle(); 글
    drawChartBox();
  drawAxes();
  drawLineGraph();
  drawLabelsAndTitle();
  image(img, box3X, box3Y, canvas2W, canvas2H);
  
      textStyle(BOLD);
    // Draw the map first
    noStroke()

    // 경기도 (129.9)
    fill(240, 10, 10, 110);
    ellipse(box3X+270, box3Y+250, 250);
    fill(0);
    textSize(50);
    text("129.9건", box3X+270, box3Y+230);
    
    
    // 강원특별자치도 (74.1)
    fill(0,130);
    ellipse(box3X+400, box3Y+180, 100);
    fill(0);
    textSize(26);
    text("74.1", box3X+400, box3Y+155);
    textSize(22);
    text("건", box3X+400, box3Y+183);
    
    // 경상북도 (85.8)
    fill(60, 0, 0, 120);
    ellipse(box3X+450, box3Y+400, 160);
    fill(0);
    textSize(40);
    text("85.8", box3X+450, box3Y+365);
    textSize(35);
    text("건", box3X+450, box3Y+407);
    
    // 충청남도 (39.6)
    fill(60, 0, 0, 120);
    ellipse(box3X+200, box3Y+410, 100);
    fill(0);
    textSize(30);
    text("39.6", box3X+200, box3Y+385);
    textSize(22);
    text("건", box3X+200, box3Y+415);
    
    // 충청북도 (24.9)
    fill(60, 0, 0, 120);
    ellipse(box3X+320, box3Y+350, 80);
    fill(0);
    textSize(20);
    text("24.9", box3X+320, box3Y+330);
    textSize(18);
    text("건", box3X+320, box3Y+355);
    
    // 전북특별자치도 (26.7)
    fill(60, 0, 0, 120);
    ellipse(box3X+250, box3Y+530, 85);
    fill(0);
    textSize(26);
    text("26.7", box3X+250, box3Y+510);
    textSize(20);
    text("건", box3X+250, box3Y+535);
    
    // 전라남도 (37.7)
    fill(60, 0, 0, 120);
    ellipse(box3X+235, box3Y+670, 100);
    fill(0);
    textSize(25);
    text("37.7", box3X+235, box3Y+645);
    textSize(22);
    text("건", box3X+235, box3Y+675);
    
    // 경상남도 (49)
    fill(60, 0, 0, 120);
    ellipse(box3X+400, box3Y+600, 120);
    fill(0);
    textSize(30);
    text("49.0", box3X+400, box3Y+570);
    textSize(25);
    text("건", box3X+400, box3Y+600);
    
    // 부산광역시 (13.7)
    fill(0,130);
    ellipse(box3X+520, box3Y+630, 30);
    fill(0);
    textSize(10);
    text("13.7", box3X+520, box3Y+625);
    
    // 울산광역시 (11.9)
    fill(0,130);
    ellipse(box3X+540, box3Y+550, 30);
    fill(0);
    textSize(10);
    text("11.9", box3X+540, box3Y+545);
    
    // 대구광역시 (10.6)
    fill(0,130);
    ellipse(box3X+450, box3Y+500, 50);
    fill(0);
    textSize(15);
    text("10.6", box3X+450, box3Y+494);
    
    // 인천광역시 (18.3)
    fill(0,130);
    ellipse(box3X+170, box3Y+210, 30);
    fill(0);
    textSize(10);
    text("18.3", box3X+170, box3Y+205);
    
    // 서울특별시 (9.5)
    fill(0,130);
    ellipse(box3X+210, box3Y+200, 40);
    fill(0);
    textSize(12);
    text("9.5", box3X+210, box3Y+195);
    
    // 세종시 (3.9) - 추가
    fill(0,130);
    ellipse(box3X+260, box3Y+380, 20);
    fill(0);
    textSize(8);
    text("3.9", box3X+260, box3Y+377);
    
    // 대전광역시 (6.5) - 추가
    fill(0,130);
    ellipse(box3X+270, box3Y+420, 30);
    fill(0);
    textSize(10);
    text("6.5", box3X+270, box3Y+415);
    
    // 광주광역시 (3.1) - 추가
    fill(0,130);
    ellipse(box3X+200, box3Y+620, 30);
    fill(0);
    textSize(12);
    text("3.1", box3X+200, box3Y+615);
    count();
    back();
    title();  
    Circle();
    money();

  }

function boxSet(){
    fill(60,60,60);
    noStroke();
    rect(box1X,box1Y,canvas1W,canvas1H,20);
    rect(box2X,box1Y,canvas1W,canvas1H,20);
    rect(box3X,margin,canvas2W,canvas2H,20);
    rect(box4X,margin,canvas3W,canvas3H,20);
    rect(box4X,margin+canvas3H+margin,canvas3W,canvas3H+20,20);
  
}

function back(){
  strokeWeight(1);
  stroke(140,0,0);
  for (let i = 0; i <= 60; i++) {
    let x = 30 + i * 10;
    let y1;
    if (i < 32) {
      y1 = 580 - i * 10;
  } else if (i < 43) {
      y1 = 210;
    } else {
      y1 = 210 + (i - 42) * 10;
  }
    line(x, y1, x, 580);
  }
  

  strokeWeight(3);
  stroke(110,30,30);
  for (let x = 30; x <= 280; x += 10) {
    let y1 = x + 280;
    line(x, y1, x, 580);
  }
  
  strokeWeight(3);
  stroke(140,35,35);
  //290~380
for (let x = 290; x <= 380; x += 10) {
  let y1 = 870 - x;
  line(x, y1, x, 580);
}
//390~400
for (let x = 390; x <= 400; x += 10) {
  line(x, 470, x, 580);
}
//410~480
for (let x = 410; x <= 480; x += 10) {
  let y1 = x - 10;
  line(x, y1, x, 580);
}
//490~690
for (let x = 490; x <= 690; x += 10) {
  let y1 = 1020 - x;
  line(x, y1, x, 580);
}
}

function box1_count_back(){
    noStroke();
    fill(230,150,120);
    triangle(80,870,95,1020,200,1020); 
    triangle(100, 1020, 340, 1020,220,900);
    triangle(95,1020,60,937,80,870);

    fill(205,90,90);
    triangle(60,937,120,980,35,1020);
    triangle(35,1020,90,990,120,1020);
    triangle(60,937,80,870,90,1020);  
}


function drawChartBox() {
    fill(30, 40, 100, 60);
    stroke(180);
    rect(rectX, rectY, rectW, rectH);
  }
  
  function drawAxes() {
    stroke(255);
    strokeWeight(2);
    // x축
    line(rectX + padding, rectY + rectH - padding, rectX + rectW - padding, rectY + rectH - padding);
    // y축
    line(rectX + padding, rectY + rectH - padding, rectX + padding, rectY + padding);
  
    // x축 눈금 & 숫자
    let n = data.length;
    let xStep = (rectW - 2 * padding) / (n - 1);
    textSize(13);
    fill(255);
    for (let i = 0; i < n; i++) {
      let x = rectX + padding + xStep * i;
      let y = rectY + rectH - padding;
      textAlign(CENTER, TOP);
      noStroke(); // 텍스트에 테두리 없음
      text(i + 1, x, y + 8);
      stroke(180); // 눈금선만 회색
      line(x, y - 4, x, y + 4);
    }
  
    // y축 눈금 & 숫자
    let maxData = max(data), minData = min(data);
    let numTicks = 5;
    for (let i = 0; i <= numTicks; i++) {
      let value = minData + (maxData - minData) * (i / numTicks);
      let y = map(value, minData, maxData, rectY + rectH - padding, rectY + padding);
      textAlign(RIGHT, CENTER);
      noStroke(); // 텍스트에 테두리 없음
      text(nf(value, 0, 0), rectX + padding - 8, y);
      stroke(180); // 눈금선만 회색
      line(rectX + padding - 4, y, rectX + padding + 4, y);
    }
  }
  
  function drawLineGraph() {
    let n = data.length;
    let maxData = max(data), minData = min(data);
    let xStep = (rectW - 2 * padding) / (n - 1);
  
    stroke(255, 200, 0); // 그래프 선만 노란색
    strokeWeight(3);
    noFill();
    beginShape();
    for (let i = 0; i < n; i++) {
      let x = rectX + padding + xStep * i;
      let y = map(data[i], minData, maxData, rectY + rectH - padding, rectY + padding);
      vertex(x, y);
    }
    endShape();
  }
  
  function drawLabelsAndTitle() {
    fill(255);
    noStroke(); // 텍스트에 테두리 없음
    textSize(20);
    textAlign(CENTER, TOP);
    text("2015~2024년 월별 산불 발생 건수(평균)", rectX + rectW/2, rectY-25);
    textSize(15);
  
    // x축 레이블
    textAlign(CENTER, TOP);
    text("월별", rectX + rectW/2, rectY + rectH - padding + 35);
  
    // y축 레이블(세로)
    push();
    translate(rectX + padding - 40, rectY + rectH/2);
    rotate(-HALF_PI);
    textAlign(CENTER, TOP);
    text("발생건수(단위: 건)", 0, 0);
    pop();
  }

function Circle(){
  textAlign(CENTER, CENTER);
  let ctx = drawingContext;

ctx.shadowOffsetX = 5;
ctx.shadowOffsetY = 5;
ctx.shadowBlur = 10;
ctx.shadowColor = 'rgba(50, 45, 45, 0.5)';
    start=0;
    //원그래프
    noStroke();
    for(let i=0; i<eu_data.length; i++){
        fill(220*i/8+30,30,30);
        end=start+eu_data[i];
 arc(box5X+335,box5Y+270,350,350,start*2*PI,end*2*PI);
        start=end; 
    }
  
  fill(80,75,75);
  ellipse(box5X+335,box5Y+270,250,250);
    textSize(30);
    stroke(255);
    text('2024년 산불 ',box5X+335,box5Y+255);
    text('발생 원인',box5X+335,box5Y+295);
    noFill();
    noStroke();
    fill(255);
    //기타
    strokeWeight(2);
    ellipse(box5X+400, box5Y+140, 10, 10);
    line(box5X+350,box5Y+180,box5X+440,box5Y+110);
    line(box5X+450,box5Y+110,box5X+520,box5Y+110);
    textSize(20);
    text('기타',box5X+560,box5Y+110);
      
    //입산자실화
    ellipse(box5X+460, box5Y+350, 10, 10);
    line(box5X+430,box5Y+330,box5X+520,box5Y+330);
    line(box5X+450,box5Y+110,box5X+520,box5Y+110);
    textSize(20);
    text('입산자실화',box5X+570,box5Y+360);

    //담뱃불실화
    ellipse(box5X+200, box5Y+330, 10, 10);
    line(box5X+225,box5Y+330,box5X+160,box5Y+360);
    line(box5X+160,box5Y+360,box5X+130,box5Y+360);
    textSize(20);
    text('담뱃불실화',box5X+120,box5Y+370);

    //쓰레기소각
    ellipse(box5X+280, box5Y+410, 10, 10);
    line(box5X+280,box5Y+410,box5X+255,box5Y+440);
    line(box5X+255,box5Y+440,box5X+220,box5Y+440);
    textSize(20);
    text('쓰레기소각',box5X+210,box5Y+450);

    //논밭두렁소각
    ellipse(box5X+370, box5Y+410, 10, 10);
    line(box5X+360,box5Y+380,box5X+390,box5Y+440);
    line(box5X+390,box5Y+440,box5X+430,box5Y+440);
    textSize(20);
    text('논밭두렁소각',box5X+440,box5Y+470);

    //건축물화재
    ellipse(box5X+190, box5Y+235, 10, 10);
    line(box5X+210,box5Y+235,box5X+150,box5Y+235);
    line(box5X+150,box5Y+235,box5X+100,box5Y+180);
    textSize(20);
    text('건축물화재',box5X+80,box5Y+190);    

    //성묘객실화
    ellipse(box5X+190, box5Y+267, 10, 10);
    line(box5X+210,box5Y+270,box5X+130,box5Y+270);
    line(box5X+130,box5Y+270,box5X+120,box5Y+290);
    textSize(20);
    text('성묘객실화',box5X+80,box5Y+310); 

    //어린이불장난
    ellipse(box5X+170, box5Y+255, 10, 10);
    line(box5X+180,box5Y+257,box5X+145,box5Y+257);
    line(box5X+130,box5Y+270,box5X+120,box5Y+290);
    textSize(20);
    text('어린이불장난',box5X+70,box5Y+255); 

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
}

function money(){
fill(100);

    strokeWeight(6);
    fill(245,215,70);
//    rect(20,250,100, 70);
    stroke(0);
    ellipse(box2X+80,box2Y+320,100,50);
    ellipse(box2X+80,box2Y+310,100,50);
    ellipse(box2X+80,box2Y+300,100,50);
    ellipse(box2X+80,box2Y+290,100,50);
    ellipse(box2X+80,box2Y+280,100,50);
    ellipse(box2X+80,box2Y+270,100,50);
    ellipse(box2X+80,box2Y+260,100,50);
    ellipse(box2X+80,box2Y+250,100,50);
    line(box2X+30,box2Y+250,box2X+30,box2Y+320);
    line(box2X+130,box2Y+250,box2X+130,box2Y+320);

    textSize(45);
    fill(0);
    text('S',box2X+80,box2Y+253);


    line(box2X+80,box2Y+230,box2X+80,box2Y+270);


    strokeWeight(1);
    noFill();
    stroke(255);
    textSize(30);
    text("2024년 산불 피해",box2X+165,box2Y+80);
    textSize(90);
    fill(255);
    text("92억원",box2X+165,box2Y+170);


    strokeWeight(4);
    line(box2X+200,box2Y+280,box2X+180,box2Y+240);
    line(box2X+270,box2Y+300,box2X+315,box2Y+275);
    strokeWeight(6);
    line(box2X+235,box2Y+285,box2X+240,box2Y+240);

    rotate(QUARTER_PI/2);

    fill(245,215,70);

    stroke(0);

    rect(box2X+380,box2Y+220,100,20);
    ellipse(box2X+530,box2Y+60,100,50);
    ellipse(box2X+530,box2Y+40,100,50);


    textSize(45);
    fill(0);
    text('S',box2X+530,box2Y+43);
    strokeWeight(4);
    line(box2X+480,box2Y+40,box2X+480,box2Y+60);
    line(box2X+580,box2Y+45,box2X+580,box2Y+65);
    strokeWeight(6);
    line(box2X+530,box2Y+20,box2X+530,box2Y+60);
  }

function title(){
  textSize(40);
  noStroke();
  fill(255);
  text("데이터로 보는",180,100);
  textSize(100);
  text("산불",435,100);
}

function count(){
  strokeWeight(1);
  noFill();
  stroke(255);
  textSize(30);
  text("2024년 산불 횟수",box1X+160,box1Y+45);
  textSize(90);
  fill(255);
  text("279건",box1X+165,box1Y+100);

}
