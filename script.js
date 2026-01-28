document.addEventListener('DOMContentLoaded', () => {
    
    // --- Chatbot UI Logic ---
    const chatTrigger = document.getElementById('chat-trigger');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatMessages = document.getElementById('chat-messages');
    const quickAskBtns = document.querySelectorAll('.quick-ask');

    // Toggle Chat Window
    function toggleChat() {
        const isHidden = chatWindow.classList.contains('scale-0');
        if (isHidden) {
            chatWindow.classList.remove('scale-0', 'opacity-0');
            chatWindow.classList.add('scale-100', 'opacity-100');
            chatTrigger.classList.add('hidden'); // Hide trigger when open
        } else {
            chatWindow.classList.remove('scale-100', 'opacity-100');
            chatWindow.classList.add('scale-0', 'opacity-0');
            setTimeout(() => {
                chatTrigger.classList.remove('hidden'); // Show trigger when closed
            }, 300);
        }
    }

    chatTrigger.addEventListener('click', toggleChat);
    closeChat.addEventListener('click', toggleChat);

    // --- Knowledge Base ---
    const knowledgeBase = [
        {
            keywords: ['你好', 'hello', 'hi', '您好', '开始'],
            answer: '系统就绪。我是烬默渊的智能助手。我可以为你介绍他的技术栈、项目经验或联系方式。'
        },
        {
            keywords: ['技术', '栈', '技能', 'tech', 'stack', '语言'],
            answer: 'DETECTED TECH STACK: <br>Frontend: Vue.js, React, Tailwind CSS<br>Backend: Node.js, Python, Go<br>AI: OpenAI API, LangChain, PyTorch'
        },
        {
            keywords: ['项目', '作品', 'experience', 'project', 'demo'],
            answer: '主要项目包括：<br>1. Nexus Dashboard (Vue3 数据可视化)<br>2. Cyber Notes (Electron 加密笔记)<br>你可以浏览页面右侧的 "Dev Laboratory" 查看详情。'
        },
        {
            keywords: ['联系', '邮箱', 'email', 'contact', '找你'],
            answer: '通讯链路已建立：<br>Email: contact@example.com<br>GitHub: github.com/moyuan<br>期待与您的合作。'
        },
        {
            keywords: ['你是谁', 'who', 'name', '名字'],
            answer: '我是基于规则引擎构建的虚拟助手，服务于开发者 烬默渊 (Moyuan)。'
        }
    ];

    function getBotAnswer(question) {
        question = question.toLowerCase();
        for (const item of knowledgeBase) {
            for (const keyword of item.keywords) {
                if (question.includes(keyword)) {
                    return item.answer;
                }
            }
        }
        return "指令无法解析。请尝试询问关于“技术栈”、“项目”或“联系方式”的信息。";
    }

    // --- Message Handling ---
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `flex items-start gap-3 ${sender === 'user' ? 'flex-row-reverse' : ''}`;
        
        const avatarHtml = sender === 'bot' 
            ? `<div class="w-8 h-8 rounded bg-cyan-900/50 flex items-center justify-center flex-shrink-0 border border-cyan-500/30 text-cyan-400"><i class="fas fa-robot text-xs"></i></div>`
            : `<div class="w-8 h-8 rounded bg-purple-900/50 flex items-center justify-center flex-shrink-0 border border-purple-500/30 text-purple-400"><i class="fas fa-user text-xs"></i></div>`;
            
        const contentHtml = sender === 'bot'
            ? `<div class="bg-gray-800/80 p-3 rounded-lg rounded-tl-none text-sm text-gray-200 border border-white/5 shadow-lg message-content">${text}</div>`
            : `<div class="bg-gradient-to-r from-cyan-600 to-blue-600 p-3 rounded-lg rounded-tr-none text-sm text-white shadow-lg">${text}</div>`;

        messageDiv.innerHTML = avatarHtml + contentHtml;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async function handleUserMessage(text) {
        if (!text.trim()) return;
        
        addMessage(text, 'user');
        chatInput.value = '';

        // Simulate processing
        const loadingId = 'loading-' + Date.now();
        const loadingDiv = document.createElement('div');
        loadingDiv.id = loadingId;
        loadingDiv.className = 'flex items-start gap-3';
        loadingDiv.innerHTML = `
            <div class="w-8 h-8 rounded bg-cyan-900/50 flex items-center justify-center flex-shrink-0 border border-cyan-500/30 text-cyan-400"><i class="fas fa-robot text-xs"></i></div>
            <div class="bg-gray-800/80 p-3 rounded-lg rounded-tl-none text-sm text-gray-400 border border-white/5 flex items-center gap-1">
                <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></span>
                <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
            </div>
        `;
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        await new Promise(resolve => setTimeout(resolve, 800)); // Delay
        
        document.getElementById(loadingId).remove();
        const answer = getBotAnswer(text);
        addMessage(answer, 'bot');
    }

    // Event Listeners
    chatSendBtn.addEventListener('click', () => handleUserMessage(chatInput.value));
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage(chatInput.value);
    });
    quickAskBtns.forEach(btn => {
        btn.addEventListener('click', () => handleUserMessage(btn.dataset.question));
    });

    // --- Interactive Effects ---
    // Simple parallax effect for sidebar avatar
    const avatar = document.querySelector('aside img');
    if (avatar) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;
            avatar.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }

});
