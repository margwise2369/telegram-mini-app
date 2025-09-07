// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're running inside Telegram Web App
    if (!window.Telegram || !window.Telegram.WebApp) {
        document.getElementById('user-info').textContent = 'This app should be opened inside Telegram!';
        return;
    }

    // Initialize Telegram Web App
    const webApp = window.Telegram.WebApp;
    webApp.ready(); // Notify Telegram the app is ready
    webApp.expand(); // Request to expand app to full height

    // Get user data
    const user = webApp.initDataUnsafe.user;
    if (user) {
        document.getElementById('user-info').textContent = 
            `Hello, ${user.first_name} ${user.last_name || ''}!`;
    } else {
        document.getElementById('user-info').textContent = 'Welcome to our Telegram Mini App!';
    }

    // Set up theme adaptation
    function applyTheme() {
        const themeParams = webApp.themeParams;
        document.body.style.backgroundColor = themeParams.bg_color || '#ffffff';
        document.body.style.color = themeParams.text_color || '#000000';
        
        // Apply theme to button
        const button = document.getElementById('action-button');
        button.style.backgroundColor = themeParams.button_color || '#3390ec';
        button.style.color = themeParams.button_text_color || '#ffffff';
    }

    // Apply theme initially
    applyTheme();

    // Listen for theme changes
    webApp.onEvent('themeChanged', applyTheme);

    // Set up action button
    document.getElementById('action-button').addEventListener('click', function() {
        // Show loading indicator
        webApp.showPopup({
            title: "Processing",
            message: "Your action is being processed...",
            buttons: [{type: "cancel", text: "OK"}]
        });

        // Simulate some processing
        setTimeout(() => {
            // Send data back to bot (optional)
            const resultData = {
                action: "button_clicked",
                timestamp: new Date().toISOString(),
                userId: user?.id
            };
            
            // Send data to bot
            webApp.sendData(JSON.stringify(resultData));
            
            // Show result to user
            document.getElementById('result').innerHTML = 
                `<p>Action completed! Data sent to bot.</p>`;
            
            // Trigger haptic feedback
            webApp.HapticFeedback.impactOccurred('medium');
        }, 1000);
    });
});
