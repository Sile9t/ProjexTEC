window.onload = () => {
    const scrollUpBtn = document.getElementById('scroll-up-btn');

    scrollUpBtn.addEventListener('click', (event) => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

        scrollUpBtn.classList.remove("show");
    });

    window.addEventListener('scroll', (e) => {
        if (window.scrollY > 1000) { 
            scrollUpBtn.classList.add("show");
        } else if (scrollUpBtn.classList.contains("show")) {
            scrollUpBtn.classList.remove("show");
        }
    });
}
