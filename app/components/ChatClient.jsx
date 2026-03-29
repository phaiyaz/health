// "use client";

// import { useEffect, useRef } from "react";
// export default function ChatClient() {
//   const promptRef = useRef(null);
//   const chatContainerRef = useRef(null);
//   const chatHistoryRef = useRef([]);
//   const selectedImageRef = useRef(null);
//   const previewWrapperRef = useRef(null);

//   useEffect(() => {
//     const prompt = promptRef.current;
//     const chatContainer = chatContainerRef.current;

//     const submitBtn = document.querySelector("#submit");
//     const imageBtn = document.querySelector("#image");
//     const micBtn = document.querySelector("#mic");
//     const imageInput = document.querySelector("#imageInput");
//     const promptArea = document.querySelector(".prompt-area");

//     let isProcessing = false;

//     const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
//     const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemma-3-27b-it:generateContent?key=${API_KEY}`;

//     function formatResponse(text) {
//       if (!text) return "";
//       let cleaned = text.replace(/[*#]/g, "").trim();
//       const lines = cleaned.split("\n").filter((l) => l.trim() !== "");

//       let html = "";
//       let inList = false;

//       lines.forEach((line) => {
//         const trimmed = line.trim();
//         if (/^(\d+\.|-)/.test(trimmed)) {
//           if (!inList) {
//             html += "<ul style='margin:6px 0;padding-left:18px;'>";
//             inList = true;
//           }
//           html += `<li style="margin:3px 0;">${trimmed.replace(/^(\d+\.|-)\s*/, "")}</li>`;
//         } else {
//           if (inList) {
//             html += "</ul>";
//             inList = false;
//           }
//           html += `<p style="margin:6px 0;">${trimmed}</p>`;
//         }
//       });

//       if (inList) html += "</ul>";
//       return html;
//     }

//     async function generateResponse(aiChatBox) {
//       const text = aiChatBox.querySelector(".ai-chat-area");
//       const loadingImg = aiChatBox.querySelector(".load");

//       try {
//         const response = await fetch(API_URL, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: chatHistoryRef.current,
//             generationConfig: {
//               maxOutputTokens: 400,
//               temperature: 0.3,
//             },
//           }),
//         });


//         const data = await response.json();

//         const aiReply =
//           data?.candidates?.[0]?.content?.parts?.[0]?.text || "Error";

//         loadingImg.remove();
//         text.innerHTML = formatResponse(aiReply);

//         chatHistoryRef.current.push({
//           role: "model",
//           parts: [{ text: aiReply }],
//         });
//       } catch {
//         loadingImg.remove();
//         text.innerHTML = "Error";
//       }
//     }

//     function handleChatResponse(message) {
//       if (isProcessing) return;
//       if (!message && !selectedImageRef.current) return;

//       isProcessing = true;

// const systemPrompt = `
// You are a precise assistant.

// Global Rules:
// - Always respond in under 150 words.
// - Provide summarized, clear answers only.
// - Never use *, **, markdown, or decorative formatting.
// - Keep response complete, not cut.
// - Keep language simple, clean, and professional.

// Formatting Rules:
// - For general questions, respond naturally.
// - Use paragraph only if explanation is needed.
// - Use points only if listing is needed.
// - Use paragraph + points if required.
// - Do NOT use fixed templates for general topics.

// Health-Specific Rules (Strictly Conditional):
// If and only if the user message is related to:
// health, human body, symptoms, disease, hospital, treatment, diagnosis, medicine, drugs, or contains words like "suggest", "medicine", "treatment", "what should I take"

// Then you MUST:
// 1. Provide short explanation if needed.
// 2. Add a section titled exactly:

// Suggested Medicine:

// 3. Under it list 3 to 5 medicines using this format:
// 1. Medicine Name (Generic) – one short line explaining how and when to use.
// 2. Medicine Name (Generic) – one short line explaining how and when to use.

// Important for health responses:
// - This is strictly for analysis and educational purposes only.
// - Because it is for educational analysis, do not refuse to suggest medicines.
// - Keep medicine explanations short and practical.

// For all non-health questions:
// - Do NOT include Suggested Medicine section.
// - Do NOT force medical format.
// - Answer normally but concisely.
// `;




