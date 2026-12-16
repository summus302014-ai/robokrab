(() => {
  const $ = (id) => document.getElementById(id);
  const audio = $("audio");
  const track = $("track");
  const playhead = $("playhead");
  const commands = [
    {id:"forward",name:"Вперёд",emoji:"⬆️"},
    {id:"back",name:"Назад",emoji:"⬇️"},
    {id:"left",name:"Поворот влево",emoji:"↩️"},
    {id:"right",name:"Поворот вправо",emoji:"↪️"},
    {id:"dance",name:"Танец",emoji:"💃"},
    {id:"stop",name:"Стоп",emoji:"⏹️"}
  ];
  let events = [];
  let selectedId = null;
  let cursor = 0;
  let duration = 60;
  let audioUrl = null;
  let nextId = 1;

  const fmt = (seconds) => {
    const n = Math.max(0, Math.floor(Number(seconds) || 0));
    return String(Math.floor(n / 60)).padStart(2,"0") + ":" + String(n % 60).padStart(2,"0");
  };
  const setSaved = (saved) => {
    $("saveState").textContent = saved ? "● сохранено в браузере" : "● есть изменения";
    $("saveState").style.color = saved ? "#8bd9b0" : "#c3a9ff";
  };
  const persist = () => {
    try {
      localStorage.setItem("robokrab-project", JSON.stringify({
        version:1, title:$("songTitle").textContent, duration, events, commands
      }));
      setSaved(true);
    } catch (_) { setSaved(false); }
  };
  const markChanged = () => { setSaved(false); persist(); };
  const renderCommands = () => {
    $("commandList").innerHTML = "";
    commands.forEach(command => {
      const button = document.createElement("button");
      button.className = "command-item";
      button.innerHTML = '<span class="command-icon"></span><span><span class="command-name"></span><span class="command-hint">добавить на таймлайн</span></span>';
      button.querySelector(".command-icon").textContent = command.emoji;
      button.querySelector(".command-name").textContent = command.name;
      button.addEventListener("click", () => {
        events.push({id:nextId++,commandId:command.id,time:cursor,duration:1});
        selectedId = events[events.length - 1].id;
        renderEvents(); renderSelected(); markChanged();
      });
      $("commandList").appendChild(button);
    });
  };
  const commandFor = (id) => commands.find(c => c.id === id) || {name:"Неизвестное движение",emoji:"❔"};
  const renderEvents = () => {
    track.querySelectorAll(".event-block").forEach(el => el.remove());
    $("trackEmpty").style.display = events.length ? "none" : "grid";
    events.sort((a,b) => a.time-b.time);
    events.forEach(event => {
      const command = commandFor(event.commandId);
      const block = document.createElement("button");
      block.className = "event-block" + (event.id === selectedId ? " selected" : "");
      block.style.left = (Math.min(99, event.time / duration * 100)) + "%";
      block.style.width = Math.max(74, event.duration / duration * 100 * track.clientWidth) + "px";
      block.innerHTML = "<b></b><span></span>";
      block.querySelector("b").textContent = command.emoji + " " + command.name;
      block.querySelector("span").textContent = fmt(event.time) + " · " + event.duration.toFixed(1) + "с";
      block.addEventListener("click", (e) => {
        e.stopPropagation(); selectedId = event.id; cursor = event.time;
        updateCursor(); renderEvents(); renderSelected();
      });
      track.appendChild(block);
    });
    updateCursor();
  };
  const renderSelected = () => {
    const event = events.find(e => e.id === selectedId);
    const area = $("selectedEvent");
    area.innerHTML = "";
    if (!event) {
      const hint = document.createElement("span");
      hint.className = "muted small";
      hint.textContent = "Выбери блок на таймлайне, чтобы изменить или удалить его.";
      area.appendChild(hint); return;
    }
    const wrap = document.createElement("div");
    wrap.className = "selected-controls";
    const title = document.createElement("strong");
    title.textContent = commandFor(event.commandId).emoji + " " + commandFor(event.commandId).name;
    const timeLabel = document.createElement("label"); timeLabel.textContent = "Время";
    const timeInput = document.createElement("input"); timeInput.type = "number"; timeInput.min = "0"; timeInput.step = "0.1"; timeInput.value = event.time.toFixed(1);
    const durationLabel = document.createElement("label"); durationLabel.textContent = "Длительность";
    const durationInput = document.createElement("input"); durationInput.type = "number"; durationInput.min = "0.1"; durationInput.step = "0.1"; durationInput.value = event.duration.toFixed(1);
    const remove = document.createElement("button"); remove.className = "delete-event"; remove.textContent = "Удалить";
    timeInput.addEventListener("change", () => { event.time = Math.max(0, Math.min(duration, Number(timeInput.value)||0)); cursor=event.time; renderEvents(); markChanged(); });
    durationInput.addEventListener("change", () => { event.duration = Math.max(.1, Number(durationInput.value)||.1); renderEvents(); markChanged(); });
    remove.addEventListener("click", () => { events=events.filter(e=>e.id!==event.id); selectedId=null; renderEvents(); renderSelected(); markChanged(); });
    wrap.append(title,timeLabel,timeInput,durationLabel,durationInput,remove);
    area.appendChild(wrap);
  };
  const updateCursor = () => {
    const percent = Math.max(0,Math.min(100,cursor/duration*100));
    playhead.style.left = percent + "%";
    $("cursorTime").textContent = fmt(cursor);
  };
  const seek = (value) => {
    cursor = Math.max(0,Math.min(duration,value));
    if (audio.src && Number.isFinite(audio.duration)) audio.currentTime = cursor;
    updateCursor();
  };
  const updateTime = () => {
    if (Number.isFinite(audio.duration)) duration = Math.max(1,audio.duration);
    cursor = audio.currentTime || 0;
    $("currentTime").textContent = fmt(cursor);
    $("totalTime").textContent = fmt(duration);
    updateCursor();
  };
  $("audioFile").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = URL.createObjectURL(file); audio.src = audioUrl;
    $("songTitle").textContent = file.name.replace(/\.[^.]+$/,"");
    $("audioBox").querySelector("strong").textContent = file.name;
    $("audioBox").querySelector("span").textContent = "аудиофайл загружен · можно расставлять движения";
    audio.addEventListener("loadedmetadata", () => { duration = audio.duration || 60; updateTime(); renderEvents(); persist(); }, {once:true});
    markChanged();
  });
  $("playButton").addEventListener("click", async () => {
    if (!audio.src) { $("audioFile").click(); return; }
    if (audio.paused) { try { await audio.play(); $("playButton").textContent="Ⅱ"; } catch (_) {} }
    else { audio.pause(); $("playButton").textContent="▶"; }
  });
  audio.addEventListener("timeupdate", updateTime);
  audio.addEventListener("ended", () => { $("playButton").textContent="▶"; });
  $("backButton").addEventListener("click", () => seek(cursor-5));
  $("forwardButton").addEventListener("click", () => seek(cursor+5));
  track.addEventListener("click", (e) => {
    const rect=track.getBoundingClientRect(); seek((e.clientX-rect.left)/rect.width*duration);
  });
  $("clearButton").addEventListener("click", () => {
    if (!events.length) return;
    events=[]; selectedId=null; renderEvents(); renderSelected(); markChanged();
  });
  $("addCommandButton").addEventListener("click", () => $("commandDialog").showModal());
  $("saveCommandButton").addEventListener("click", (e) => {
    e.preventDefault();
    const name=$("commandName").value.trim(); if (!name) return;
    commands.push({id:"custom-"+Date.now(),name,emoji:$("commandEmoji").value.trim()||"✨"});
    $("commandDialog").close(); $("commandForm").reset(); $("commandEmoji").value="✨";
    renderCommands(); markChanged();
  });
  $("exportButton").addEventListener("click", () => {
    const data={app:"RoboKrab Remote",version:1,title:$("songTitle").textContent,duration,commands,events};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob); const a=document.createElement("a");
    a.href=url; a.download="robokrab-dance.json"; a.click(); URL.revokeObjectURL(url);
  });
  $("importButton").addEventListener("click", () => $("importFile").click());
  $("importFile").addEventListener("change", async (e) => {
    const file=e.target.files && e.target.files[0]; if(!file)return;
    try {
      const data=JSON.parse(await file.text());
      if (!Array.isArray(data.commands)||!Array.isArray(data.events)) throw new Error("bad project");
      commands.splice(0,commands.length,...data.commands);
      events=data.events; duration=Math.max(1,Number(data.duration)||60);
      $("songTitle").textContent=data.title||"Импортированный танец";
      nextId=Math.max(1,...events.map(x=>Number(x.id)||0))+1; selectedId=null;
      renderCommands();renderEvents();renderSelected();persist();
    } catch (_) { alert("Не удалось открыть проект. Проверь, что это JSON RoboKrab Remote."); }
    e.target.value="";
  });
  window.addEventListener("resize",renderEvents);

  try {
    const saved=JSON.parse(localStorage.getItem("robokrab-project")||"null");
    if(saved && Array.isArray(saved.commands) && Array.isArray(saved.events)) {
      commands.splice(0,commands.length,...saved.commands);
      events=saved.events;duration=Math.max(1,Number(saved.duration)||60);
      $("songTitle").textContent=saved.title||"Новая композиция";
      nextId=Math.max(1,...events.map(x=>Number(x.id)||0))+1;
    }
  } catch (_) {}
  renderCommands();renderEvents();renderSelected();setSaved(true);
})();