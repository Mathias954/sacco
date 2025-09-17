// sacco-website/frontend/js/main.js

document.addEventListener("DOMContentLoaded", () => {
  // Responsive navigation toggle (for mobile menu)
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".mega-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Chatbot interaction (basic simulation)
  const chatInput = document.getElementById("chat-input");
  const chatForm = document.getElementById("chat-form");
  const chatWindow = document.getElementById("chat-window");

  if (chatForm && chatInput && chatWindow) {
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const userMessage = chatInput.value.trim();
      if (userMessage) {
        appendChat("You", userMessage);
        setTimeout(() => {
          const botResponse = generateBotReply(userMessage);
          appendChat("Bot", botResponse);
        }, 500);
        chatInput.value = "";
      }
    });

    function appendChat(sender, message) {
      const msgDiv = document.createElement("div");
      msgDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
      chatWindow.appendChild(msgDiv);
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function generateBotReply(message) {
      const lowerMsg = message.toLowerCase();
      if (lowerMsg.includes("loan")) return "To apply for a loan, go to Portal > Account Opening.";
      if (lowerMsg.includes("open account")) return "Visit the portal and fill out the initiation form.";
      return "Thank you for your message. We’ll get back to you shortly.";
    }
  }

  // News auto-loader (dummy version)
  const newsSection = document.getElementById("news-section");
  if (newsSection) {
    const dummyNews = [
      { title: "Dividend Announcement", date: "2025-05-10", content: "SACCO members to receive 8% dividend." },
      { title: "AGM 2025", date: "2025-04-22", content: "Our Annual General Meeting will be held virtually." }
    ];
    dummyNews.forEach(news => {
      const article = document.createElement("article");
      article.innerHTML = `<h4>${news.title}</h4><p><em>${news.date}</em> - ${news.content}</p>`;
      newsSection.appendChild(article);
    });
  }

  // General form confirmation (used on portal & contact)
  document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", e => {
      if (!form.checkValidity()) {
        e.preventDefault();
        alert("Please complete all required fields correctly.");
      }
    });
  });
});




document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav.mega-menu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
});
