document.addEventListener('DOMContentLoaded', () => {
 
    // وظيفة قائمة التنقل (Mobile Menu Toggle)
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    //  وظائف نظام الحجز (Booking System & LocalStorage
    const bookingModal = document.getElementById('booking-modal');
    const openBtns = document.querySelectorAll('.open-booking-modal'); 
    const closeBookingBtn = document.getElementById('close-booking-modal');
    const form = document.getElementById('booking-form');
    const successAlert = document.getElementById('success-alert');
    const courseSelect = document.getElementById('course-select');

    // وظيفة فتح الـ Modal
    openBtns.forEach(btn => {
        btn.onclick = function() {
            if (bookingModal) {
                bookingModal.style.display = 'block';
                successAlert.classList.add('success-hidden'); 
                form.reset();

                // اختيار الدورة تلقائياً من زر "احجز الآن"
                const selectedCourse = btn.getAttribute('data-course');
                if (selectedCourse && courseSelect) {
                    courseSelect.value = selectedCourse;
                } else if (courseSelect) {
                    // للتأكد من اختيار الخيار الافتراضي إذا لم يكن هناك تحديد
                    courseSelect.value = '';
                }
                
                // إغلاق قائمة الموبايل عند فتح النموذج
                mainNav.classList.remove('active');
            }
        }
    });

    // وظيفة إغلاق الـ Modal
    if (closeBookingBtn) {
        closeBookingBtn.onclick = function() {
            bookingModal.style.display = 'none';
        }
    }
    
    // إغلاق عند الضغط خارج الـ Modal
    window.addEventListener('click', (event) => {
        if (event.target == bookingModal) {
            bookingModal.style.display = 'none';
        }
    });

    // معالجة إرسال النموذج وحفظه في LocalStorage
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); 

            const newBooking = {
                id: Date.now(),
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                // يتم حفظ نص الدورة المختارة
                course: courseSelect ? courseSelect.options[courseSelect.selectedIndex].text : 'لم يتم تحديد دورة',
                date: new Date().toLocaleString()
            };

            // حفظ الحجز
            const bookings = JSON.parse(localStorage.getItem('shaifra_bookings')) || [];
            bookings.push(newBooking);
            localStorage.setItem('shaifra_bookings', JSON.stringify(bookings));

            // إظهار تنبيه النجاح وإعادة تعيين النموذج
            successAlert.classList.remove('success-hidden');
            form.reset();

       
            // إغلاق Modal بعد ثانية
            setTimeout(() => {
                bookingModal.style.display = 'none';
                successAlert.classList.add('success-hidden');
            }, 1000);
        });
    }

    // 3. وظيفة عرض الأعمال (Image Modal)
    const modalImg = document.getElementById('full-image');
    const captionText = document.getElementById('caption');
    const portfolioItems = document.querySelectorAll('.portfolio-item');  
    const closeImageBtn = document.getElementById('close-image-modal'); 

    // لفتح الـ Modal
    portfolioItems.forEach(item => {
        item.onclick = function() {
            if(imageModal) {
                imageModal.style.display = "flex"; 
                modalImg.src = this.src;
                captionText.innerHTML = this.alt;
                mainNav.classList.remove('active'); // إغلاق قائمة الموبايل
            }
        }
    });

    // لغلق الـ Modal
    if (closeImageBtn) {
        closeImageBtn.onclick = function() {
            imageModal.style.display = "none";
        }
    }
    
    // إغلاق عند الضغط خارج الـ Modal
    window.addEventListener('click', (event) => {
        if (event.target == imageModal) {
            imageModal.style.display = "none";
        }
    });

    // معالجة نموذج التواصل (Contact Form)

    const contactForm = document.getElementById('contact-form');
    const contactAlert = document.getElementById('contact-success-alert');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            
            contactAlert.classList.remove('success-hidden');
            contactForm.reset(); 

            setTimeout(() => {
                contactAlert.classList.add('success-hidden');
            }, 1000);
        });
    }
});
