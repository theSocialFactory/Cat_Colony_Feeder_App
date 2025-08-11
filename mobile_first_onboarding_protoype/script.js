let currentStep = 1;

function showStep(step) {
    document.querySelectorAll('.onboarding-screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(`step${step}`).classList.add('active');
}

function nextStep() {
    if (currentStep < 5) {
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
}

function startApp() {
    alert("Welcome! The full app will launch here.");
}
