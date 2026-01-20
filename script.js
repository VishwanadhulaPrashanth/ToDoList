document.querySelector("#push").onclick = function () {

  let taskInput = document.querySelector("#newtask input");
  let timeInput = document.querySelector("#taskTime");
  let alarmSound = document.querySelector("#alarmSound");

  if (taskInput.value.trim() === "" || timeInput.value === "") {
    alert("Please enter task and time");
    return;
  }

  let taskText = taskInput.value;
  let taskTime = timeInput.value;

  let taskDiv = document.createElement("div");
  taskDiv.className = "task";

  taskDiv.innerHTML = `
    <span>
      ${taskText}
      <div class="time">⏰ ${taskTime}</div>
      <div class="countdown">⏳ Starting...</div>
    </span>

    <div class="actions">
      <button class="stop" title="Stop">✋</button>
      <button class="delete" title="Delete Task">🗑</button>
    </div>
  `;

  document.querySelector("#tasks").appendChild(taskDiv);

  taskDiv.querySelector(".delete").onclick = e => {
    e.stopPropagation();
    taskDiv.remove();
  };

  let countdownDiv = taskDiv.querySelector(".countdown");

  let [h, m] = taskTime.split(":");
  let target = new Date();
  target.setHours(h, m, 0, 0);
  if (target < new Date()) target.setDate(target.getDate() + 1);

  let remaining = target - new Date();
  let paused = false;
  let timer;

  function start() {
    timer = setInterval(() => {
      if (remaining <= 0) {
        clearInterval(timer);
        countdownDiv.innerText = "⏰ Time Up!";
        alarmSound.play();
        return;
      }
      let hh = Math.floor(remaining / 3600000);
      let mm = Math.floor((remaining / 60000) % 60);
      let ss = Math.floor((remaining / 1000) % 60);
      countdownDiv.innerText = `⏳ ${hh}h ${mm}m ${ss}s`;
      remaining -= 1000;
    }, 1000);
  }

  start();

  taskDiv.querySelector(".stop").onclick = e => {
  e.stopPropagation();

  // always stop alarm sound
  alarmSound.pause();
  alarmSound.currentTime = 0;

  if (!paused) {
    clearInterval(timer);
    paused = true;
    countdownDiv.innerText = "⏸ Paused";
  } else {
    paused = false;
    start();
  }
};


  taskInput.value = "";
  timeInput.value = "";
};
