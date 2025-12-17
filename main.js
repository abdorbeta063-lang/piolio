
// عناصر نموذج التواصل
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const charCount = document.getElementById('charCount');
const editBtn = document.getElementById('editBtn');
const deleteBtn = document.getElementById('deleteBtn');
const messagePreview = document.getElementById('messagePreview');
const previewName = document.getElementById('previewName');
const previewEmail = document.getElementById('previewEmail');
const previewMessage = document.getElementById('previewMessage');

let messageSubmitted = false;

// تحديث عدد الأحرف
messageInput.addEventListener('input', function () {
    charCount.textContent = this.value.length;
});

// معالجة إرسال النموذج
contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('يرجى ملء جميع الحقول');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        alert('يرجى إدخال بريد إلكتروني صحيح');
        return;
    }

    // عرض معاينة الرسالة
    previewName.textContent = nameInput.value;
    previewEmail.textContent = emailInput.value;
    previewMessage.textContent = messageInput.value;

    messagePreview.style.display = 'block';
    messageSubmitted = true;

    // تعطيل الحقول بعد الإرسال
    nameInput.disabled = true;
    emailInput.disabled = true;
    messageInput.disabled = true;

    // تفعيل زر التعديل
    editBtn.disabled = false;

    alert('تم إرسال رسالتك بنجاح! يمكنك معاينتها أدناه.');
});

// زر التعديل
editBtn.addEventListener('click', function () {
    if (!messageSubmitted) return;

    nameInput.disabled = false;
    emailInput.disabled = false;
    messageInput.disabled = false;

    messagePreview.style.display = 'none';
    editBtn.disabled = true;
    messageInput.focus();

    alert('يمكنك الآن تعديل رسالتك');
});

// زر الحذف
deleteBtn.addEventListener('click', function () {
    if (!messageSubmitted && messageInput.value.trim() === '') {
        alert('لا توجد رسالة لحذفها');
        return;
    }

    const confirmDelete = confirm('هل أنت متأكد من حذف الرسالة؟');
    if (confirmDelete) {
        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';
        charCount.textContent = '0';

        nameInput.disabled = false;
        emailInput.disabled = false;
        messageInput.disabled = false;

        messagePreview.style.display = 'none';
        editBtn.disabled = true;
        messageSubmitted = false;

        alert('تم حذف الرسالة بنجاح');
    }
});

// تهيئة عدد الأحرف عند التحميل
charCount.textContent = messageInput.value.length;

// تنعيم التمرير للروابط الداخلية
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // حساب موضع التمرير مع تعويض الهيدر
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
