document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatContainer = document.getElementById('chatContainer');
    const messagesArea = document.getElementById('messagesArea');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const typingIndicator = document.getElementById('typingIndicator');
    const themeToggle = document.getElementById('themeToggle');
    const sidebar = document.getElementById('sidebar');
    const openSidebar = document.getElementById('openSidebar');
    const closeSidebar = document.getElementById('closeSidebar');
    const affirmationBtn = document.getElementById('dailyAffirmation');
    const affirmationModal = document.getElementById('affirmationModal');
    const closeModal = document.getElementById('closeModal');
    const affirmationText = document.getElementById('affirmationText');
    const newChatBtn = document.querySelector('.new-chat-btn');

    let isFirstMessage = true;

    const affirmations = [
        "You are capable of amazing things.",
        "Take a deep breath. You're doing your best, and that's enough.",
        "Every day is a fresh start.",
        "You are stronger than your anxiety.",
        "Your feelings are valid, and it's okay to feel them."
    ];

    // Event Listeners
    sendBtn.addEventListener('click', handleSend);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
        const text = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
        themeToggle.innerHTML = `<span class="icon">${icon}</span> ${text}`;
    });

    openSidebar.addEventListener('click', () => sidebar.classList.add('open'));
    closeSidebar.addEventListener('click', () => sidebar.classList.remove('open'));

    affirmationBtn.addEventListener('click', () => {
        const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
        affirmationText.textContent = `"${randomAffirmation}"`;
        affirmationModal.classList.remove('hidden');
    });

    closeModal.addEventListener('click', () => affirmationModal.classList.add('hidden'));

    // Handle Quick Action Buttons
    document.querySelectorAll('.mood-btn, .suggestion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.getAttribute('data-text') || `I feel ${btn.getAttribute('data-mood').toLowerCase()}`;
            messageInput.value = text;
            handleSend();
        });
    });

    newChatBtn.addEventListener('click', () => {
        messagesArea.innerHTML = '';
        messagesArea.classList.add('hidden');
        welcomeScreen.classList.remove('hidden');
        isFirstMessage = true;
    });

    function handleSend() {
        const text = messageInput.value.trim();
        if (!text) return;

        messageInput.value = '';
        
        if (isFirstMessage) {
            welcomeScreen.classList.add('hidden');
            messagesArea.classList.remove('hidden');
            isFirstMessage = false;
        }

        // Add User Message
        addMessage(text, 'user');

        // Show Typing Indicator
        typingIndicator.classList.remove('hidden');
        messagesArea.appendChild(typingIndicator); // Move to bottom
        scrollToBottom();

        // Simulate AI Response Delay
        setTimeout(() => {
            typingIndicator.classList.add('hidden');
            const response = generateAIResponse(text);
            addMessage(response, 'bot');
        }, 1500);
    }

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.textContent = sender === 'user' ? 'U' : '🤖';

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.textContent = text;

        if (sender === 'user') {
            msgDiv.appendChild(bubble);
            msgDiv.appendChild(avatar);
        } else {
            msgDiv.appendChild(avatar);
            msgDiv.appendChild(bubble);
        }

        messagesArea.insertBefore(msgDiv, typingIndicator); // Insert before typing indicator
        scrollToBottom();
    }

    function scrollToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function generateAIResponse(input) {
        const lowerInput = input.toLowerCase();

        // Dynamic validation and encouragement arrays
        const negativeValidation = [
            "That sounds really difficult to deal with.",
            "I'm so sorry you're going through this.",
            "It is completely understandable that you feel that way right now.",
            "That sounds genuinely upsetting and exhausting."
        ];

        const positiveEncouragement = [
            "Remember that you have survived 100% of your bad days so far.",
            "You are showing a lot of strength just by talking about it.",
            "Things will slowly get brighter, even if it doesn't feel like it right now.",
            "You deserve to feel peaceful and happy."
        ];

        function getRandom(arr) {
            return arr[Math.floor(Math.random() * arr.length)];
        }

        // Rule: Detect extreme distress
        const distressWords = ['suicide', 'kill', 'end my life', 'hopeless', 'hurt myself', 'die'];
        if (distressWords.some(word => lowerInput.includes(word))) {
            return "I am so sorry you're feeling this level of pain right now. Please know that you are deeply valued and you are not alone in this.\n\nI highly recommend reaching out to a professional or helpline. In the US, you can call or text 988. There are people who want to support you through this dark time.";
        }

        // Sadness
        if (lowerInput === 'i feel sad' || lowerInput.includes('sad') || lowerInput.includes('depress') || lowerInput.includes('cry')) {
            return "I'm really sorry you're feeling sad today. " + getRandom(negativeValidation) + "\n\nIt's perfectly okay to honor your sadness and let yourself process it. " + getRandom(positiveEncouragement) + "\n\nDo you want to talk a bit more about what is making you feel this way?";
        }

        // Happiness
        if (lowerInput.includes('happy') || lowerInput.includes('great day') || lowerInput.includes('good mood')) {
            return "That's wonderful to hear! It's so important to celebrate the good moments.\n\nHolding onto joy adds so much brightness to our lives. I'm genuinely smiling with you.\n\nWhat made today so special for you?";
        }

        // Anger
        if (lowerInput.includes('fight') || lowerInput.includes('angry') || lowerInput.includes('mad ') || lowerInput.includes('fought')) {
            return "That sounds really upsetting. " + getRandom(negativeValidation) + "\n\nAnger is a completely valid emotion when our boundaries are crossed or when things just feel deeply unfair. It's good that you're expressing it rather than bottling it up.\n\nWould you like to share exactly what happened?";
        }

        // Anxious
        if (lowerInput.includes('anxious') || lowerInput.includes('anxiety') || lowerInput.includes('panic')) {
            return "That sounds incredibly overwhelming. " + getRandom(negativeValidation) + "\n\nAnxiety can make everything feel so much heavier, but remember that this feeling is temporary and it will pass. " + getRandom(positiveEncouragement) + "\n\nYou might try taking a few slow, deep breaths with me to help ground yourself. What is making you feel so anxious right now?";
        }

        // Sleep
        if (lowerInput.includes('sleep') || lowerInput.includes('insomnia') || lowerInput.includes('tired')) {
            return "Not being able to sleep can be deeply frustrating. " + getRandom(negativeValidation) + "\n\nWhen we are exhausted, everything else feels harder to manage. You might try doing a quick journal entry to empty your thoughts onto paper, or listening to calm, white noise.\n\nWould you like to talk about what's keeping you awake tonight?";
        }

        // Stress/Overwhelmed
        if (lowerInput.includes('stressed') || lowerInput.includes('overwhelmed') || lowerInput.includes('too much')) {
            return "That sounds like a heavy load to carry. " + getRandom(negativeValidation) + "\n\nWhen everything piles up, it's easy to feel paralyzed. You might try taking a step back and tackling just one tiny thing at a time, or even just giving yourself permission to fully rest.\n\nDo you want to break down what's on your plate right now?";
        }

        // Motivation
        if (lowerInput.includes('motivation') || lowerInput.includes('unmotivated') || lowerInput.includes('lazy')) {
            return "It's completely normal to feel a lack of motivation sometimes. " + getRandom(negativeValidation) + "\n\nPlease don't be too hard on yourself. You might try breaking your task into tiny, 5-minute chunks—sometimes just starting is the hardest part.\n\nWhat's one small, gentle step you could take right now?";
        }

        // Confused / Lost
        if (lowerInput.includes('confused') || lowerInput.includes('lost') || lowerInput.includes('dont know')) {
            return "It must be really difficult feeling like you don't have the answers right now. " + getRandom(negativeValidation) + "\n\nI'm here to listen without judgment. " + getRandom(positiveEncouragement) + "\n\nCan you tell me a bit more about what's causing this confusion?";
        }

        // Default response for unmatched
        return "I hear you, and that sounds like a lot to process. " + getRandom(negativeValidation) + "\n\nEvery emotion you feel is valid, and talking about it is a great first step. " + getRandom(positiveEncouragement) + "\n\nCould you tell me a little more about how that's making you feel?";
    }
});
