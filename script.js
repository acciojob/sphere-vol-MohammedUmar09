function volume_sphere() {
    //Write your code here
	let radius = Number(document.getElementById("radius").value);
	if(radius >= 0){
		document.getElementById("volume").value = ((4/3)*Math.PI*(radius**3)).toFixed(4);
	}
	else{
		document.getElementById("volume").value = "NaN";
	}
	return false;
} 

window.onload = function() {
	document.getElementById('MyForm').onsubmit = volume_sphere;
}
