document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.getElementById("navMenu");
document.getElementById("menuToggle").addEventListener("click", function() {
    link.addEventListener("click", () => {
        if (menu.classList.remove("show")){
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

const form = document.getElementById("enquiryForm");
const successAlert = document.getElementById("formSucess");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }
    successAlert.style.display = "block";
    form.reset();
    successAlert.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
});