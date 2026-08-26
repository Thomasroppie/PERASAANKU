function bukaSurat() {

    const opening = document.getElementById("opening");
    const main = document.getElementById("main");
    const music = document.getElementById("music");

    opening.style.opacity = "0";

    setTimeout(function() {

        opening.style.display = "none";

        main.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 600);

    // Mencoba memainkan musik setelah pengguna menekan tombol
    music.play().catch(function() {
        console.log("Musik perlu dimainkan secara manual.");
    });

}


// HATI BERTERBANGAN

function buatHati() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = "♡";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.getElementById("hearts")
        .appendChild(heart);

    setTimeout(function() {

        heart.remove();

    }, 8000);

}


// Membuat hati setiap beberapa detik

setInterval(buatHati, 1000);
