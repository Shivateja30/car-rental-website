function showCarDetails(name, price, fuel, sunroof, seats){

document.getElementById("popup").style.display = "block";

document.getElementById("carName").innerText = name;
document.getElementById("price").innerText = "Price : " + price;
document.getElementById("fuel").innerText = "Fuel : " + fuel;
document.getElementById("sunroof").innerText = "Sunroof : " + sunroof;
document.getElementById("seats").innerText = "Seats : " + seats;

}

function closePopup(){
document.getElementById("popup").style.display = "none";
}