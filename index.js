const form = document.querySelector('.contact-form');

form.addEventListener('submit', async (e) => {
    e.preventDefault(); // بيمنع الـ refresh
    
    const formData = new FormData(form);
    
    const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    });

    if (response.ok) {
        alert('شكراً لرسالتك! هرد عليكي في أقرب وقت.');
        form.reset(); // بيمسح البيانات من الفورم بعد الإرسال
    } else {
        alert('حصل مشكلة، حاولي مرة تانية.');
    }
});


const menuIcon = document.getElementById('menu-icon');
const navList = document.getElementById('nav-list');

menuIcon.addEventListener('click', () => {
    navList.classList.toggle('show'); // بيضيف أو يشيل كلاس show اللي بيظهر القائمة
});