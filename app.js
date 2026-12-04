// Crownloop Lead Response Demo — plain HTML/CSS/vanilla JS, no backend,
// no real telephony or SMS. Everything is simulated in the browser.
(function () {
  "use strict";

  var leads = {
    marcus: {
      name: "Marcus",
      phone: "678-555-0142",
      need: "water-heater quote",
      text: "Hi Marcus, this is Apex Plumbing & HVAC — sorry we missed your call. Want to book a free water-heater quote? Reply YES and we'll hold tomorrow 10am for you. — Apex (automated reply; a person approves every new-lead reply)"
    },
    denise: {
      name: "Denise",
      phone: "404-555-0187",
      need: "AC repair",
      text: "Hi Denise, this is Apex Plumbing & HVAC — sorry we missed your call. Want to book an AC repair visit? Reply YES and we'll hold tomorrow 2pm for you. — Apex (automated reply; a person approves every new-lead reply)"
    }
  };

  var state = { paused: false, pendingLead: null, calls: 0, fast: 0, yes: 0, booked: 0 };

  var callLog = document.getElementById("callLog");
  var chat = document.getElementById("chat");
  var timeline = document.getElementById("timeline");
  var firstReplyStat = document.getElementById("firstReplyStat");
  var pauseBtn = document.getElementById("pauseBtn");
  var pauseState = document.getElementById("pauseState");
  var approvalBox = document.getElementById("approvalBox");
  var approveBtn = document.getElementById("approveBtn");

  function nowTime() {
    return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }

  function addLog(text) {
    var li = document.createElement("li");
    li.textContent = text;
    callLog.appendChild(li);
  }

  function addBubble(text, who, meta) {
    var div = document.createElement("div");
    div.className = "bubble " + who;
    div.textContent = text;
    if (meta) {
      var span = document.createElement("span");
      span.className = "meta";
      span.textContent = meta;
      div.appendChild(span);
    }
    chat.appendChild(div);
    return div;
  }

  function markTimeline(step) {
    var items = timeline.getElementsByTagName("li");
    if (items[step]) items[step].classList.add("done");
  }

  function updateReport() {
    document.getElementById("repCalls").textContent = state.calls;
    document.getElementById("repFast").textContent = state.fast;
    document.getElementById("repYes").textContent = state.yes;
    document.getElementById("repBooked").textContent = state.booked;
  }

  function sendTextBack(lead, startedAt) {
    var seconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    addBubble(lead.text, "out", "Replied in " + seconds + "s");
    firstReplyStat.textContent = seconds + "s";
    if (seconds < 10) state.fast += 1;
    markTimeline(1);
    updateReport();
    // Simulated lead reply, then the follow-up + booking chain.
    setTimeout(function () {
      addBubble("YES — tomorrow works for me.", "in", lead.name + " · " + nowTime());
      state.yes += 1;
      markTimeline(2);
      updateReport();
      setTimeout(function () {
        addLog("Booking held — " + lead.name + ", tomorrow (" + lead.need + "). Owner notified.");
        state.booked += 1;
        markTimeline(3);
        updateReport();
      }, 1200);
    }, 1500);
  }

  function simulateMissedCall(key) {
    var lead = leads[key];
    var startedAt = Date.now();
    state.calls += 1;
    addLog("Missed call — " + lead.name + ", " + lead.phone + ", " + nowTime() + " (" + lead.need + ")");
    markTimeline(0);
    updateReport();
    if (state.paused) {
      state.pendingLead = { lead: lead, startedAt: startedAt };
      approvalBox.classList.remove("hidden");
      return;
    }
    sendTextBack(lead, startedAt);
  }

  document.getElementById("marcusBtn").addEventListener("click", function () { simulateMissedCall("marcus"); });
  document.getElementById("deniseBtn").addEventListener("click", function () { simulateMissedCall("denise"); });

  function resetDemo() {
    // Clear dynamic state
    state.paused = false;
    state.pendingLead = null;
    state.calls = 0;
    state.fast = 0;
    state.yes = 0;
    state.booked = 0;

    // Clear call log
    callLog.innerHTML = "";

    // Clear chat bubbles
    chat.innerHTML = "";

    // Reset timeline — remove 'done' from every step
    var timelineItems = timeline.getElementsByTagName("li");
    for (var i = 0; i < timelineItems.length; i++) {
      timelineItems[i].classList.remove("done");
    }

    // Reset weekly report numbers
    updateReport();

    // Reset first-reply stat
    firstReplyStat.textContent = "—";

    // Hide approval box and restore automation controls
    approvalBox.classList.add("hidden");
    pauseBtn.setAttribute("aria-pressed", "false");
    pauseBtn.textContent = "Pause automation";
    pauseState.textContent = "Automation on";
    pauseState.classList.remove("paused");
  }

  document.getElementById("resetBtn").addEventListener("click", resetDemo);

  approveBtn.addEventListener("click", function () {
    if (!state.pendingLead) return;
    var pending = state.pendingLead;
    state.pendingLead = null;
    approvalBox.classList.add("hidden");
    sendTextBack(pending.lead, pending.startedAt);
  });

  pauseBtn.addEventListener("click", function () {
    state.paused = !state.paused;
    pauseBtn.setAttribute("aria-pressed", String(state.paused));
    pauseBtn.textContent = state.paused ? "Resume automation" : "Pause automation";
    pauseState.textContent = state.paused ? "Automation paused — replies wait for approval" : "Automation on";
    pauseState.classList.toggle("paused", state.paused);
    if (!state.paused && state.pendingLead) approveBtn.click();
  });
})();
