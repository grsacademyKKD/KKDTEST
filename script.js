// 1. Smooth Scroll Reveal (삼성 사이트 스타일의 부드러운 등장)
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    
    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);

// 2. Sticky Header Effect
window.addEventListener("scroll", function() {
    const header = document.querySelector("#header");
    header.classList.toggle("sticky", window.scrollY > 0);
});

// 3. Mobile Menu Toggle (기능 구현을 위한 로직)
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    // 모바일에서는 간단한 alert이나 메뉴 펼침 로직을 추가할 수 있습니다.
    alert("메뉴 기능은 실제 구현 시 오버레이 형태로 표시됩니다.");
});

// 4. Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 페이지 로드 시 초기 실행
window.onload = reveal;