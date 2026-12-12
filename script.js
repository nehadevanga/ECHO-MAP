console.log("Script Loaded");

// Connect Robot Button
const button = document.getElementById("connectBtn");

button.addEventListener("click", function () {

    alert("Robot Connected Successfully!");

    document.getElementById("status").innerHTML = "🟢 Status: Online";
    document.getElementById("temp").innerHTML = "🌡️ Temperature: 30°C";
    document.getElementById("battery").innerHTML = "🔋 Battery: 95%";
    document.getElementById("crack").innerHTML = "📍 Crack Detected: No";

    document.getElementById("dashboard-temp").innerHTML = "30°C";
    document.getElementById("dashboard-sound").innerHTML = "72 dB";
    document.getElementById("dashboard-vibration").innerHTML = "Normal";
    document.getElementById("dashboard-battery").innerHTML = "95%";
});

// Start Inspection Button
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {

    document.getElementById("status").innerHTML = "🟢 Status: Inspecting...";

    const tiles = document.querySelectorAll(".tile-grid .tile");

    let current = 0;
    let temp = 30;
    let sound = 70;
    let battery = 100;
    let seconds = 0;

    tiles[current].classList.add("robot");
    tiles[current].innerHTML = "🤖";
    document.getElementById("log").innerHTML +=
"<br>✅ Tile " + (current + 1) + " inspected.";

    const timerInterval = setInterval(function () {

        seconds++;
        document.getElementById("timer").innerHTML =
        "⏱️ Time: " + seconds + " sec";

    },1000);

    const sensorInterval = setInterval(function(){

        temp++;
        sound += 2;
        battery--;

        document.getElementById("dashboard-temp").innerHTML = temp + "°C";
        document.getElementById("dashboard-sound").innerHTML = sound + " dB";
        document.getElementById("dashboard-battery").innerHTML = battery + "%";

        if(sound > 78){
            document.getElementById("dashboard-vibration").innerHTML = "High";
        }
        else{
            document.getElementById("dashboard-vibration").innerHTML = "Normal";
        }

    },1000);

    const robotInterval = setInterval(function(){

        tiles[current].classList.remove("robot");
        tiles[current].innerHTML = current + 1;

        current++;
        document.getElementById("xPos").innerHTML = current % 4;
document.getElementById("yPos").innerHTML = Math.floor(current / 4);

        if(current >= tiles.length){

            tiles[tiles.length-1].innerHTML="❌";
            tiles[tiles.length-1].classList.add("crack");

            document.getElementById("currentPosition").innerHTML="Tile 12 (Crack Found)";
            document.getElementById("status").innerHTML="✅ Status: Inspection Completed";
            document.getElementById("crack").innerHTML="📍 Crack Detected: Yes";
            document.getElementById("tilesScanned").innerHTML="12";
            document.getElementById("cracksFound").innerHTML="1";
            document.getElementById("inspectionResult").innerHTML="Inspection Completed";

            document.getElementById("progress-bar").style.width="100%";
            document.getElementById("progress-bar").innerHTML="100%";

            clearInterval(robotInterval);
            clearInterval(sensorInterval);
            clearInterval(timerInterval);

            alert("🚨 Crack Detected! Inspection Completed.");
            const today = new Date().toLocaleDateString();

document.getElementById("historyRow").innerHTML =
`
<td>${today}</td>
<td>12</td>
<td>1</td>
<td>Completed</td>
`;
            document.getElementById("defectType").innerHTML = "Surface Crack";
document.getElementById("severity").innerHTML = "High";
document.getElementById("recommendation").innerHTML =
"Replace the damaged tile and inspect nearby tiles.";
document.getElementById("log").innerHTML +=
"<br>❌ Crack detected at Tile 12.";
            return;
        }

        document.getElementById("currentPosition").innerHTML =
        "Tile " + (current + 1);

        let progress=((current+1)/tiles.length)*100;

        document.getElementById("progress-bar").style.width=progress+"%";
        document.getElementById("progress-bar").innerHTML=Math.round(progress)+"%";

        tiles[current].classList.add("robot");
        tiles[current].innerHTML="🤖";

    },1000);

});

// Reset Button
const resetBtn=document.getElementById("resetBtn");

resetBtn.addEventListener("click",function(){
    location.reload();
});
const forwardBtn = document.getElementById("forwardBtn");
const stopBtn = document.getElementById("stopBtn");
const homeBtn = document.getElementById("homeBtn");

forwardBtn.addEventListener("click", function () {
    document.getElementById("robotAction").innerHTML =
    "🤖 Robot Moving Forward";
});

stopBtn.addEventListener("click", function () {
    document.getElementById("robotAction").innerHTML =
    "⏹ Robot Stopped";
});

homeBtn.addEventListener("click", function () {
    document.getElementById("robotAction").innerHTML =
    "🏠 Robot Returned to Home Position";
});
document.getElementById("cameraFeed").src =
"https://via.placeholder.com/500x300?text=Inspecting+Tiles";
document.getElementById("cameraFeed").src =
"https://via.placeholder.com/500x300?text=Crack+Detected";
const emergencyBtn = document.getElementById("emergencyBtn");

emergencyBtn.addEventListener("click", function () {
    document.getElementById("status").innerHTML = "🛑 Status: Emergency Stop";
    alert("Emergency Stop Activated!");
});