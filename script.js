let x = 0, y = 0;
let dx = 2; // سرعة الحركة أفقياً
let dy = 2; // سرعة الحركة رأسياً

// 1. حركة الصورة المتحركة (Bounce)
function bounce() {
    const img = document.getElementById('bouncing-image');
    if (!img) return;

    // تأكد أن الصورة لها position لتتحرك
    img.style.position = 'fixed';

    const move = () => {
        // حساب الحدود بناءً على حجم الشاشة وصورة الـ Bounce
        const maxX = window.innerWidth - img.clientWidth;
        const maxY = window.innerHeight - img.clientHeight;

        x += dx; 
        y += dy;

        // الارتداد عند الحواف
        if (x >= maxX || x <= 0) dx *= -1;
        if (y >= maxY || y <= 0) dy *= -1;

        // تحديث مكان الصورة
        img.style.left = x + 'px';
        img.style.top = y + 'px';

        requestAnimationFrame(move);
    };
    requestAnimationFrame(move);
}

// 2. دالة النقر على القلب (تظهر الرسالة والصور الجانبية)
function handleHeartClick() {
    const msg = document.getElementById('msg');
    const imgLeft = document.getElementById('image-left');
    const imgRight = document.getElementById('image-right');

    if (msg) msg.style.display = 'block';
    if (imgLeft) imgLeft.classList.add('show');
    if (imgRight) imgRight.classList.add('show');
}

// 3. دالة إغلاق الرسالة (التي يستدعيها زرار "Love U ❤️")
// ملاحظة: أضفت هذه الدالة لأن زر الإغلاق في الـ HTML الخاص بك يحاول إخفاء العناصر يدوياً
function closeMessage() {
    const msg = document.getElementById('msg');
    const imgLeft = document.getElementById('image-left');
    const imgRight = document.getElementById('image-right');

    if (msg) msg.style.display = 'none';
    if (imgLeft) imgLeft.classList.remove('show');
    if (imgRight) imgRight.classList.remove('show');
}

// 4. توليد القلوب الطائرة
function createHeart() {
    const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    heart.setAttribute("viewBox", "0 0 512 512");
    heart.style.position = "fixed";
    heart.style.top = "-50px"; // تبدأ من فوق الشاشة
    heart.style.zIndex = "1000";
    heart.style.pointerEvents = "none";
    
    // إضافة كلاس للانميشن (يجب أن يكون موجود في الـ CSS)
    heart.style.transition = "transform 6s linear"; 
    
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("fill", "#ff2e7e");
    path.setAttribute("d", "M471.7 73.1c-54.5-46.4-136-38.3-186.4 13.7L256 116.7l-29.3-29.9C176.3 34.8 94.8 26.7 40.3 73.1-18.3 123.3-13 214.8 43 270.6l193 199.8c10 10.3 26 10.3 36 0l193-199.8c56-55.8 61.3-147.3 6.7-197.5z");
    
    heart.appendChild(path);
    
    // إعدادات عشوائية للقلب
    heart.style.left = Math.random() * 100 + "vw";
    const size = (15 + Math.random() * 20) + "px";
    heart.style.width = size;
    heart.style.height = size;
    
    // إضافة الأنميشن برمجياً في حال لم يكن موجوداً في CSS
    heart.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: 4000 + Math.random() * 3000,
        easing: 'linear'
    });

    document.body.appendChild(heart);
    
    // حذف القلب بعد انتهاء الأنميشن لتوفير الذاكرة
    setTimeout(() => heart.remove(), 7000);
}

// تشغيل الحركة عند تحميل الصفحة
window.addEventListener('load', () => {
    bounce();
    setInterval(createHeart, 300);
});