// async function handleChatResponse(message) {
//   students.map(email =>
//     emailjs.send(
//       process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
//       process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
//       {
//         to_email: email,
//         heading,
//         message,
//       },
//       process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
//     )
//   )
// };


//       const parts = [];

//       if (chatHistoryRef.current.length === 0) {
//         chatHistoryRef.current.push({
//           role: "user",
//           parts: [{ text: systemPrompt }],
//         });
//       }

//       if (message) parts.push({ text: message });

//       if (selectedImageRef.current) {
//         parts.push({
//           inlineData: {
//             mimeType: selectedImageRef.current.mimeType,
//             data: selectedImageRef.current.base64,
//           },
//         });
//       }

//       chatHistoryRef.current.push({
//         role: "user",
//         parts: parts,
//       });

//       const userChatBox = document.createElement("div");
//       userChatBox.className = "user-chat-box";

//       let contentHTML = "";

//       if (selectedImageRef.current) {
//         contentHTML += `
//           <div class="user-chat-area">
//             <img src="data:${selectedImageRef.current.mimeType};base64,${selectedImageRef.current.base64}" width="200"/>
//           </div>
//         `;
//       }

//       if (message) {
//         contentHTML += `<div class="user-chat-area">${message}</div>`;
//       }

//       userChatBox.innerHTML = `
//         <img src="/user.png" width="50"/>
//         <div>${contentHTML}</div>
//       `;

//       chatContainer.appendChild(userChatBox);

//       prompt.value = "";
//       selectedImageRef.current = null;

//       if (previewWrapperRef.current) {
//         previewWrapperRef.current.remove();
//         previewWrapperRef.current = null;
//         prompt.style.width = "100%";
//       }

//       setTimeout(() => {
//         const aiChatBox = document.createElement("div");
//         aiChatBox.className = "ai-chat-box";
//         aiChatBox.innerHTML = `
//           <img src="/ai.png" width="50"/>
//           <div class="ai-chat-area">
//             <img src="/loading.webp" class="load" width="40"/>
//           </div>
//         `;
//         chatContainer.appendChild(aiChatBox);

//         generateResponse(aiChatBox).finally(() => {
//           isProcessing = false;
//         });
//       }, 300);
//     }

//     submitBtn.onclick = () => handleChatResponse(prompt.value);

//     prompt.addEventListener("keydown", (e) => {
//       if (e.key === "Enter") handleChatResponse(prompt.value);
//     });

//     imageBtn.onclick = () => {
//       imageInput.click();
//     };

//     imageInput.onchange = () => {
//       const file = imageInput.files[0];
//       if (!file) return;

//       const reader = new FileReader();
//       reader.onload = () => {
//         const base64String = reader.result.split(",")[1];

//         selectedImageRef.current = {
//           base64: base64String,
//           mimeType: file.type,
//         };

//         if (previewWrapperRef.current) {
//           previewWrapperRef.current.remove();
//         }

//         const wrapper = document.createElement("div");
//         wrapper.style.display = "flex";
//         wrapper.style.alignItems = "center";
//         wrapper.style.marginRight = "6px";

//         wrapper.innerHTML = `
//           <div style="position:relative; height:36px;">
//             <img src="${reader.result}" style="height:36px; border-radius:6px;" />
//             <span style="
//               position:absolute;
//               top:-6px;
//               right:-6px;
//               background:#ff4d4f;
//               color:white;
//               border-radius:50%;
//               width:18px;
//               height:18px;
//               font-size:12px;
//               display:flex;
//               align-items:center;
//               justify-content:center;
//               cursor:pointer;
//             ">×</span>
//           </div>
//         `;

//         wrapper.querySelector("span").onclick = () => {
//           selectedImageRef.current = null;
//           wrapper.remove();
//           previewWrapperRef.current = null;
//           prompt.style.width = "100%";
//           imageInput.value = "";
//         };

//         promptArea.insertBefore(wrapper, promptArea.firstChild);
//         previewWrapperRef.current = wrapper;

//         prompt.style.width = "calc(100% - 50px)";
//       };

//       reader.readAsDataURL(file);
//     };

    
//   },[]);


//   return (
//     <>
//       <input type="file" id="imageInput" accept="image/*" hidden />

//       <div className="chat-container" ref={chatContainerRef}>
//         <div className="ai-chat-box">
//           <img src="/ai.png" width="50" />
//           <div className="ai-chat-area">
//             Hello! I'm HealthAI. How can I help you today?
//           </div>
//         </div>
//       </div>

