let currentImages = [];
let currentIndex = 0;

function showCarDetails(name, price, fuel, sunroof, seats, images){

document.getElementById("popup").style.display = "block";

document.getElementById("carName").innerText = name;
document.getElementById("price").innerText = "Price : " + price;
document.getElementById("fuel").innerText = "Fuel : " + fuel;
document.getElementById("sunroof").innerText = "Sunroof : " + sunroof;
document.getElementById("seats").innerText = "Seats : " + seats;

currentImages = images;

let gallery = document.getElementById("carGallery");
gallery.innerHTML = "";

images.forEach((img, index) => {

let image = document.createElement("img");
image.src = img;

image.onclick = function(){
openViewer(index);
};

gallery.appendChild(image);

});

}

function closePopup(){
document.getElementById("popup").style.display = "none";
}


/* IMAGE VIEWER */

function openViewer(index){

currentIndex = index;

document.getElementById("imageViewer").style.display = "flex";

document.getElementById("viewerImg").src = currentImages[currentIndex];

}

function closeViewer(){
document.getElementById("imageViewer").style.display = "none";
}

function nextImage(){

currentIndex++;

if(currentIndex >= currentImages.length){
currentIndex = 0;
}

document.getElementById("viewerImg").src = currentImages[currentIndex];

}

function prevImage(){

currentIndex--;

if(currentIndex < 0){
currentIndex = currentImages.length - 1;
}

document.getElementById("viewerImg").src = currentImages[currentIndex];

}