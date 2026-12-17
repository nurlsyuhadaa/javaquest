// ============================================================================
// PENGURUSAN SESI TANPA LOCALSTORAGE (URL QUERY + WINDOW.NAME + MEMORI)
// ============================================================================
function getRoleSession(fallbackRole) {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlRole = params.get("role");
    const urlName = params.get("name");
    if (urlRole) {
      const s = {
        name: decodeURIComponent(urlName || urlRole),
        role: urlRole
      };
      window.__jqSession = s;
      try { window.name = "JQ_SESSION:" + JSON.stringify(s); } catch (e) {}
      return s;
    }
    if (window.__jqSession) return window.__jqSession;
    if (window.name && window.name.startsWith("JQ_SESSION:")) {
      const parsed = JSON.parse(window.name.replace("JQ_SESSION:", ""));
      window.__jqSession = parsed;
      return parsed;
    }
  } catch (e) {}
  return { name: fallbackRole.charAt(0).toUpperCase() + fallbackRole.slice(1), role: fallbackRole };
}

function logoutToIndex() {
  window.__jqSession = null;
  try { window.name = ""; } catch (e) {}
  window.location.href = "../index.html";
}

// ============================================================================
// NOTES BY TOPIC (KAD TOPIK + PDF & MIND MAP)
// ============================================================================
const topicResources = {
  t1: {
    title: "Topic 1: Intro to Java & Class",
    pdf: "Pdf/Topic1.pdf",
    mindmap: "Images/Mind map topic1.png"
  },
  t2: {
    title: "Topic 2: Variables & Data Types",
    pdf: "Pdf/topic2.pdf",
    mindmap: "Images/Mind map Topic2.jpeg"
  },
  t3: {
    title: "Topic 3: If-Else & Switch",
    pdf: "Pdf/topic3.pdf",
    mindmap: "Images/Mind map Topic3.png"
  },
  t4: {
    title: "Topic 4: For & While Loops",
    pdf: "Pdf/topic4.pdf",
    mindmap: "Images/Mind map Topic4.png"
  },
  t5: {
    title: "Topic 5: Methods & Arrays",
    pdf: "Pdf/topic5.pdf",
    mindmap: "Images/Mind map Topic5.png"
  }
};

