/**
 * CLAUDE AI CHATBOT FOR JOURNAL WEBSITE
 * Version: 1.0
 * Upload file ini ke: /public_html/public/chatbot.js
 * Lalu load di OJS Page Footer dengan: <script src="/public/chatbot.js"></script>
 */

(function() {
    'use strict';
    
    // Prevent duplicate initialization
    if (window.claudeBotInitialized) {
        console.log('[CHATBOT] Already initialized');
        return;
    }
    window.claudeBotInitialized = true;
    
    console.log('[CHATBOT] Initializing...');
    
    // Wait for DOM ready
    function init() {
        if (!document.body) {
            setTimeout(init, 100);
            return;
        }
        
        // Create chatbot HTML
        var chatbotHTML = '\
        <div id="claude-chatbot-container" style="position:fixed;bottom:20px;right:20px;z-index:2147483647;font-family:\'Lato\',sans-serif;">\
            <div class="claude-float-button" onclick="window.claudeToggleChat()" style="width:60px;height:60px;background:linear-gradient(135deg, #d4af37 0%, #fbbf24 100%);border-radius:50%;box-shadow:0 4px 20px rgba(212,175,55,0.6);border:3px solid #fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:28px;transition:transform 0.3s;position:fixed;bottom:20px;right:20px;z-index:2147483647;">\
                💬\
            </div>\
            <div class="claude-chat-window" id="claude-chat-window" style="position:fixed;bottom:90px;right:20px;width:380px;max-width:calc(100vw - 40px);height:500px;max-height:calc(100vh - 120px);background:#ffffff;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,0.3);display:none;flex-direction:column;overflow:hidden;z-index:2147483647;">\
                <div style="background:linear-gradient(135deg, #1e6292 0%, #2c7ab5 100%);color:#ffffff;padding:15px 20px;display:flex;justify-content:space-between;align-items:center;">\
                    <h3 style="margin:0;font-size:1.1rem;font-weight:700;color:#ffffff;">AI Assistant</h3>\
                    <button onclick="window.claudeToggleChat()" style="background:none;border:none;color:#ffffff;font-size:24px;cursor:pointer;width:30px;height:30px;padding:0;line-height:1;">×</button>\
                </div>\
                <div id="claude-messages" style="flex:1;overflow-y:auto;padding:20px;background:#f8fafc;">\
                    <div style="display:flex;gap:10px;margin-bottom:15px;">\
                        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg, #d4af37, #fbbf24);display:flex;align-items:center;justify-content:center;font-weight:700;color:#000;flex-shrink:0;">AI</div>\
                        <div style="padding:12px 16px;border-radius:12px;background:#ffffff;box-shadow:0 2px 5px rgba(0,0,0,0.05);max-width:70%;font-size:0.95rem;line-height:1.5;">Halo! Saya AI Assistant untuk Journal of Biomedical Sciences and Health. Ada yang bisa saya bantu?</div>\
                    </div>\
                </div>\
                <div style="padding:15px;background:#ffffff;border-top:1px solid #e5e7eb;display:flex;gap:10px;">\
                    <input type="text" id="claude-input" placeholder="Ketik pesan Anda..." style="flex:1;padding:12px 15px;border:2px solid #e5e7eb;border-radius:8px;font-size:0.95rem;outline:none;" onkeypress="if(event.key===\'Enter\')window.claudeSendMessage()">\
                    <button onclick="window.claudeSendMessage()" style="padding:12px 20px;background:linear-gradient(135deg, #d4af37, #fbbf24);color:#0f172a;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.95rem;">Kirim</button>\
                </div>\
            </div>\
        </div>\
        ';
        
        // Insert chatbot into page
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
        console.log('[CHATBOT] HTML injected successfully');
        
        // Add hover effect via CSS
        var style = document.createElement('style');
        style.textContent = '\
            .claude-float-button:hover { transform: scale(1.1) !important; }\
            @media (max-width: 768px) {\
                .claude-float-button { width: 50px !important; height: 50px !important; font-size: 24px !important; }\
                .claude-chat-window { width: calc(100vw - 20px) !important; height: calc(100vh - 100px) !important; right: 10px !important; bottom: 70px !important; }\
            }\
        ';
        document.head.appendChild(style);
    }
    
    // Toggle chat window
    window.claudeToggleChat = function() {
        var win = document.getElementById('claude-chat-window');
        var btn = document.querySelector('.claude-float-button');
        
        if (!win || !btn) return;
        
        if (win.style.display === 'none' || !win.style.display) {
            win.style.display = 'flex';
            btn.style.display = 'none';
            var input = document.getElementById('claude-input');
            if (input) input.focus();
        } else {
            win.style.display = 'none';
            btn.style.display = 'flex';
        }
    };
    
    // Send message
    window.claudeSendMessage = function() {
        var input = document.getElementById('claude-input');
        var messages = document.getElementById('claude-messages');
        
        if (!input || !messages) return;
        
        var message = input.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        input.value = '';
        
        // Get AI response
        setTimeout(function() {
            var response = getAIResponse(message);
            addMessage(response, 'bot');
        }, 500);
    };
    
    // Add message to chat
    function addMessage(text, sender) {
        var messages = document.getElementById('claude-messages');
        if (!messages) return;
        
        var isBot = sender === 'bot';
        var bgColor = isBot ? '#ffffff' : '#1e6292';
        var textColor = isBot ? '#1f2937' : '#ffffff';
        var avatarBg = isBot ? 'linear-gradient(135deg, #d4af37, #fbbf24)' : '#1e6292';
        var avatarText = isBot ? 'AI' : 'U';
        var flexDir = isBot ? 'row' : 'row-reverse';
        
        var messageHTML = '\
        <div style="display:flex;gap:10px;margin-bottom:15px;flex-direction:' + flexDir + ';">\
            <div style="width:36px;height:36px;border-radius:50%;background:' + avatarBg + ';display:flex;align-items:center;justify-content:center;font-weight:700;color:' + (isBot ? '#000' : '#fff') + ';flex-shrink:0;">' + avatarText + '</div>\
            <div style="padding:12px 16px;border-radius:12px;background:' + bgColor + ';color:' + textColor + ';' + (isBot ? 'box-shadow:0 2px 5px rgba(0,0,0,0.05);' : '') + 'max-width:70%;font-size:0.95rem;line-height:1.5;">' + escapeHTML(text) + '</div>\
        </div>\
        ';
        
        messages.insertAdjacentHTML('beforeend', messageHTML);
        messages.scrollTop = messages.scrollHeight;
    }
    
    // Escape HTML to prevent XSS
    function escapeHTML(str) {
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
    
    // Get AI response based on message
    function getAIResponse(message) {
        var lowerMessage = message.toLowerCase();
        
        // FAQ responses
        if (lowerMessage.includes('submit') || lowerMessage.includes('kirim artikel') || lowerMessage.includes('kirim naskah')) {
            return 'Untuk submit artikel, silakan klik tombol "SUBMIT NASKAH SEKARANG" di sidebar atau kunjungi halaman Author Guidelines. Jika belum punya akun, silakan daftar terlebih dahulu.';
        }
        
        if (lowerMessage.includes('template') || lowerMessage.includes('format artikel')) {
            return 'Template artikel dapat didownload melalui sidebar kanan. Pastikan artikel Anda mengikuti format yang telah ditentukan sebelum submit.';
        }
        
        if (lowerMessage.includes('biaya') || lowerMessage.includes('fee') || lowerMessage.includes('bayar')) {
            return 'Untuk informasi biaya publikasi (Author Fee), silakan kunjungi menu "Author Fee" di sidebar. Kami juga menyediakan informasi lengkap tentang kebijakan Open Access.';
        }
        
        if (lowerMessage.includes('review') || lowerMessage.includes('proses review') || lowerMessage.includes('berapa lama')) {
            return 'Proses review biasanya memakan waktu 2-4 minggu. Anda dapat melihat status manuscript di dashboard setelah login. Tim editorial akan mengirimkan notifikasi melalui email.';
        }
        
        if (lowerMessage.includes('contact') || lowerMessage.includes('kontak') || lowerMessage.includes('email') || lowerMessage.includes('hubungi')) {
            return 'Anda dapat menghubungi kami melalui halaman Contact atau email ke: yudha@unkaha.ac.id. Kami akan merespon dalam 1-2 hari kerja.';
        }
        
        if (lowerMessage.includes('scope') || lowerMessage.includes('topik') || lowerMessage.includes('bidang')) {
            return 'JBSH menerima artikel dalam bidang: Biomedical sciences, Pharmacology, Traditional herbs, Biology, Genetics, Molecular biology, Bioinformatics, Immunology, Anatomy, Physiology, dan Tropical infection.';
        }
        
        if (lowerMessage.includes('indexing') || lowerMessage.includes('terindeks')) {
            return 'JBSH terindeks di Google Scholar dan database lainnya. Informasi lengkap indexing dapat dilihat di sidebar kanan.';
        }
        
        if (lowerMessage.includes('halo') || lowerMessage.includes('hai') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return 'Halo! Selamat datang di Journal of Biomedical Sciences and Health. Ada yang bisa saya bantu?';
        }
        
        if (lowerMessage.includes('terima kasih') || lowerMessage.includes('thanks') || lowerMessage.includes('makasih')) {
            return 'Sama-sama! Jangan ragu untuk bertanya lagi jika ada yang kurang jelas.';
        }
        
        // Default response
        return 'Terima kasih atas pertanyaan Anda! Untuk informasi lebih detail, silakan jelajahi menu di sidebar atau hubungi tim editorial kami di yudha@unkaha.ac.id. Ada yang bisa saya bantu lagi?';
    }
    
    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    console.log('[CHATBOT] Script loaded successfully');
})();
