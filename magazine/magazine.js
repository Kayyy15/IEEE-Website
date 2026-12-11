document.addEventListener("DOMContentLoaded", () => {
    const yearButtons = document.querySelectorAll(".year-btn");
    const subtitle = document.getElementById("editionSubtitle");
    const sidebar = document.getElementById("yearSidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const toggleIcon = document.getElementById("toggleIcon");
    const magazineViewer = document.getElementById("magazineViewer");

    // Correct URLs mapped to the correct years
    const editions = {
        "2025": { 
            title: "2025–26 Edition", 
            iframeSrc: "https://heyzine.com/flip-book/189c99ddff.html" 
        },
        "2024": { 
            title: "2024 Edition", 
            iframeSrc: "https://heyzine.com/flip-book/5d223b1a27.html" 
        }
    };

    let currentEdition = "2025";

    // Sidebar Toggle
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
            const collapsed = sidebar.classList.contains("collapsed");
            if (toggleIcon) toggleIcon.className = collapsed ? "fa-solid fa-chevron-right" : "fa-solid fa-chevron-left";
        });
    }

    // Edition Switching Logic
    yearButtons.forEach(button => {
        button.addEventListener("click", () => {
            const editionKey = button.dataset.edition;
            if (editionKey === currentEdition) return;

            currentEdition = editionKey;
            
            // Update subtitle
            if (subtitle) subtitle.textContent = editions[editionKey].title;

            // Update active class
            yearButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.edition === editionKey));

            // Swap the Iframe source to load the correct edition
            if (magazineViewer) {
                magazineViewer.src = editions[editionKey].iframeSrc;
            }
            
            // Auto-close sidebar on mobile when an edition is selected
            if (window.innerWidth <= 900 && sidebar && !sidebar.classList.contains("collapsed")) {
                sidebar.classList.add("collapsed");
                if (toggleIcon) toggleIcon.className = "fa-solid fa-chevron-right";
            }
        });
    });
});