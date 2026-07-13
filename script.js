/* .js files add interaction to your website */
/*array for fact generator*/
var factList = 
[
 "771 million people in the world live without clean water.", /*0*/
 "1 child dies every two minutes from water-related diseases.", /*1*/
 "In Africa alone, women spend 40 billion hours a year walking (to wells) for water.", /*2*/
 "More than 1 million Californians don’t have access to clean water at home, work or school.","About 25% of the world population is at high risk of running out of water.", "Every day, more than 800 children under 5, die from diarrhea caused by contaminated water, poor sanitation, and unsafe hygiene practices."]; /*3*/

var fact = document.getElementById("factHome");
var myBtn = document.getElementById("myBtn");
var count = 0;

myBtn.addEventListener("click", displayFact);

/*makes facts loop once all have been displayed*/
function displayFact(){
  fact.innerHTML = factList[count];
  count += 1;
  if (count == factList.length){
    count = 0;
  }
}