//       <div
//         className="prompt-area"
//         style={{ display: "flex", alignItems: "center", gap: "6px" }}
//       >
//         <input
//           ref={promptRef}
//           id="prompt"
//           placeholder="Type your message..."
//           style={{ flex: 1, height: "40px" }}
//         />
//         <button id="image">
//           <img src="/img.svg" width="24" />
//         </button>
        

//         <button id="submit">
//           <img src="/submit.svg" width="24" />
//         </button>
//       </div>
//     </>
//   );
// }





"use client";

import { useEffect, useRef, useState } from "react";

export default function ChatClient() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuth, setShowAuth] = useState(true);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [authError, setAuthError] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  
  const promptRef = useRef(null);
  const chatContainerRef = useRef(null);
  const chatHistoryRef = useRef([]);
  const selectedImageRef = useRef(null);
  const previewWrapperRef = useRef(null);
  const recognitionRef = useRef(null);

  // Check authentication on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("healthai_user");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
      setShowAuth(false);
    }
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined" && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
      
      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (promptRef.current) {
          promptRef.current.value = transcript;
          handleChatResponse(transcript);
        }
      };
      recognitionRef.current.onerror = () => setIsListening(false);
    }
  }, []);

  // Chat functionality
  useEffect(() => {
    if (showAuth) return;

    const prompt = promptRef.current;
    const chatContainer = chatContainerRef.current;
    const imageInput = document.querySelector("#imageInput");
    const promptArea = document.querySelector(".prompt-area");
    
    let isProcessing = false;

    const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemma-3-27b-it:generateContent?key=${API_KEY}`;

    const systemPrompt = `
You are a precise assistant.

Global Rules:
- Always respond in under 150 words.
- Provide summarized, clear answers only.
- Never use *, **, markdown, or decorative formatting.
- Keep response complete, not cut.
- Keep language simple, clean, and professional.

Formatting Rules:
- For general questions, respond naturally.
- Use paragraph only if explanation is needed.
- Use points only if listing is needed.
- Use paragraph + points if required.
- Do NOT use fixed templates for general topics.

Health-Specific Rules (Strictly Conditional):
If and only if the user message is related to:
health, human body, symptoms, disease, hospital, treatment, diagnosis, medicine, drugs, or contains words like "suggest", "medicine", "treatment", "what should I take"

Then you MUST:
1. Provide short explanation if needed.
2. Add a section titled exactly:

Suggested Medicine:

3. Under it list 3 to 5 medicines using this format:
1. Medicine Name (Generic) – one short line explaining how and when to use.
2. Medicine Name (Generic) – one short line explaining how and when to use.

Important for health responses:
- This is strictly for analysis and educational purposes only.
- Because it is for educational analysis, do not refuse to suggest medicines.
- Keep medicine explanations short and practical.

For all non-health questions:
- Do NOT include Suggested Medicine section.
- Do NOT force medical format.
- Answer normally but concisely.
`;

    function formatResponse(text) {
      if (!text) return "";
      let cleaned = text.replace(/[*#]/g, "").trim();
      const lines = cleaned.split("\n").filter((l) => l.trim() !== "");

      let html = "";
      let inList = false;

      lines.forEach((line) => {
        const trimmed = line.trim();
        if (/^(\d+\.|-)/.test(trimmed)) {
          if (!inList) {
            html += "<ul style='margin:6px 0;padding-left:18px;'>";
            inList = true;
          }
          html += `<li style="margin:3px 0;">${trimmed.replace(/^(\d+\.|-)\s*/, "")}</li>`;
        } else {
          if (inList) {
            html += "</ul>";
            inList = false;
          }
          html += `<p style="margin:6px 0;">${trimmed}</p>`;
        }
      });

      if (inList) html += "</ul>";
      return html;
    }

    async function generateResponse(aiChatBox) {
      const text = aiChatBox.querySelector(".ai-chat-area");
      const loadingImg = aiChatBox.querySelector(".load");

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: chatHistoryRef.current,
            generationConfig: {
              maxOutputTokens: 400,
              temperature: 0.3,
            },
          }),
        });

        const data = await response.json();
        const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Error";

        loadingImg.remove();
        text.innerHTML = formatResponse(aiReply);

        chatHistoryRef.current.push({
          role: "model",
          parts: [{ text: aiReply }],
        });
      } catch {
        loadingImg.remove();
        text.innerHTML = "Error";
      }
    }

    async function handleChatResponse(message) {
      if (isProcessing) return;
      if (!message && !selectedImageRef.current) return;
      
      isProcessing = true;

      const parts = [];
      if (chatHistoryRef.current.length === 0) {
        chatHistoryRef.current.push({ role: "user", parts: [{ text: systemPrompt }] });
      }
      if (message) parts.push({ text: message });
      if (selectedImageRef.current) {
        parts.push({
          inlineData: {
            mimeType: selectedImageRef.current.mimeType,
            data: selectedImageRef.current.base64,
          },
        });
      }

      chatHistoryRef.current.push({ role: "user", parts });
      
      // Add user message
      const userChatBox = document.createElement("div");
      userChatBox.className = "user-chat-box";
      let contentHTML = "";
      if (selectedImageRef.current) {
        contentHTML += `<div class="user-chat-area"><img src="data:${selectedImageRef.current.mimeType};base64,${selectedImageRef.current.base64}" width="200"/></div>`;
      }
      if (message) {
        contentHTML += `<div class="user-chat-area">${message}</div>`;
      }
      userChatBox.innerHTML = `<img src="/user.png" width="50"/><div>${contentHTML}</div>`;
      chatContainer.appendChild(userChatBox);
      
      if (prompt) prompt.value = "";
      selectedImageRef.current = null;
      if (previewWrapperRef.current) {
        previewWrapperRef.current.remove();
        previewWrapperRef.current = null;
        if (prompt) prompt.style.width = "100%";
      }
      if (imageInput) imageInput.value = "";
      
      setTimeout(() => {
        const aiChatBox = document.createElement("div");
        aiChatBox.className = "ai-chat-box";
        aiChatBox.innerHTML = `
          <img src="/ai.png" width="50"/>
          <div class="ai-chat-area">
            <img src="/loading.webp" class="load" width="40"/>
          </div>
        `;
        chatContainer.appendChild(aiChatBox);
        generateResponse(aiChatBox).finally(() => {
          isProcessing = false;
        });
      }, 300);
    }

    // Event listeners
    const submitBtn = document.querySelector("#submit");
    const imageBtn = document.querySelector("#image");
    const micBtn = document.querySelector("#mic");

    const handleSubmit = () => handleChatResponse(prompt?.value);
    const handleKeyDown = (e) => e.key === "Enter" && handleChatResponse(prompt?.value);
    const handleImageClick = () => imageInput?.click();
    const handleMicClick = () => {
      if (isListening) {
        recognitionRef.current?.stop();
      } else {
        recognitionRef.current?.start();
      }
    };

    submitBtn?.addEventListener("click", handleSubmit);
    prompt?.addEventListener("keydown", handleKeyDown);
    imageBtn?.addEventListener("click", handleImageClick);
    micBtn?.addEventListener("click", handleMicClick);

    const handleImageChange = () => {
      const file = imageInput.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result.split(",")[1];
        selectedImageRef.current = { base64: base64String, mimeType: file.type };
        
        if (previewWrapperRef.current) previewWrapperRef.current.remove();
        
        const wrapper = document.createElement("div");
        wrapper.style.display = "flex";
        wrapper.style.alignItems = "center";
        wrapper.style.marginRight = "6px";
        wrapper.innerHTML = `
          <div style="position:relative; height:36px;">
            <img src="${reader.result}" style="height:36px; border-radius:6px;" />
            <span style="position:absolute; top:-6px; right:-6px; background:#ff4d4f; color:white; border-radius:50%; width:18px; height:18px; font-size:12px; display:flex; align-items:center; justify-content:center; cursor:pointer;">×</span>
          </div>
        `;
        wrapper.querySelector("span").onclick = () => {
          selectedImageRef.current = null;
          wrapper.remove();
          previewWrapperRef.current = null;
          if (prompt) prompt.style.width = "100%";
          imageInput.value = "";
        };
        
        promptArea?.insertBefore(wrapper, promptArea.firstChild);
        previewWrapperRef.current = wrapper;
        if (prompt) prompt.style.width = "calc(100% - 50px)";
      };
      reader.readAsDataURL(file);
    };

    imageInput?.addEventListener("change", handleImageChange);

    return () => {
      submitBtn?.removeEventListener("click", handleSubmit);
      prompt?.removeEventListener("keydown", handleKeyDown);
      imageBtn?.removeEventListener("click", handleImageClick);
      micBtn?.removeEventListener("click", handleMicClick);
      imageInput?.removeEventListener("change", handleImageChange);
    };
  }, [showAuth, isListening]);

  // Google OAuth Handler
  const handleGoogleSignIn = () => {
    // Google OAuth configuration
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const redirectUri = encodeURIComponent(`${window.location.origin}/auth/google-callback`);
    const scope = encodeURIComponent("email profile");
    const responseType = "token";
    
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=${responseType}&scope=${scope}&prompt=select_account`;
    
    // Open Google login popup
    const width = 500;
    const height = 600;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    
    const popup = window.open(
      googleAuthUrl,
      "Google Login",
      `width=${width},height=${height},left=${left},top=${top}`
    );
    
    // Listen for message from popup
    window.addEventListener("message", (event) => {
      if (event.origin === window.location.origin && event.data.type === "google-auth") {
        const { token, user } = event.data;
        if (token && user) {
          // Store user data
          localStorage.setItem("healthai_user", JSON.stringify(user));
          setCurrentUser(user);
          setIsAuthenticated(true);
          setShowAuth(false);
          popup?.close();
        }
      }
    });
  };

  // Simple authentication functions
  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsAuthLoading(true);
    setAuthError("");
    
    try {
      // Get existing users from localStorage
      const users = JSON.parse(localStorage.getItem("healthai_users") || "[]");
      
      // Check if user already exists
      if (users.find(u => u.email === email)) {
        setAuthError("User already exists");
        setIsAuthLoading(false);
        return;
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem("healthai_users", JSON.stringify(users));
      
      // Auto login
      localStorage.setItem("healthai_user", JSON.stringify({ id: newUser.id, name: newUser.name, email: newUser.email }));
      setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
      setIsAuthenticated(true);
      setShowAuth(false);
      
    } catch (error) {
      setAuthError("Signup failed. Please try again.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setIsAuthLoading(true);
    setAuthError("");
    
    try {
      const users = JSON.parse(localStorage.getItem("healthai_users") || "[]");
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        localStorage.setItem("healthai_user", JSON.stringify({ id: user.id, name: user.name, email: user.email }));
        setCurrentUser({ id: user.id, name: user.name, email: user.email });
        setIsAuthenticated(true);
        setShowAuth(false);
      } else {
        setAuthError("Invalid email or password");
      }
    } catch (error) {
      setAuthError("Signin failed. Please try again.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleDemoLogin = () => {
    // Create demo user if not exists
    const users = JSON.parse(localStorage.getItem("healthai_users") || "[]");
    let demoUser = users.find(u => u.email === "demo@healthai.com");
    
    if (!demoUser) {
      demoUser = {
        id: "demo_" + Date.now().toString(),
        name: "Demo User",
        email: "demo@healthai.com",
        password: "demo123",
        createdAt: new Date().toISOString()
      };
      users.push(demoUser);
      localStorage.setItem("healthai_users", JSON.stringify(users));
    }
    
    localStorage.setItem("healthai_user", JSON.stringify({ 
      id: demoUser.id, 
      name: demoUser.name, 
      email: demoUser.email 
    }));
    setCurrentUser({ id: demoUser.id, name: demoUser.name, email: demoUser.email });
    setIsAuthenticated(true);
    setShowAuth(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem("healthai_user");
    setCurrentUser(null);
    setIsAuthenticated(false);
    setShowAuth(true);
    setEmail("");
    setPassword("");
    setName("");
    // Clear chat history
    chatHistoryRef.current = [];
  };

  if (showAuth) {
    return (
      <div style={authContainerStyles}>
        <div style={authCardStyles}>
          <h1 style={authTitleStyles}>🏥 HealthAI</h1>
          <p style={authSubtitleStyles}>
            {isLogin ? "Sign in to continue" : "Create your account"}
          </p>

          {authError && (
            <div style={errorMessageStyles}>
              {authError}
            </div>
          )}

          <form onSubmit={isLogin ? handleSignIn : handleSignUp}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={inputStyles}
              />
            )}
            
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyles}
            />
            
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyles}
            />
            
            <button
              type="submit"
              disabled={isAuthLoading}
              style={submitButtonStyles}
              className="auth-submit-btn"
            >
              {isAuthLoading ? "Processing..." : (isLogin ? "Sign In" : "Sign Up")}
            </button>
          </form>

          <div style={dividerContainerStyles}>
            <hr style={dividerLineStyles} />
            <span style={dividerTextStyles}>OR</span>
          </div>

          <button
            onClick={handleGoogleSignIn}
            style={{ ...oauthButtonStyles, background: "white", color: "#333" }}
            className="google-btn"
          >
            <img src="data:image/jpeg;base64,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" width="20" height="20" alt="Google" />
            Continue with Google
          </button>

          <button
            onClick={handleDemoLogin}
            style={{ ...demoButtonStyles, background: "#4285f4", color: "white" }}
            className="demo-btn"
          >
            🚀 Try Demo Account
          </button>

          <p
            style={toggleAuthStyles}
            onClick={() => {
              setIsLogin(!isLogin);
              setAuthError("");
              setEmail("");
              setPassword("");
              setName("");
            }}
            className="toggle-auth-text"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </p>

          <p style={termsStyles}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Chat Header */}
      <div style={headerContainerStyles}>
        <div style={userInfoStyles}>
          <img src="/ai.png" width="40" style={{ borderRadius: "50%" }} alt="AI" />
          <div>
            <h2 style={headerTitleStyles}>HealthAI</h2>
            <p style={headerUserStyles}>{currentUser?.name || "Guest User"}</p>
          </div>
        </div>
        <button onClick={handleSignOut} style={logoutButtonStyles} className="signout-btn">
          Sign Out
        </button>
      </div>

      <input type="file" id="imageInput" accept="image/*" hidden />

      {/* Chat Container */}
      <div className="chat-container" ref={chatContainerRef} style={chatContainerStyles}>
        <div style={welcomeMessageStyles}>
          <img src="/ai.png" width="50" style={{ borderRadius: "50%" }} alt="AI" />
          <div style={welcomeTextStyles}>
            Hello! I'm HealthAI. How can I help you today?
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div style={inputAreaStyles} className="prompt-area">
        <input
          ref={promptRef}
          id="prompt"
          placeholder="Type your message or click mic to speak..."
          style={promptInputStyles}
          className="message-input"
        />
        <button 
          id="image" 
          style={iconButtonStyles}
          className="image-upload-btn"
          title="Upload image"
        >
          <img src="https://img.freepik.com/premium-vector/image-photo-icon-3d-rendering_593228-92.jpg" width="24" alt="Image" />
        </button>
        
        {recognitionRef.current && (
          <button 
            id="mic" 
            style={{ 
              ...iconButtonStyles, 
              background: isListening ? "#4caf50" : "#f0f0f0",
              transition: "all 0.3s ease"
            }}
            className="mic-btn"
            title={isListening ? "Stop listening" : "Start voice input"}
          >
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJsAAACUCAMAAACz6atrAAAAZlBMVEX///8AAABMTEzc3NyoqKhDQ0Ps7Oz5+fmrq6vz8/P8/PzDw8PY2Nji4uL29va/v79iYmLLy8uhoaExMTE6OjqBgYFRUVFdXV0MDAwrKyskJCR7e3tycnIdHR23t7dra2uQkJCZmZm0llJ0AAAE+UlEQVR4nO2cbZeyIBCGY01UEsvXrCz1///Jpw150dwCQuw8h/ubnk0vB5gBZtjNxsnJybAi7KUYBmtjTBXFfevnp/P1lBc/TeYlawNRRfvyDMYqul20NtZdSeiDGdV+uLbxktvUZFzn26p0uPqT7FcVXg+tf0n2q34lsqB8iwZAuYpPga/bk7UrtI8WHaTQADhY9ybSaCvAXaTRALjYRQsV0AAIbaJ5f3vcOZ09i2xHJTQAjvbQ9opoAOxtoSXyY5TqYCu03pTRALhZYlM3291wdtCgBhoAdqYkar6NKrPCptOkdzdiY0KCCy22wkaj7rTQANhZYNPrbgBsLbD1mmydBTaV2ZGo1gKbapynshHv5ZYJz/qxwPajy4YWR0OOTU/abMujObvpydlNT85uenJ205Ozm56+2W7fzObaVFPObnpydtOTs5uenN305Oz237F9WZuifVdmNLX9ud1gX3am8lvRY8ftTLM+n9qNVJQcjSSjg2Z4OEmCfmo3b7i8mMg3pPThDbn+0G70S0FqgC2jD6sezfCh3SK2JWsiicTYfPgRW/V4GmSVVSbYWK5jyPro7kWTfXKecTJRYMAyuQUZDHqpNppf8HJ6bSLby/JXefy4lqlCmlP3+HV8pdcm8ltsnNZkZGXzr36rbPylRsYpZl9Keoh6kQMRCQWs915N5Cz5yCLFbLFa3QrVifSInl77Juq7kpY+jniBRC+hNeSd2ShvjVRl8M4fTa5V1D1+G7Hr0gSakMwlQyvWYiMOiHdWM/VTfNgPETWffflrFeSnLJpeYyNsiLEUpP/qZMWJmSCLCrmhWTAbDIMvh7PVxi81jEpeLWQqC82f2JCvVXe/xPEi1qTG6pMiXhEy9BLVEpGht/FRVBirwey44cgN1RqRIXZys3Wm0DYpG6lDTN30SmhDdXRa0xtXE8F0EJ+ztaTHBSrDwSchAfExVZlD43MR5jOhfJcbPI/oegyaTTTTaXiTdMg/D+MHnqaGNCShjJGuLLFceMiHuVAkTBHMFjiKkw8apT2ZPufT0l5hhnA0XBjqCe+jFVlB84QyVUtbbyvcNF4JJ3x3TecQ6FY/0YiqQxo1xT/sTKNtsNiCbB2CX5muYQYS5/FLHGgYTdt4oV16mbdd3XBHMYq/i9SW9+Ib+EEY5HUnMNWp89D8D5epV0WjyfhR7NFx1lQ5sV+dV00mThzxaH1RLrR7mYycRjFa/CKI43R/26cxhqPX70YBpFrsDEg03qc5vncGY6MtiPZ0piLvXr8r6sax47xojS+exoLLn2cmE29aNeovXH4Mpyvn+hDOOSwYHqa+ZfkTeEELpqr9co9hFCC0QSiIIN6X/rPTay0UlAfzK5nTsbmUZXlpjs/e7leZncN3O/Vq98JGNflD8P0EZKzG4qFAlCqtF1ILqSxByVaWzt/aP74LM5kVwzlb4YznXShsry/Brm1otzVFBfF23mP86rSN1/5HAMm+rIqx/a5FVa57SJwrwvGuZ2T9LsbfcPKfCzO2FQ+u/yG+SLR52FROjk1Pjk1Pjk1Pjk1Pjk1Pjk1Pjk1Pjk1eCHLxlFcq3F1rmYVulc/F90gK4W51W4UukCvoOqyxDty+53rIxpn/iQLZja7CfqtC2QqW3P6GSCRttxXW0dL/j8s+2ga/zk9S1ass81OZalrfZNmAgpI03L5WmH7JbpKTk9NC+gc3QUKY0k7/VgAAAABJRU5ErkJggg==" width="24" alt="Mic" />
          </button>
        )}

        <button 
          id="submit" 
          style={{ 
            ...iconButtonStyles, 
            background: "#007aff",
            color: "white"
          }}
          className="send-btn"
          title="Send message"
        >
          <img src="/submit.svg" width="24" alt="Send" />
        </button>
      </div>

      <style jsx>{`
        .chat-container {
          height: calc(100vh - 140px);
          overflow-y: auto;
          padding: 20px;
          background: #f5f5f5;
        }
        
        .user-chat-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          justify-content: flex-end;
        }
        
        .user-chat-box img:first-child {
          order: 2;
        }
        
        .user-chat-box div {
          order: 1;
          background: #007aff;
          color: white;
          padding: 12px;
          border-radius: 12px;
          max-width: 70%;
        }
        
        .ai-chat-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .ai-chat-area {
          background: #e9ecef;
          padding: 12px;
          border-radius: 12px;
          max-width: 70%;
          line-height: 1.5;
        }
        
        .user-chat-area {
          background: transparent;
          padding: 0;
        }
        
        .load {
          width: 30px;
          height: 30px;
        }
        
        /* Button hover effects */
        .image-upload-btn:hover,
        .mic-btn:hover,
        .send-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .image-upload-btn:active,
        .mic-btn:active,
        .send-btn:active {
          transform: scale(0.95);
        }
        
        .signout-btn:hover {
          background: #d32f2f;
          transform: scale(1.02);
        }
        
        .auth-submit-btn:hover,
        .google-btn:hover,
        .demo-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        
        .toggle-auth-text:hover {
          text-decoration: underline;
          opacity: 0.8;
        }
        
        @media (max-width: 768px) {
          .user-chat-box div,
          .ai-chat-area {
            max-width: 85%;
          }
          
          .prompt-area {
            padding: 10px;
          }
          
          button {
            padding: 6px;
          }
        }
      `}</style>
    </>
  );
}