function openTopic(topicId) {
  const data = topicResources[topicId];
  if (!data) return;

  const titleEl = document.getElementById("selectedTopicTitle");
  const pdfFrame = document.getElementById("pdfFrame");
  const pdfDownload = document.getElementById("pdfDownload");
  const mindmapImg = document.getElementById("mindmapImg");
  const box = document.getElementById("topicResourceBox");

  if (titleEl) titleEl.textContent = data.title;
  if (pdfFrame) pdfFrame.src = data.pdf;
  if (pdfDownload) pdfDownload.href = data.pdf;
  if (mindmapImg) mindmapImg.src = data.mindmap;

  if (box) {
    box.style.display = "block";
    switchResource("pdf");
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function closeTopic() {
  const box = document.getElementById("topicResourceBox");
  const pdfFrame = document.getElementById("pdfFrame");
  if (box) box.style.display = "none";
  if (pdfFrame) pdfFrame.src = "";
}

function switchResource(type) {
  const pdfView = document.getElementById("pdfViewer");
  const mmView = document.getElementById("mindmapViewer");
  const btnPdf = document.getElementById("btnPdf");
  const btnMm = document.getElementById("btnMindmap");

  if (!pdfView || !mmView || !btnPdf || !btnMm) return;

  if (type === "pdf") {
    pdfView.style.display = "block";
    mmView.style.display = "none";
    btnPdf.classList.add("active");
    btnMm.classList.remove("active");
  } else {
    pdfView.style.display = "none";
    mmView.style.display = "block";
    btnPdf.classList.remove("active");
    btnMm.classList.add("active");
  }
}

// ============================================================================
// VIDEO LESSON BY TOPIC (UNTUK videos.html)
// ============================================================================
const videoData = {
  t1: {
    mainTitle: "TOPIC 1 — Introduction to OOP & Java Basics",
    mainUrl: "https://www.youtube.com/embed/eIrMbAQSU34",
    tut1Title: "Tutorial 1: Asas Java & Class",
    tut1Desc: "Penerangan langkah demi langkah membina program pertama Java.",
    tut1Url: "https://www.youtube.com/embed/grEKMHGYyns",
    tut2Title: "Tutorial 2: Memahami OOP",
    tut2Desc: "Konsep Class, Object, Encapsulation, Inheritance dan Polymorphism.",
    tut2Url: "https://www.youtube.com/embed/rrB13utjYV4"
  },
  t2: {
    mainTitle: "TOPIC 2 — Variables & Data Types",
    mainUrl: "https://www.youtube.com/embed/G1ubVOl9IBw",
    tut1Title: "Tutorial 1: Jenis Data Primitif & String",
    tut1Desc: "Cara mengisytiharkan int, double, char, boolean dan String.",
    tut1Url: "https://www.youtube.com/embed/X0zdAG7gfgs",
    tut2Title: "Tutorial 2: Input Menggunakan Scanner",
    tut2Desc: "Membaca input pengguna dan memaparkan output ke skrin.",
    tut2Url: "https://www.youtube.com/embed/wAEPokhj5Q4"
  },
  t3: {
    mainTitle: "TOPIC 3 — Control Structures (If-Else & Switch)",
    mainUrl: "https://www.youtube.com/embed/yvW732vH83A",
    tut1Title: "Tutorial 1: If, Else If & Else",
    tut1Desc: "Membuat keputusan dalam atur cara berdasarkan syarat.",
    tut1Url: "https://www.youtube.com/embed/i53gi_T3o7s",
    tut2Title: "Tutorial 2: Switch Case Statement",
    tut2Desc: "Cara menggunakan switch untuk pelbagai pilihan syarat.",
    tut2Url: "https://www.youtube.com/embed/O4KgyroGsC4"
  },
  t4: {
    mainTitle: "TOPIC 4 — Loops (For, While & Do-While)",
    mainUrl: "https://www.youtube.com/embed/6djggrlkHY8",
    tut1Title: "Tutorial 1: For Loop & Nested Loop",
    tut1Desc: "Mengulang kod mengikut bilangan yang ditetapkan.",
    tut1Url: "https://www.youtube.com/embed/rjkYAs6gAkk",
    tut2Title: "Tutorial 2: While & Do-While Loop",
    tut2Desc: "Mengulang kod selagi sesuatu syarat masih benar.",
    tut2Url: "https://www.youtube.com/embed/8pTEmbeENF4"
  },
  t5: {
    mainTitle: "TOPIC 5 — Methods & Arrays",
    mainUrl: "https://www.youtube.com/embed/L06uGnF4IpY",
    tut1Title: "Tutorial 1: Asas Array dalam Java",
    tut1Desc: "Menyimpan dan mencapai senarai data menggunakan indeks.",
    tut1Url: "https://www.youtube.com/embed/ei_4Nt7XJFw",
    tut2Title: "Tutorial 2: Mencipta & Memanggil Method",
    tut2Desc: "Memecahkan kod kepada fungsi yang kemas dan boleh diguna semula.",
    tut2Url: "https://www.youtube.com/embed/v5p_JYREUfk"
  }
};

function loadVideoTopic(topicId, btn) {
  const data = videoData[topicId];
  if (!data) return;

  document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  const mainTitle = document.getElementById("mainVideoTitle");
  const mainFrame = document.getElementById("mainVideoFrame");
  const tut1Title = document.getElementById("tut1Title");
  const tut1Desc = document.getElementById("tut1Desc");
  const tut1Frame = document.getElementById("tut1Frame");
  const tut2Title = document.getElementById("tut2Title");
  const tut2Desc = document.getElementById("tut2Desc");
  const tut2Frame = document.getElementById("tut2Frame");

  if (mainTitle) mainTitle.textContent = data.mainTitle;
  if (mainFrame) mainFrame.src = data.mainUrl;
  if (tut1Title) tut1Title.textContent = data.tut1Title;
  if (tut1Desc) tut1Desc.textContent = data.tut1Desc;
  if (tut1Frame) tut1Frame.src = data.tut1Url;
  if (tut2Title) tut2Title.textContent = data.tut2Title;
  if (tut2Desc) tut2Desc.textContent = data.tut2Desc;
  if (tut2Frame) tut2Frame.src = data.tut2Url;
}

(function initStudentHouse() {
  const session = getRoleSession("student");
  let xp = 240;

  const greeting = document.getElementById("studentGreeting");
  if (greeting) greeting.textContent = `Welcome, ${session.name}! (Student House)`;

  const userInput = document.getElementById("profUsername");
  if (userInput) userInput.value = session.name;

  const lbUser = document.getElementById("lbCurrentUser");
  if (lbUser) lbUser.textContent = session.name;

  // Tab switching
  document.querySelectorAll("#studentNav [data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#studentNav [data-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      document.getElementById(`tab-${tab}`)?.classList.add("active");
    });
  });

  // Buka tab automatik jika datang dari notes.html / quiz.html / videos.html (cth: home.html#course)
  const hashTab = window.location.hash.replace("#", "");
  if (hashTab) {
    const targetBtn = document.querySelector(`#studentNav [data-tab="${hashTab}"]`);
    if (targetBtn) targetBtn.click();
  }

  // AI Assistant (jika elemen lama masih ada)
  document.getElementById("askAiBtn")?.addEventListener("click", () => {
    const q = (document.getElementById("aiPrompt")?.value || "").trim();
    const reply = document.getElementById("aiReply");
    if (!reply) return;
    if (/class/i.test(q)) reply.textContent = "A class in Java is a blueprint for creating objects.";
    else if (/loop/i.test(q)) reply.textContent = "Java supports for, while, and do-while loops.";
    else reply.textContent = `AI Assistant (${q || "Java"}): Remember Java is case-sensitive and ends statements with ';'.`;
  });

  // Class coding practice (AI Code Detector -> /api/check-code)
  document.getElementById("runPracticeBtn")?.addEventListener("click", async () => {
    const code = (document.getElementById("practiceCodeInput")?.value || "").trim();
    const topic = document.getElementById("practiceTopicSelect")?.value || "Java";
    const out = document.getElementById("practiceOutput");
    if (!out) return;

    if (!code) {
      out.textContent = "Sila taip kod Java dahulu sebelum semak.";
      return;
    }

    out.innerHTML = "🤖 <i>AI sedang menyemak kod anda...</i>";

    try {
      const res = await fetch("/api/check-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, code })
      });
      const data = await res.json();
      if (!res.ok) {
        out.textContent = data.error || "Ralat menyemak kod.";
      } else {
        out.innerHTML = (data.result || "").replace(/\n/g, "<br>");
      }
    } catch (err) {
      out.textContent = "Tidak dapat menyambung ke server. Pastikan npm start sedang berjalan.";
    }
  });

  // Ask AI inside Class Coding Practice tab (Coding Help -> /api/chat)
  document.getElementById("askPracticeAiBtn")?.addEventListener("click", async () => {
    const q = (document.getElementById("practiceAiQuestion")?.value || "").trim();
    const topic = document.getElementById("practiceTopicSelect")?.value || "Java";
    const code = (document.getElementById("practiceCodeInput")?.value || "").trim();
    const reply = document.getElementById("practiceAiReply");
    if (!reply) return;

    if (!q) {
      reply.textContent = "Sila taip soalan dahulu.";
      return;
    }

    reply.innerHTML = "🤖 <i>AI sedang menjawab...</i>";

    const fullPrompt = code
      ? `Topik latihan: ${topic}\nKod semasa pelajar:\n\`\`\`java\n${code}\n\`\`\`\nSoalan pelajar: ${q}`
      : `Topik latihan: ${topic}\nSoalan pelajar: ${q}`;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: fullPrompt })
      });
      const data = await res.json();
      if (!res.ok) {
        reply.textContent = data.error || "Ralat pelayan AI.";
      } else {
        reply.innerHTML = (data.reply || "").replace(/\n/g, "<br>");
      }
    } catch (err) {
      reply.textContent = "Tidak dapat menyambung ke server. Pastikan npm start sedang berjalan.";
    }
  });

  // Quiz topics 1-5
  let activeQuizTopic = "Topic 1";
  const quizPrompts = {
    "Topic 1": "Which keyword defines a class in Java?",
    "Topic 2": "Which type stores whole numbers in Java?",
    "Topic 3": "Which statement handles multiple conditions cleanly?",
    "Topic 4": "Which loop runs a known number of times?",
    "Topic 5": "How do you access the first item of array arr?"
  };
  document.querySelectorAll("[data-quiz-topic]").forEach((b) => {
    b.addEventListener("click", () => {
      activeQuizTopic = b.dataset.quizTopic;
      const p = document.getElementById("quizTopicPrompt");
      if (p) p.innerHTML = `<b>${activeQuizTopic}:</b> ${quizPrompts[activeQuizTopic]}`;
    });
  });
  document.getElementById("answerQuizBtn")?.addEventListener("click", () => {
    xp += 20;
    document.getElementById("stXp").textContent = `${xp} XP`;
    document.getElementById("lbCurrentXp").textContent = `${xp} XP`;
    document.getElementById("quizResultMsg").textContent = `Submitted ${activeQuizTopic}! +20 XP added.`;
  });

  // Games 1 & 2
  document.getElementById("playGame1Btn")?.addEventListener("click", () => {
    xp += 15;
    document.getElementById("stXp").textContent = `${xp} XP`;
    document.getElementById("lbCurrentXp").textContent = `${xp} XP`;
    document.getElementById("game1Msg").textContent = "Game 1 (Basic) cleared! +15 XP.";
  });
  document.getElementById("playGame2Btn")?.addEventListener("click", () => {
    xp += 25;
    document.getElementById("stXp").textContent = `${xp} XP`;
    document.getElementById("lbCurrentXp").textContent = `${xp} XP`;
    document.getElementById("game2Msg").textContent = "Game 2 (Coding) cleared! +25 XP.";
  });

  // Settings
  document.getElementById("saveSettingBtn")?.addEventListener("click", () => {
    const u = document.getElementById("profUsername")?.value.trim() || session.name;
    const t = document.getElementById("profTheme")?.value || "Dark Quest";
    greeting.textContent = `Welcome, ${u}! (Student House)`;
    if (lbUser) lbUser.textContent = u;
    document.getElementById("settingSavedMsg").textContent = `Saved profile (${u}) and personalization (${t}).`;
  });

  // Share social
  document.getElementById("shareSocialBtn")?.addEventListener("click", () => {
    document.getElementById("shareSocialMsg").textContent = `Shared ${session.name}'s JavaQuest ranking (${xp} XP) to social feed!`;
  });

  document.getElementById("logoutBtn")?.addEventListener("click", logoutToIndex);
})();

