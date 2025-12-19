// variable to store audio
var mySound;
// function to create and play audio
function play() 
{
	mySound = new sound("assets/owl.mp3");
	mySound.play();
}
// custom sound object constructor
function sound(src)
{
	this.sound = document.createElement("audio");
	this.sound.src = src;
	// method to play the audio
	this.play = function()
	{this.sound.play();}

}
// function to pause audio by reloading page
function pause(src)
{
	window.location.reload();
}
// global variables for countdown and image movement
var count = 10;//countdown counter
var intervalidID;//stores interval ID
var x = 400;//image x position
var y = 100;//image y position
var changex=50;//horizontal movement speed
var changey=10;//vertical movement speed
var imgWidth = 100;//width of moving image
var imgHeight = 100;//height of moving image
// function to start image movement animation
function start()
{
	// disable start button and enable stop button
	document.getElementById("start").disabled =true;
	document.getElementById("done").disabled =false;

	// call moveImage every 500ms
	intervalidID=setInterval(moveImage,500);//1000= # of ms before next moveImage
}

// function to stop image movement and reset values
function done()
{
	// enable start button and disable stop button
	document.getElementById("start").disabled =false;
	document.getElementById("done").disabled =true;
    
	// stop the animation interval
	clearInterval(intervalidID);
    // reset image position
    x=400;
    y=100;
    // reset countdown
    count=10;
    document.getElementById("countdown").innerHTML=count;
}
// function to display and decrease countdown timer
function countdown() {
	// display current count
	document.getElementById("countdown").innerHTML = count;
	// decrement counter
	count--; // count = count - 1
}

// function to animate image movement across screen
function moveImage() {
	// get the moving image element
	var img = document.getElementById("movingImage");
	if (!img) return;

	// set image position on screen
	img.style.top = y + "px";
	img.style.left = x + "px";
	

	// bounce image horizontally when hitting edge
	if (x + imgWidth > window.innerWidth || x < 10) {
		changex = -changex;
	}
	// bounce image vertically when hitting edge
	if (y + imgHeight > window.innerHeight || y < 10) {
		changey = -changey;
	}
	// update position by movement speed
	x = x + changex;
	y = y + changey;
}
