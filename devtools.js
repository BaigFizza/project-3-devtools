// Log Info
console.log("Muffin's game has loaded");
console.info("Muffin is ready to play");

// Log Warning
console.warn("Only 4 friends are allowed");

// Log Error
console.error("Muffin could not find his treat");

// Log Table
console.table(outfits);

// Log Group
console.group("Muffin's Stats");
console.log("Weight:", pet_info.weight);
console.log("Happiness:", pet_info.happiness);
console.groupEnd();

// Log Custom (CSS styled)
console.log("%cMy Giga Pet", "color: orange; font-size: 24px; font-weight: bold;");
// ===== Browser-Logged Messages =====

// 404 – ask for a sound file that doesn't exist
fetch("sounds/purr.wav");

// TypeError – try to read the name of a pet that doesn't exist
setTimeout(function () {
  var missingPet = pets[5];          // there is no 6th pet, so this is undefined
  console.log(missingPet.name);      // reading .name of undefined → TypeError
}, 1000);

// Violation – a timer that freezes the page for 300ms
setTimeout(function () {
  var start = Date.now();
  while (Date.now() - start < 300) {}  // busy loop, blocks the page
}, 2000);
// ===== Debugging: Happiness Report (FIXED) =====
// Bug was: total / (pets.length - 1)  → divided by 0 with one pet
document.getElementById("report-button").addEventListener("click", happinessReport);

function happinessReport() {
  var total = 0;
  for (var i = 0; i < pets.length; i++) {
    total += pets[i].happiness;
  }
  var average = total / pets.length;
  document.getElementById("report").textContent = "Average happiness: " + average;
}