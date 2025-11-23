

const box = document.getElementById('coverImageContainer');
const light = document.getElementById('neonLight');
document.getElementById('forgotPasswordBtn').onclick = () => {
  overlay.style.display = 'flex';
};

document.getElementById('closeOverlay').onclick = () => {
  overlay.style.display = 'none';
};

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

const speed = .15; // higher = faster follow

box.addEventListener('mousemove', e => {
    const rect = box.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    light.style.opacity = 1;
});

box.addEventListener('mouseleave', () => {
    light.style.opacity = 0;
});

function animate() {
    currentX += (mouseX - currentX) * speed;
    currentY += (mouseY - currentY) * speed;

    light.style.left = `${currentX}px`;
    light.style.top = `${currentY}px`;

    requestAnimationFrame(animate);
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const loginMailId = document.getElementById("loginMailId");
        const loginPassword = document.getElementById("loginPassword");

        function markError(input) {
            input.classList.add("input-error");
            setTimeout(() => input.classList.remove("input-error"), 600);
        }

        const email = loginMailId.value.trim();
        const password = loginPassword.value.trim();

        // Reset borders
        loginMailId.style.border = "1px solid rgba(255, 255, 255, 0.088)";
        loginPassword.style.border = "1px solid rgba(255, 255, 255, 0.088)";

        if (!email && !password) {
            markError(loginMailId);
            markError(loginPassword);
            return;
        }
        if (!email) {
            markError(loginMailId);
            return;
        }
        if (!password) {
            markError(loginPassword);
            return;
        }

        console.log("✅ Form valid");



        form.querySelector("#submitBtn").innerText = "Submitting...";
        form.querySelector("#submitBtn").disabled = true;

        setTimeout(() => {
            console.log("Form submitted:", { loginMailId, loginPassword });

            alert(`Welcome back, ${loginMailId.value.trim()}!`);

            form.reset();
            form.querySelector("#submitBtn").innerText = "Submit";
            form.querySelector("#submitBtn").disabled = false;
        }, 1500);
    });

    animate();

});