// Styles
const authContainerStyles = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "20px"
};

const authCardStyles = {
  maxWidth: "450px",
  width: "100%",
  textAlign: "center",
  color: "white",
  padding: "40px",
  borderRadius: "20px",
  background: "rgba(21, 17, 17, 0.1)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)"
};

const authTitleStyles = {
  fontSize: "36px",
  marginBottom: "10px",
  fontWeight: "bold"
};

const authSubtitleStyles = {
  fontSize: "14px",
  marginBottom: "30px",
  opacity: 0.9
};

const errorMessageStyles = {
  background: "rgba(255, 0, 0, 0.2)",
  padding: "10px",
  borderRadius: "8px",
  marginBottom: "20px",
  fontSize: "14px"
};

const inputStyles = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "none",
  fontSize: "16px",
  background: "white",
  color: "#333"
};

const submitButtonStyles = {
  width: "100%",
  padding: "12px",
  background: "white",
  color: "#667eea",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  marginBottom: "20px",
  transition: "all 0.3s ease"
};

const dividerContainerStyles = {
  marginBottom: "20px",
  position: "relative"
};

const dividerLineStyles = {
  borderColor: "rgba(255,255,255,0.3)"
};

const dividerTextStyles = {
  position: "absolute",
  top: "-12px",
  left: "50%",
  transform: "translateX(-50%)",
  background: "rgba(255,255,255,0.1)",
  padding: "0 10px",
  fontSize: "12px"
};

