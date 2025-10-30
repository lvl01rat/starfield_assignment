let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); // This gives you the drawing context, like a pencil

import { Star } from "./star.js";

let mySpecialStar = new Star(canvas, pencil);
mySpecialStar.draw();

let mySpectacularStar = new Star(canvas, pencil);
mySpectacularStar.draw();

let myAmazingStar = new Star(canvas, pencil);
myAmazingStar.draw();

//draw stars
let stars = [
    mySpecialStar,
    mySpectacularStar,
    myAmazingStar
   
];
//draws hundreds and hundreds and hundreds of stars
for(let i = 0; i < 500; i++) {
    let star = new Star(canvas, pencil);
    stars.push(star);
}




function gameLoop() {
    


    //erase the canvas
    pencil.clearRect(0, 0, canvas.width, canvas.height);
    //draw background
        //check styles.css
    
    //move stars
    for(let i = 0; i < stars.length; i++) {
        stars[i].move();
        stars[i].draw();
    }
   



}

setInterval(gameLoop, 30);