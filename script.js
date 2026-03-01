function showMessage(type) {

  const box = document.getElementById("messageBox");

  const messages = {
    sad: "When you're sad, remember you are never alone. I am always choosing you. Always loving you. Always fighting for us. and don't forget to alert me so that i put u in the right mood..💜",
    miss: "If you miss me, just know I miss you twice as much. Our connection is bigger than distance. 🤍",
    doubt: "When you doubt us, remember how strong we are. We are building something forever. I even suggest u never doubt us bby tho i know it might be a little bit impossible but u always gat my back i will wait for u forever.. 💪",
    sleep: "If you can't sleep, close your eyes and imagine our future. Our home. Our kids. Our peace. 🌙",
    proud: "When you feel proud, know that I am your biggest supporter. I see your strength. I see your growth. 👑"
  };

  box.innerText = messages[type];
}