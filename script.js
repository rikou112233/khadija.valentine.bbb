function checkCode() {
    let code = document.getElementById("code").value;

    if (code === "19112025") {
        window.location.href = "love.html";
    } else {
        document.getElementById("error").innerText = "❌8alet 3aweeed ekteb ya 5raaaaaa!";
    }
}

// قلوب متحركة
function createHearts() {
    const heart = document.createElement("div");
    heart.className = "hearts";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHearts, 500);