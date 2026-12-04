var weight = 60;
var height = 165;
var age = 21;

var gender = "male";
var bmr = 0;

if (gender == "male") {

    bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;

}
else {

    bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;

}

console.log(bmr);