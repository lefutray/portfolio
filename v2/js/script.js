document.addEventListener('DOMContentLoaded', () => {
    // Time and Weather Simulation
    function updateStatus() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });

        // Simulated weather (could be real API later)
        const temp = "22.5";

        const statusElement = document.getElementById('weather-time');
        if (statusElement) {
            statusElement.textContent = `${temp}°C • ${timeString}`;
        }
    }

    setInterval(updateStatus, 1000);
    updateStatus();

    // Eye movement logic for the logo
    const eyes = document.querySelectorAll('.eye-left, .eye-right');

    document.addEventListener('mousemove', (e) => {
        eyes.forEach(eye => {
            const rect = eye.getBoundingClientRect();
            const x = (rect.left) + (rect.width / 2);
            const y = (rect.top) + (rect.height / 2);

            const rad = Math.atan2(e.pageX - x, e.pageY - y);
            const rot = (rad * (180 / Math.PI) * -1) + 180;

            eye.style.transform = `rotate(${rot}deg) translate(2px)`;
            // translate moves the pupil within the eye
        });
    });
});
