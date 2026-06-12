/* ==========================================================================
   DOM Content Loaded Event Listener
   Ensures the HTML structure is fully parsed before running JavaScript logic.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Select the DOM elements we want to interact with
    const getStartedBtn = document.querySelector('#hero button');
    const heroSection = document.querySelector('#hero');

    // 2. Add an event listener for user interaction
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            handleButtonClick(getStartedBtn, heroSection);
        });
    }
});

/**
 * Handles the "Get Started" button click event.
 * Simulates an asynchronous action (like fetching data) and updates the UI.
 * * @param {HTMLElement} button - The button element that was clicked.
 * @param {HTMLElement} container - The hero section containing the text elements.
 */
function handleButtonClick(button, container) {
    // Prevent multiple clicks while process is running
    if (button.disabled) return;
    
    // Change UI state to "Loading..."
    button.disabled = true;
    button.innerText = 'Loading...';
    button.style.backgroundColor = '#64748b'; // Temporary neutral slate gray
    
    // Simulate a 1.5-second background task (e.g., loading new project components)
    setTimeout(() => {
        // Change UI state to "Success"
        button.innerText = 'Let\'s Go! 🎉';
        button.style.backgroundColor = '#10b981'; // Emerald green success color
        
        // Dynamically inject a temporary confirmation message if it doesn't exist yet
        let confirmationMessage = container.querySelector('.success-msg');
        if (!confirmationMessage) {
            confirmationMessage = document.createElement('p');
            confirmationMessage.className = 'success-msg';
            confirmationMessage.innerText = 'Project workspace successfully initialized.';
            confirmationMessage.style.color = '#10b981';
            confirmationMessage.style.marginTop = '1rem';
            confirmationMessage.style.fontWeight = '500';
            
            container.appendChild(confirmationMessage);
        }
        
    }, 1500);
}