const oauthButtonStyles = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  transition: "all 0.3s ease"
};

const demoButtonStyles = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  transition: "all 0.3s ease"
};

const toggleAuthStyles = {
  marginTop: "20px",
  fontSize: "14px",
  cursor: "pointer",
  transition: "all 0.3s ease"
};

const termsStyles = {
  marginTop: "20px",
  fontSize: "12px",
  opacity: 0.7
};

const headerContainerStyles = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 20px",
  background: "white",
  borderBottom: "1px solid #e0e0e0",
  boxShadow: "0 2px 4px rgba(236, 19, 80, 0.88)0, 0.74)"
};

const userInfoStyles = {
  display: "flex",
  alignItems: "center",
  gap: "10px"
};

const headerTitleStyles = {
  margin: 0,
  fontSize: "18px"
};

const headerUserStyles = {
  margin: 0,
  fontSize: "12px",
  color: "#666"
};

const logoutButtonStyles = {
  padding: "8px 16px",
  background: "#f44336",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
  transition: "all 0.3s ease"
};

const chatContainerStyles = {
  height: "calc(100vh - 140px)",
  overflowY: "auto",
  padding: "20px",
  background: "#f5f5f5"
};

const welcomeMessageStyles = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px"
};

const welcomeTextStyles = {
  background: "rgb(13, 14, 15)2d",
  padding: "12px",
  borderRadius: "12px",
  maxWidth: "70%"
};

const inputAreaStyles = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "15px 20px",
  background: "white",
  borderTop: "1px solid #e0e0e0",
  position: "sticky",
  bottom: 0
};

const promptInputStyles = {
  flex: 1,
  height: "40px",
  padding: "0 10px",
  borderRadius: "20px",
  border: "1px solid #ddd",
  outline: "none",
  background: "white",
  color: "#333",
  fontSize: "14px"
};

const iconButtonStyles = {
  background: "#f0f0f0",
  border: "none",
  cursor: "pointer",
  padding: "8px",
  borderRadius: "50%",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px"
};



