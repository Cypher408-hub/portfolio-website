// 1. Select the button
const toggleBtn = document.getElementById('theme-toggle');

// 2. Check Local Storage for saved preference
const savedTheme = localStorage.getItem('theme');

// 3. Set the DEFAULT theme to DARK MODE
if (savedTheme === 'light') {
    // If the user previously saved 'light', apply light mode (i.e., do nothing)
    document.body.classList.remove('dark-mode'); 
    toggleBtn.textContent = '🌙'; // Set icon to Moon
} else {
    // If savedTheme is null (first-time visitor) OR 'dark', apply dark mode.
    document.body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️'; // Set icon to Sun
}


// 4. Listen for the click event (The rest of the toggle logic remains the same)
toggleBtn.addEventListener('click', () => {
    
    document.body.classList.toggle('dark-mode');

    let theme = 'light';
    if (document.body.classList.contains('dark-mode')) {
        theme = 'dark';
        toggleBtn.textContent = '☀️';
    } else {
        toggleBtn.textContent = '🌙';
    }

    // Save the new preference to Local Storage
    localStorage.setItem('theme', theme);
});