
/* ==========================================
   SYNTRIX - AI SUPPLY CHAIN CHATBOT
   Interactive Frontend Demo
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // INITIALIZE ICONS
    function initializeIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    initializeIcons();


    // ELEMENTS
    const messageInput = document.getElementById("messageInput");
    const sendButton = document.getElementById("sendButton");
    const messagesArea = document.getElementById("messagesArea");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const typingArea = document.getElementById("typingArea");

    const characterCount = document.getElementById("characterCount");

    const newChatButton = document.getElementById("newChatButton");
    const sidebarNewChat = document.getElementById("sidebarNewChat");
    const clearHistoryButton = document.getElementById("clearHistoryButton");
    const chatOptionsButton = document.getElementById("chatOptionsButton");

    const conversationList = document.getElementById("conversationList");

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");


    // STATE
    let isWaiting = false;
    let toastTimer = null;
    let conversationStarted = false;
    let conversationCount = 0;
    let currentConversationTitle = "New conversation";


    // TOAST
    function showToast(message) {

        toastMessage.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2800);

    }


    // SCROLL TO BOTTOM
    function scrollToBottom() {

        messagesArea.scrollTop = messagesArea.scrollHeight;

    }


    // CURRENT TIME
    function getCurrentTime() {

        return new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    }


    // CREATE MESSAGE ELEMENT
    function addMessage(message, sender) {

        if (welcomeScreen) {
            welcomeScreen.style.display = "none";
        }

        const row = document.createElement("div");

        row.className = sender === "user"
            ? "message-row user-message"
            : "message-row ai-message";


        const avatar = document.createElement("div");

        avatar.className = sender === "user"
            ? "message-avatar user-message-avatar"
            : "message-avatar ai-message-avatar";


        if (sender === "user") {

            avatar.textContent = "SA";

        } else {

            const icon = document.createElement("i");

            icon.setAttribute("data-lucide", "bot");

            avatar.appendChild(icon);

        }


        const content = document.createElement("div");

        content.className = "message-content";


        const name = document.createElement("div");

        name.className = "message-name";

        name.textContent = sender === "user"
            ? "You"
            : "Syntrix AI";


        const bubble = document.createElement("div");

        bubble.className = "message-bubble";

        // textContent keeps user input safe from HTML injection.
        bubble.textContent = message;


        const time = document.createElement("div");

        time.className = "message-time";

        time.textContent = getCurrentTime();


        content.appendChild(name);
        content.appendChild(bubble);
        content.appendChild(time);

        if (sender === "user") {

            row.appendChild(content);
            row.appendChild(avatar);

        } else {

            row.appendChild(avatar);
            row.appendChild(content);

        }

        messagesArea.appendChild(row);

        initializeIcons();

        scrollToBottom();

    }


    // RESPONSE DATABASE
    // These are demonstration responses, not live AI predictions.
    const responseRules = [

        {
            keywords: [
                "shipment",
                "delivery",
                "tracking",
                "shipping",
                "delay"
            ],

            response:
                "Here is a shipment overview based on the Syntrix demonstration dataset:\n\n" +
                "• Total shipments: 248\n" +
                "• In transit: 86\n" +
                "• Delivered: 142\n" +
                "• Delayed: 20\n\n" +
                "Recommended actions:\n" +
                "1. Review delayed shipments first.\n" +
                "2. Check estimated delivery dates.\n" +
                "3. Identify routes affected by congestion.\n" +
                "4. Contact carriers when delays need escalation.\n\n" +
                "You can review individual shipment records in Shipment Management."
        },


        {
            keywords: [
                "supplier",
                "vendor",
                "supplier failure",
                "supplier risk"
            ],

            response:
                "Supplier risk analysis from the demonstration dataset:\n\n" +
                "• Suppliers monitored: 48\n" +
                "• High-risk suppliers: 6\n" +
                "• Medium-risk suppliers: 11\n" +
                "• Stable suppliers: 31\n\n" +
                "Recommended actions:\n" +
                "1. Review supplier delivery performance.\n" +
                "2. Check financial and operational stability.\n" +
                "3. Identify alternative suppliers.\n" +
                "4. Monitor suppliers with repeated delays.\n\n" +
                "Consider activating verified backup suppliers for critical materials."
        },


        {
            keywords: [
                "inventory",
                "stock",
                "stockout",
                "shortage",
                "warehouse"
            ],

            response:
                "Here is an inventory risk overview using the sample dataset:\n\n" +
                "• Total inventory items: 1,250\n" +
                "• Low-stock items: 38\n" +
                "• Critical-stock items: 12\n" +
                "• Warehouses monitored: 8\n\n" +
                "Recommended actions:\n" +
                "1. Identify items below their reorder level.\n" +
                "2. Check stock availability across warehouses.\n" +
                "3. Prioritize critical products.\n" +
                "4. Plan replenishment before stock runs out.\n\n" +
                "Redistributing available stock may reduce emergency purchasing costs."
        },


        {
            keywords: [
                "financial",
                "money",
                "loss",
                "cost",
                "profit",
                "budget"
            ],

            response:
                "Financial risk overview from the Syntrix sample dataset:\n\n" +
                "• Predicted financial loss: ₹12.85 lakh\n" +
                "• Current financial exposure: ₹18.40 lakh\n" +
                "• Potential loss prevented: ₹8.45 lakh\n" +
                "• Estimated recovery cost: ₹3.25 lakh\n\n" +
                "Main financial risk sources:\n" +
                "1. Shipment delays\n" +
                "2. Supplier failures\n" +
                "3. Inventory shortages\n" +
                "4. Weather and transportation disruptions\n\n" +
                "Recommended action: Prioritize high-impact risks and compare recovery costs against potential losses."
        },


        {
            keywords: [
                "weather",
                "rain",
                "storm",
                "flood",
                "climate"
            ],

            response:
                "Weather-related supply chain risk guidance:\n\n" +
                "Severe weather can affect transportation, warehouse operations and delivery schedules.\n\n" +
                "Recommended actions:\n" +
                "1. Monitor weather conditions along important routes.\n" +
                "2. Identify shipments passing through affected areas.\n" +
                "3. Evaluate safer alternative routes.\n" +
                "4. Inform customers about possible delivery changes.\n\n" +
                "Always verify current weather information before changing shipment plans."
        },


        {
            keywords: [
                "risk",
                "disruption",
                "problem",
                "threat",
                "danger"
            ],

            response:
                "Here is a supply chain risk management overview:\n\n" +
                "The main risk categories to monitor are:\n\n" +
                "1. Shipment risks – transportation delays and route disruption.\n" +
                "2. Supplier risks – supplier failure and delivery inconsistency.\n" +
                "3. Inventory risks – stock shortages and replenishment delays.\n" +
                "4. Weather risks – storms, floods and extreme conditions.\n" +
                "5. Financial risks – additional logistics and procurement costs.\n\n" +
                "Recommended approach: Identify the risk, estimate its impact, prioritize it and prepare a recovery strategy."
        },


        {
            keywords: [
                "recovery",
                "solution",
                "recommendation",
                "mitigation",
                "fix"
            ],

            response:
                "Here are general supply chain recovery strategies:\n\n" +
                "• Shipment delay: Consider alternative routes or carriers.\n" +
                "• Supplier failure: Evaluate verified backup suppliers.\n" +
                "• Inventory shortage: Redistribute stock across warehouses.\n" +
                "• Weather disruption: Review safer transportation routes.\n" +
                "• Financial exposure: Compare mitigation costs with expected losses.\n\n" +
                "Choose the recovery action that minimizes disruption while keeping operational costs under control."
        },


        {
            keywords: [
                "route",
                "transport",
                "transportation",
                "logistics"
            ],

            response:
                "Smart route optimization helps reduce delivery delays and transportation expenses.\n\n" +
                "Recommended route evaluation factors:\n\n" +
                "1. Distance and estimated travel time.\n" +
                "2. Traffic and congestion conditions.\n" +
                "3. Weather conditions.\n" +
                "4. Transportation cost.\n" +
                "5. Route reliability and delivery requirements.\n\n" +
                "Compare available alternatives before selecting a route."
        },


        {
            keywords: [
                "hello",
                "hi",
                "hey",
                "good morning",
                "good evening"
            ],

            response:
                "Hello! Welcome to Syntrix AI. 👋\n\n" +
                "I'm ready to help you understand your supply chain operations.\n\n" +
                "You can ask me about:\n" +
                "• Shipments and delivery delays\n" +
                "• Supplier performance\n" +
                "• Inventory and stock shortages\n" +
                "• Supply chain disruptions\n" +
                "• Financial risks and recovery strategies\n\n" +
                "What would you like to explore?"
        },


        {
            keywords: [
                "what can you do",
                "help",
                "features",
                "capabilities"
            ],

            response:
                "I'm the Syntrix AI Supply Chain Assistant.\n\n" +
                "I can help you explore these areas:\n\n" +
                "• Shipment status and logistics questions\n" +
                "• Supplier risk and performance\n" +
                "• Inventory and stockout concerns\n" +
                "• Weather and disruption risks\n" +
                "• Financial loss analysis\n" +
                "• Recovery and mitigation strategies\n\n" +
                "Ask a question in normal language, and I'll provide relevant guidance."
        }

    ];


    // GENERATE DEMONSTRATION RESPONSE
    function generateResponse(question) {

        const normalizedQuestion = question.toLowerCase().trim();

        for (const rule of responseRules) {

            const matched = rule.keywords.some(function (keyword) {

                return normalizedQuestion.includes(keyword);

            });

            if (matched) {
                return rule.response;
            }

        }


        return (
            "I can help you explore that supply chain topic.\n\n" +
            "To provide more useful guidance, try asking about:\n\n" +
            "• Shipment delays and delivery tracking\n" +
            "• Supplier performance and supplier risks\n" +
            "• Inventory shortages and stock levels\n" +
            "• Weather-related disruptions\n" +
            "• Financial loss prediction\n" +
            "• Recovery and mitigation strategies\n\n" +
            "You can also select one of the quick prompts on the welcome screen."
        );

    }


    // CREATE CONVERSATION HISTORY ITEM
    function addConversationToHistory(title) {

        const existing = conversationList.querySelector(
            ".conversation-item"
        );

        if (existing) {
            existing.classList.remove("selected");
        }

        const button = document.createElement("button");

        button.className = "conversation-item selected";

        const icon = document.createElement("i");

        icon.setAttribute("data-lucide", "message-square");

        const label = document.createElement("span");

        label.textContent = title;

        button.appendChild(icon);
        button.appendChild(label);

        button.addEventListener("click", function () {

            showToast(
                "Conversation history is a frontend demo. Start a new chat to continue."
            );

        });

        conversationList.prepend(button);

        conversationCount++;

        // Keep the latest five conversation titles visible.
        while (conversationList.children.length > 5) {
            conversationList.removeChild(
                conversationList.lastElementChild
            );
        }

        initializeIcons();

    }


    // SHOW TYPING INDICATOR
    function showTyping() {

        typingArea.classList.add("show");

        scrollToBottom();

    }


    // HIDE TYPING INDICATOR
    function hideTyping() {

        typingArea.classList.remove("show");

    }


    // SEND MESSAGE
    function sendMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage || isWaiting) {
            return;
        }

        if (cleanMessage.length > 1000) {
            showToast("Please keep your message under 1000 characters.");
            return;
        }


        // Create history entry when a new conversation starts.
        if (!conversationStarted) {

            conversationStarted = true;

            currentConversationTitle =
                cleanMessage.length > 30
                    ? cleanMessage.substring(0, 30) + "..."
                    : cleanMessage;

            addConversationToHistory(currentConversationTitle);

        }


        addMessage(cleanMessage, "user");

        messageInput.value = "";

        updateInputState();

        isWaiting = true;

        sendButton.disabled = true;

        showTyping();


        // Simulated AI response.
        setTimeout(function () {

            hideTyping();

            const response = generateResponse(cleanMessage);

            addMessage(response, "ai");

            isWaiting = false;

            sendButton.disabled = false;

            messageInput.focus();

            scrollToBottom();

        }, 1100 + Math.min(cleanMessage.length * 8, 900));

    }


    // UPDATE INPUT CHARACTER COUNT
    function updateInputState() {

        const length = messageInput.value.length;

        characterCount.textContent = length + " / 1000";

        sendButton.disabled = isWaiting || !messageInput.value.trim();

        messageInput.style.height = "auto";

        messageInput.style.height =
            Math.min(messageInput.scrollHeight, 110) + "px";

    }


    messageInput.addEventListener("input", updateInputState);


    // SEND BUTTON
    sendButton.addEventListener("click", function () {

        sendMessage(messageInput.value);

    });


    // ENTER TO SEND, SHIFT + ENTER FOR NEW LINE
    messageInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            sendMessage(messageInput.value);

        }

    });


    // QUICK PROMPTS
    document.querySelectorAll(".suggestion-card").forEach(function (button) {

        button.addEventListener("click", function () {

            const prompt = button.dataset.prompt;

            if (prompt) {
                sendMessage(prompt);
            }

        });

    });


    // CLEAR CURRENT CONVERSATION
    function clearCurrentConversation() {

        if (isWaiting) {
            showToast("Please wait for the current response to finish.");
            return;
        }

        const messageRows = messagesArea.querySelectorAll(".message-row");

        messageRows.forEach(function (row) {
            row.remove();
        });

        welcomeScreen.style.display = "block";

        conversationStarted = false;

        currentConversationTitle = "New conversation";

        messageInput.value = "";

        updateInputState();

        hideTyping();

        scrollToBottom();

        showToast("New conversation started.");

    }


    // NEW CHAT BUTTONS
    newChatButton.addEventListener("click", clearCurrentConversation);

    sidebarNewChat.addEventListener("click", clearCurrentConversation);

    chatOptionsButton.addEventListener("click", clearCurrentConversation);


    // CLEAR HISTORY BUTTON
    clearHistoryButton.addEventListener("click", function () {

        if (isWaiting) {
            showToast("Please wait for the current response to finish.");
            return;
        }

        conversationList.innerHTML = "";

        clearCurrentConversation();

        showToast("Conversation history cleared.");

    });


    // NOTIFICATION BUTTON
    document.getElementById("notificationButton").addEventListener(
        "click",
        function () {

            showToast("You are all caught up!");

        }
    );


    // INITIAL STATE
    updateInputState();

    initializeIcons();

});