// ============================================================================
// FLOATING AI ASSISTANT (SAMBUNGAN KE BACKEND /api/chat)
// ============================================================================
(function initFloatingAI() {
  const toggleBtn = document.getElementById("floatingAiToggle");
  const panel = document.getElementById("floatingAiPanel");
  const closeBtn = document.getElementById("floatingAiClose");
  const form = document.getElementById("floatingAiForm");
  const input = document.getElementById("floatingAiInput");
  const messages = document.getElementById("floatingAiMessages");

  if (!toggleBtn || !panel || !form || !input || !messages) return;

  function addMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `ai-msg ${sender}`;
    if (sender === "user") {
      div.textContent = text;
    } else {
      div.innerHTML = text;
    }
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  async function askGeminiServer(text) {
    // Jawapan pantas untuk sapaan ringkas tanpa perlu panggil server
    if (/^(hai|hi|hello|assalamualaikum|salam)\b/i.test(text.trim())) {
      addMessage("Hai! 😊 Ada soalan Java atau OOP yang saya boleh bantu?", "bot");
      return;
    }

    const loadingDiv = addMessage("Sedang menaip...", "bot");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // had masa 15 saat

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      const data = await res.json();
      if (!res.ok) {
        loadingDiv.textContent = data.error || "Ralat pelayan AI.";
      } else {
        loadingDiv.innerHTML = (data.reply || "").replace(/\n/g, "<br>");
      }
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === "AbortError") {
        loadingDiv.textContent = "Server mengambil masa terlalu lama. Sila cuba lagi.";
      } else {
        loadingDiv.innerHTML =
          "Tidak dapat menyambung ke server. Pastikan <code>npm start</code> sedang berjalan.";
      }
    }
    messages.scrollTop = messages.scrollHeight;
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    panel.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) input.focus();
  });

  closeBtn?.addEventListener("click", () => {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    await askGeminiServer(text);
  });

  panel.querySelectorAll(".floating-ai-quick button").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const q = btn.dataset.q;
      addMessage(q, "user");
      await askGeminiServer(q);
    });
  });
})();