var floaters = document.querySelectorAll(".float");

for (var i = 0; i < floaters.length; i++) {
  var el = floaters[i];


  var dx = (Math.random() < 0.5 ? -1 : 1) * (15 + Math.random() * 5.0);
  var dy = (Math.random() < 0.5 ? -1 : 1) * (15 + Math.random() * 5.0);
  el.style.setProperty("--dx", dx.toFixed(2) + "px");
  el.style.setProperty("--dy", dy.toFixed(2) + "px");

  el.style.animationDuration = (8 + Math.random() * 5).toFixed(1) + "s";

  el.style.animationDelay = "-" + (Math.random() * 10).toFixed(1) + "s";
}
