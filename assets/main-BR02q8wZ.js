import "./modulepreload-polyfill-B5Qt9EMX.js"; /* empty css                      */ /* empty css                 */
let t = 0;
const l = 3;
let r;
const h = 7e3;
document.addEventListener("DOMContentLoaded", () => {
    y(), m()
});

function y() {
    document.querySelectorAll(".carousel-slide");
    const e = document.querySelectorAll(".carousel-video");
    e[0] && e[0].play().catch(o => console.log("Autoplay prevented:", o)), e.forEach((o, n) => {
        n > 0 && o.load()
    })
}

function u(e) {
    f();
    const o = document.querySelectorAll(".carousel-slide"),
        n = document.querySelectorAll(".carousel-video"),
        c = document.querySelectorAll(".pagination-dot");
    o.length && (o[t].classList.remove("active"), c[t].classList.remove("active"), n[t] && n[t].pause(), t = e, o[t].classList.add("active"), c[t].classList.add("active"), n[t] && (n[t].currentTime = 0, n[t].play().catch(s => console.log("Autoplay prevented:", s))), setTimeout(() => {
        m()
    }, 3e3))
}

function v() {
    const e = (t + 1) % l;
    u(e)
}

function p() {
    const e = (t - 1 + l) % l;
    u(e)
}

function m() {
    f(), r = setInterval(() => {
        const e = (t + 1) % l,
            o = document.querySelectorAll(".carousel-slide"),
            n = document.querySelectorAll(".carousel-video"),
            c = document.querySelectorAll(".pagination-dot");
        o.length && (o[t].classList.remove("active"), c[t].classList.remove("active"), n[t] && n[t].pause(), t = e, o[t].classList.add("active"), c[t].classList.add("active"), n[t] && (n[t].currentTime = 0, n[t].play().catch(s => console.log("Autoplay prevented:", s))))
    }, h)
}

function f() {
    r && clearInterval(r)
}
document.addEventListener("keydown", e => {
    e.key === "ArrowLeft" ? p() : e.key === "ArrowRight" && v()
});
document.addEventListener("visibilitychange", () => {
    if (document.hidden) f(), document.querySelectorAll(".carousel-video").forEach(e => {
        e.pause()
    });
    else {
        m();
        const e = document.querySelectorAll(".carousel-video")[t];
        e && e.play().catch(o => console.log("Autoplay prevented:", o))
    }
});
window.prevSlide = p;
window.nextSlide = v;
window.goToSlide = u;
window.scrollToProducts = function (e) {
    const o = document.getElementById("products");
    o && o.scrollIntoView({
        behavior: "smooth"
    }), console.log(`Navigating to product: ${e}`)
};
window.learnMore = function (e) {
    console.log(`Learning more about: ${e}`);
    const o = document.getElementById("products");
    o && o.scrollIntoView({
        behavior: "smooth"
    })
};
let d = 0,
    a = 0;
const i = document.querySelector(".carousel-container");
i && (i.addEventListener("touchstart", e => {
    d = e.changedTouches[0].screenX
}, {
    passive: !0
}), i.addEventListener("touchend", e => {
    a = e.changedTouches[0].screenX, S()
}, {
    passive: !0
}));

function S() {
    a < d - 50 && v(), a > d + 50 && p()
}