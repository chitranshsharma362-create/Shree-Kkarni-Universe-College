const form = document.getElementById("admissionForm");
const steps = document.querySelectorAll(".form-step");
const progressSteps = document.querySelectorAll(".progress-step");
const nextButtons = document.querySelectorAll(".next-btn");
const backButtons = document.querySelectorAll(".back-btn");
const selectedProgramme = document.getElementById("selectedProgramme");

let currentStep = 0;

function updateForm() {
    steps.forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
    });

    progressSteps.forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
        step.classList.toggle("completed", index < currentStep);
    });

    if (selectedProgramme) {
        const programme = form.elements["programme"].value;
        selectedProgramme.textContent = programme || "Not Selected";
    }

    window.scrollTo({
        top: document.querySelector(".admission-section").offsetTop - 30,
        behavior: "smooth"
    });
}

function validateStep() {
    const fields = steps[currentStep].querySelectorAll("input, select, textarea");

    for (const field of fields) {
        if (!field.checkValidity()) {
            field.reportValidity();
            field.focus();
            return false;
        }
    }

    return true;
}

nextButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (!validateStep()) return;

        if (currentStep < steps.length - 1) {
            currentStep++;
            updateForm();
        }
    });
});

backButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep--;
            updateForm();
        }
    });
});

form.elements["programme"].addEventListener("change", () => {
    selectedProgramme.textContent = form.elements["programme"].value || "Not Selected";
});

form.addEventListener("submit", event => {
    event.preventDefault();

    if (!validateStep()) return;

    const formData = new FormData(form);

    const applicationData = {};

    formData.forEach((value, key) => {
        if (value instanceof File) {
            applicationData[key] = value.name;
        } else {
            applicationData[key] = value;
        }
    });

    console.log("Admission Application:", applicationData);

    alert("Your application form is ready. Backend connection is required for final submission.");
});

updateForm();