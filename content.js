console.log("Study Mode Loaded");

function hideDistractions() {
    // Hide recommendation shelves in search results
document.querySelectorAll("ytd-shelf-renderer").forEach(item => {
    item.style.display = "none";
});

// Hide "People also search for"
document.querySelectorAll("ytd-horizontal-card-list-renderer").forEach(item => {
    item.style.display = "none";
});
    // Hide recommendation shelves in search results
document.querySelectorAll("ytd-shelf-renderer").forEach(item => {
    item.style.display = "none";
});

// Hide "People also search for"
document.querySelectorAll("ytd-horizontal-card-list-renderer").forEach(item => {
    item.style.display = "none";
});

    // Redirect Shorts
    if (window.location.pathname.startsWith("/shorts/")) {
        window.location.replace("https://www.youtube.com/");
        return;
    }

    // Hide homepage feed
    document.querySelectorAll("ytd-rich-grid-renderer")
        .forEach(el => el.remove());

    // Hide Shorts shelves
    document.querySelectorAll("ytd-rich-section-renderer")
        .forEach(el => el.remove());

    // Hide recommended videos sidebar
    document.querySelectorAll("#secondary")
        .forEach(el => el.remove());

    // Hide comments
    document.querySelectorAll("#comments")
        .forEach(el => el.remove());

    // Hide end-screen recommendations
    document.querySelectorAll(".ytp-endscreen-content")
        .forEach(el => el.remove());

    // Hide notification bell
    document.querySelectorAll("#notification-button")
        .forEach(el => el.remove());

    // Hide trending/explore links
    document.querySelectorAll("ytd-guide-entry-renderer")
        .forEach(el => {
            const text = el.innerText.toLowerCase();
            if (
                text.includes("shorts") ||
                text.includes("trending") ||
                text.includes("explore")
            ) {
                el.remove();
            }
        });
}

setInterval(hideDistractions, 500);