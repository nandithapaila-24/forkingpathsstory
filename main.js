let panel1 = document.getElementById("panel1");
let panel2 = document.getElementById("panel2");
let panel3 = document.getElementById("panel3");
let panel4 = document.getElementById("panel4");
let panel5 = document.getElementById("panel5");
let panel6 = document.getElementById("panel6");
let panel7 = document.getElementById("panel7");
let panel8 = document.getElementById("panel8");

function showPanel(panelToShow) {
  
    panel1.style.display = "none";
    panel2.style.display = "none";
    panel3.style.display = "none";
    panel4.style.display = "none";
    panel5.style.display = "none";
    panel6.style.display = "none";
    panel7.style.display = "none";
    panel8.style.display = "none";

  
    panelToShow.style.display = "block";
}


var slider = document.getElementById("myRange");


slider.value = slider.min;

let lastPanelNumber = 1;

slider.oninput = function() {
  
  let panelNumber = Math.ceil(this.value / 12.5); 
  if (panelNumber > 8) panelNumber = 8;
  if (panelNumber < 1) panelNumber = 1;

  let panelToShow = document.getElementById("panel" + panelNumber);
  showPanel(panelToShow);

  
  let zoomLevel;
  if (panelNumber !== lastPanelNumber) {
    zoomLevel = 1;
  } else {
    
    zoomLevel = 1 + (this.value / 100) * 2;
  }
  panelToShow.style.transform = `scale(${zoomLevel})`;
  panelToShow.style.transformOrigin = "center center";

 
  for (let i = 1; i <= 8; i++) {
    if (i !== panelNumber) {
      let otherPanel = document.getElementById("panel" + i);
      otherPanel.style.transform = "scale(1)";
      otherPanel.style.transformOrigin = "center center";
    }
  }
  
  panelToShow.style.fontSize = "";
  for (let i = 1; i <= 8; i++) {
    if (i !== panelNumber) {
      document.getElementById("panel" + i).style.fontSize = "";
    }
  }

  lastPanelNumber = panelNumber;
}