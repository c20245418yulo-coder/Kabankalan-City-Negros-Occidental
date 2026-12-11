const toggle = document.querySelector("[data-theme-toggle]");
const contactForm = document.querySelector("[data-contact-form]");

function syncThemeToggle() {
	if (!(toggle instanceof HTMLButtonElement)) return;

	const isDark = document.documentElement.classList.contains("dark");
	toggle.setAttribute("aria-pressed", String(isDark));
	toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

syncThemeToggle();

if (toggle instanceof HTMLButtonElement) {
	toggle.addEventListener("click", () => {
		const isDark = document.documentElement.classList.toggle("dark");
		localStorage.setItem("kabankalan-theme", isDark ? "dark" : "light");
		syncThemeToggle();
	});
}

if (contactForm instanceof HTMLFormElement) {
	contactForm.addEventListener("submit", (event) => {
		event.preventDefault();
		const status = contactForm.querySelector("[data-contact-status]");
		if (status) {
			status.textContent =
				"No message was sent: connect a form delivery service to enable submissions.";
		}
	});
}
