// 모든 .float 글씨가 서로 다른 거리 / 속도 / 타이밍으로 아주 조금씩 떠다니게 하기
var floaters = document.querySelectorAll(".float");

for (var i = 0; i < floaters.length; i++) {
  var el = floaters[i];

  // 움직이는 거리: 1.2 ~ 2.2px (숫자를 키우면 더 많이 움직임)
  var dx = (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 1.0);
  var dy = (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 1.0);
  el.style.setProperty("--dx", dx.toFixed(2) + "px");
  el.style.setProperty("--dy", dy.toFixed(2) + "px");

  // 한 바퀴 도는 시간: 8 ~ 13초 (숫자를 키우면 더 느림)
  el.style.animationDuration = (8 + Math.random() * 5).toFixed(1) + "s";

  // 마이너스 지연 = 처음부터 각자 다른 위치에서 시작
  el.style.animationDelay = "-" + (Math.random() * 10).toFixed(1) + "s";
}
