document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.querySelector('.toggle-button');

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            const isPressed = toggleButton.getAttribute('aria-pressed') === 'true';
            toggleButton.setAttribute('aria-pressed', !isPressed);
        });
    }
});
