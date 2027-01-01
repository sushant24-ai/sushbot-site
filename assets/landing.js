(function () {
  var say = document.getElementById("say");
  var bots = document.querySelectorAll(".bot");
  bots.forEach(function (bot) {
    bot.addEventListener("click", function () {
      bots.forEach(function (other) { other.setAttribute("aria-pressed", String(other === bot)); });
      say.textContent = bot.dataset.line;
    });
  });

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    addEventListener("pointermove", function (event) {
      document.querySelectorAll(".bot .eyes").forEach(function (eyes) {
        var box = eyes.ownerSVGElement.getBoundingClientRect();
        var x = event.clientX - box.x - box.width / 2;
        var y = event.clientY - box.y - box.height / 2;
        var distance = Math.hypot(x, y) || 1;
        var reach = Math.min(1, distance / 200) * 2.6;
        eyes.setAttribute("transform", "translate(" + (x / distance) * reach + " " + (y / distance) * reach + ")");
      });
    });
  }

  var jobs = [
    {
      open: "Paste your rough release notes and I'll turn them into a checklist.",
      ask: "Here are my notes: fix login, new icon, beta flag?",
      reply: ["☐ Fix login\n☐ Ship the new icon\n☐ Decide on the beta flag", "One decision for you: should the beta flag be on?"],
      choices: [["Turn it off", "Done. The checklist now says the flag ships off."], ["Leave it on", "Done. I added a line to test it before release."]]
    },
    {
      open: "I turn rough notes into clear posts. What are we announcing?",
      ask: "The new Android beta. Keep it short.",
      reply: ["Sushbot now has an Android beta. Pair your phone with your PC and chat with your bots."],
      choices: [["Make it shorter", "Sushbot is on Android, in beta. Pair it with your PC."], ["Looks good", "Great. It's yours to copy."]]
    },
    {
      open: "Sam asked about Friday. Want me to draft a reply?",
      ask: "Yes, say Friday works.",
      reply: ["To: sam@example.com\nSubject: Friday works\n\nFriday works for the kettle delivery. Anytime after 2pm is fine."],
      choices: [["Send email", "Sent. (This is a sample, so nothing left your computer.)"], ["Don't send", "Kept as a draft."]]
    }
  ];

  var section = document.getElementById("try");
  var log = document.getElementById("log");
  var replies = document.getElementById("replies");
  var roster = document.querySelectorAll("[data-job]");
  var run = 0;

  function add(text, mine) {
    var line = document.createElement("div");
    line.className = mine ? "line me" : "line";
    line.textContent = text;
    log.append(line);
    log.scrollTop = log.scrollHeight;
  }

  function offer(options) {
    replies.replaceChildren.apply(replies, options.map(function (option) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = option[0];
      button.addEventListener("click", option[1]);
      return button;
    }));
  }

  function start(index) {
    var current = ++run;
    var job = jobs[index];
    function later(delay, task) {
      setTimeout(function () { if (current === run) task(); }, delay);
    }
    function choose(choice) {
      return [choice[0], function () {
        add(choice[0], true);
        offer([]);
        later(500, function () {
          add(choice[1]);
          offer([["Start over", function () { start(index); }]]);
        });
      }];
    }
    roster.forEach(function (button, i) { button.setAttribute("aria-pressed", String(i === index)); });
    log.replaceChildren();
    add(job.open);
    offer([[job.ask, function () {
      add(job.ask, true);
      offer([]);
      job.reply.forEach(function (text, i) { later(500 + i * 800, function () { add(text); }); });
      later(600 + job.reply.length * 800, function () { offer(job.choices.map(choose)); });
    }]]);
  }

  roster.forEach(function (button, i) { button.addEventListener("click", function () { start(i); }); });
  section.hidden = false;
  start(0);
})();
