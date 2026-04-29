/*
  File: js/chatbot.js
  Purpose: Injects the Pawly floating chatbot widget into every page and connects to AWS Bedrock via API Gateway.

  API Endpoint: https://mfobabs5n0.execute-api.us-east-2.amazonaws.com/dev/ask
  Method: POST
  Body shape: { "prompt": string, "max_tokens": number, "temperature": number }
  Expected response: JSON containing the model reply in one of these fields:
    response | answer | completion | output | text | message | body
*/

(function () {
  var BOT_NAME = "Pawly";
  var BOT_INITIAL = "P";
  var API_URL = "https://mfobabs5n0.execute-api.us-east-2.amazonaws.com/dev/ask";
  var PERSONA =
    "You are Pawly, a friendly pet-care assistant for the PetPortal app. " +
    "Keep replies short, warm, practical, and focused on pet care, vaccinations, " +
    "appointments, walks, play dates, and memories.";

  function buildWidget() {
    var wrap = document.createElement("div");
    wrap.className = "chatbot";
    wrap.setAttribute("aria-live", "polite");

    wrap.innerHTML =
      '<button class="chatbot-toggle" type="button" aria-expanded="false" aria-controls="chatbot-panel">' +
      '<span class="bot-avatar" aria-hidden="true">' + BOT_INITIAL + '</span>' +
      '<span>Chat with ' + BOT_NAME + '</span>' +
      '</button>' +
      '<div class="chatbot-panel" id="chatbot-panel" role="dialog" aria-label="Chat with ' + BOT_NAME + '">' +
      '<div class="chatbot-header">' +
      '<span class="bot-avatar" aria-hidden="true">' + BOT_INITIAL + '</span>' +
      '<div><strong>' + BOT_NAME + '</strong><small>Your friendly pet helper</small></div>' +
      '<button class="chatbot-close" type="button" aria-label="Close chat">&times;</button>' +
      '</div>' +
      '<ul class="chatbot-messages" id="chatbot-messages">' +
      '<li class="from-bot">Hi! I am ' + BOT_NAME + '. Ask me anything about your pet portal.</li>' +
      '</ul>' +
      '<form class="chatbot-form" id="chatbot-form" autocomplete="off">' +
      '<label class="visually-hidden" for="chatbot-input">Your message</label>' +
      '<input id="chatbot-input" type="text" placeholder="Type a message..." required />' +
      '<button type="submit">Send</button>' +
      '</form>' +
      '</div>';

    return wrap;
  }

  function appendMessage(list, text, who) {
    var item = document.createElement("li");
    item.className = who === "user" ? "from-user" : "from-bot";
    item.textContent = text;
    list.appendChild(item);
    list.scrollTop = list.scrollHeight;
    return item;
  }

  // Pulls the model's text out of any common response shape returned by the API.
  function extractReply(data) {
    if (data === null || data === undefined) {
      return "";
    }
    if (typeof data === "string") {
      var trimmed = data.trim();
      // If the string itself is JSON, try parsing it.
      if (trimmed.charAt(0) === "{" || trimmed.charAt(0) === "[") {
        try {
          return extractReply(JSON.parse(trimmed));
        } catch (e) {
          return trimmed;
        }
      }
      return trimmed;
    }
    if (Array.isArray(data)) {
      for (var a = 0; a < data.length; a++) {
        var arrFound = extractReply(data[a]);
        if (arrFound) {
          return arrFound;
        }
      }
      return "";
    }
    if (typeof data === "object") {
      var preferred = [
        "response", "answer", "completion", "completions",
        "output", "output_text", "outputText",
        "text", "message", "reply", "result", "content",
        "generated_text", "generation"
      ];
      for (var i = 0; i < preferred.length; i++) {
        if (data[preferred[i]] !== undefined) {
          var found = extractReply(data[preferred[i]]);
          if (found) {
            return found;
          }
        }
      }
      if (data.body !== undefined) {
        var bodyFound = extractReply(data.body);
        if (bodyFound) {
          return bodyFound;
        }
      }
      // Last resort: walk all keys.
      var keys = Object.keys(data);
      for (var k = 0; k < keys.length; k++) {
        var deep = extractReply(data[keys[k]]);
        if (deep) {
          return deep;
        }
      }
    }
    return "";
  }

  function callBedrock(userMessage) {
    var body = {
      prompt: PERSONA + "\n\nUser: " + userMessage + "\nPawly:",
      max_tokens: 200,
      temperature: 0.3
    };

    return fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) {
        throw new Error("API error " + res.status);
      }
      return res.text();
    }).then(function (raw) {
      // eslint-disable-next-line no-console
      console.log("Pawly raw API response:", raw);
      var data;
      try {
        data = JSON.parse(raw);
      } catch (e) {
        return raw && raw.trim() ? raw.trim() : "(empty response)";
      }
      var reply = extractReply(data);
      if (reply) {
        return reply;
      }
      // Fallback: show the JSON itself so we can see the shape.
      try {
        return "(no recognizable reply field) " + JSON.stringify(data);
      } catch (e2) {
        return "(no recognizable reply field)";
      }
    });
  }

  function init() {
    var widget = buildWidget();
    document.body.appendChild(widget);

    var toggle = widget.querySelector(".chatbot-toggle");
    var closeBtn = widget.querySelector(".chatbot-close");
    var form = widget.querySelector("#chatbot-form");
    var input = widget.querySelector("#chatbot-input");
    var sendBtn = form.querySelector("button[type='submit']");
    var list = widget.querySelector("#chatbot-messages");

    function setOpen(open) {
      widget.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        input.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(!widget.classList.contains("is-open"));
    });

    closeBtn.addEventListener("click", function () {
      setOpen(false);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var text = input.value.trim();
      if (!text) {
        return;
      }
      appendMessage(list, text, "user");
      input.value = "";
      input.disabled = true;
      sendBtn.disabled = true;

      var thinking = appendMessage(list, "Pawly is thinking...", "bot");

      callBedrock(text)
        .then(function (reply) {
          thinking.textContent = reply;
        })
        .catch(function (err) {
          // eslint-disable-next-line no-console
          console.error("Pawly API error:", err);
          thinking.textContent =
            "Sorry, I had trouble reaching my brain. Please try again in a moment.";
        })
        .then(function () {
          input.disabled = false;
          sendBtn.disabled = false;
          input.focus();
          list.scrollTop = list.scrollHeight;
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
