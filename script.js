document.addEventListener("DOMContentLoaded", () => {
    // FAQ 展開收起
    const items = document.querySelectorAll(".faq_item");
    items.forEach(item => {
        const btn = item.querySelector(".toggle_btn");
        const content = item.querySelector(".faq_answer_wrapper");
        const icon = item.querySelector(".faq_icon");

        btn.addEventListener("click", () => {
            const isOpen = content.classList.contains("open");

            // 先關閉所有
            document.querySelectorAll(".faq_answer_wrapper").forEach(c => c.classList.remove("open"));
            document.querySelectorAll(".faq_icon").forEach(ic => ic.style.transform = "rotate(0deg)");

            if(!isOpen) {
                content.classList.add("open");
                icon.style.transform = "rotate(45deg)";
            }
        });
    });

    // 漢堡選單 & overlay
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile_menu");
    const overlay = document.querySelector(".overlay");

    if(hamburger && mobileMenu && overlay) {
        hamburger.addEventListener("click", () => {
            mobileMenu.classList.toggle("open");
            overlay.classList.toggle("active");
        });

    }
    if(overlay){
        overlay.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
            overlay.classList.remove("active");
        });
    }

    window.addEventListener("resize", () => {
        if(window.innerWidth > 960) {
            mobileMenu.classList.remove("open");
            overlay.classList.remove("active");
        }
    })

    const header = document.getElementById("mainHeader")
    window.addEventListener("scroll", () => {
        if(window.scrollY > 50) {
            header.classList.add("scrolled")
        }else {
            header.classList.remove("scrolled")
        }
    })

    // document.getElementById("goBtn").addEventListener("click", function () {
    //     const market = document.getElementById("market")
    //     const offset = 100

    //     const elementPosition = market.getBoundingClientRect().top;
    //     const offsetPosition = elementPosition + window.scrollY - offset
    //     window.scrollTo({
    //         top: offsetPosition,
    //         behavior: "smooth"
    //     })
    // })

    // 下雪特效
    const canvas = document.getElementById("snow")
    const ctx = canvas.getContext('2d')

    let width = window.innerWidth
    let height = window.innerHeight

    canvas.width = width;
    canvas.height = height;

    let snowflakes = []

    function createSnowflakes () {
        const count = 10
        for (let i = 0; i < count; i ++) {
            snowflakes.push({
                x:Math.random() * width,
                y:Math.random() * height,
                r:Math.random() * 2 + 1,
                d:Math.random() + 1
            })
        }
    }

    function drawSnowflakes() {
        ctx.clearRect(0, 0, width, height)
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
        ctx.beginPath()
        snowflakes.forEach(flake => {
            ctx.moveTo(flake.x, flake.y)
            ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
        })
        ctx.fill()
        moveSnowFlakes()
    }

    let angle = 0
    function moveSnowFlakes () {
        angle += 0.01
        snowflakes.forEach(flake => {
            flake.y -= Math.pow(flake.d, 2) + 1
            flake.x += Math.sin(angle) * 1

            if(flake.y < -5 ) {
                flake.y = height + 5
                flake.x = Math.random() * width
            }
        })
    }

    function animateSnow() {
        drawSnowflakes();
        requestAnimationFrame(animateSnow);
    }

    createSnowflakes();
    animateSnow();

    // 視窗縮放自適應
    window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    });
});
