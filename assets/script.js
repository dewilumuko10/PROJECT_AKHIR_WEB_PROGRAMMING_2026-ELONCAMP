/* =========================================================
   SCRIPT.JS - ELONCAMP OUTDOOR RENTAL
   Features: Scroll Animations, Toast Notif, Form Validation
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. DYNAMIC NAVBAR SCROLL EFFECT
    const nav = document.querySelector("nav");
    if (nav) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                nav.classList.add("nav-scrolled");
            } else {
                nav.classList.remove("nav-scrolled");
            }
        });
    }

    // 2. SMOOTH SCROLLING UNTUK ANCHOR LINKS (Menu Beranda, Sewa, Tentang)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 3. INTERSECTION OBSERVER (Animasi elemen muncul saat di-scroll)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');
                observer.unobserve(entry.target); // Animasi hanya berjalan 1x
            }
        });
    }, observerOptions);

    // Terapkan animasi ke kartu produk dan judul section
    const hiddenElements = document.querySelectorAll('.card, .section-title, .hero-content');
    hiddenElements.forEach((el) => {
        el.classList.add('hidden-animate');
        observer.observe(el);
    });

    // 4. GLOBAL FILE UPLOAD VALIDATION (Mencegah file > 5MB di client-side)
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const maxSize = 5 * 1024 * 1024; // 5MB dalam Bytes
            if (this.files && this.files[0]) {
                if (this.files[0].size > maxSize) {
                    showToast('⚠️ Ukuran file maksimal 5MB!', 'error');
                    this.value = ''; // Kosongkan input file
                    
                    // Reset preview jika ada
                    const previewImg = document.getElementById('img' + this.name.substring(0,3)); // Asumsi penamaan ID
                    if (previewImg) previewImg.src = '';
                }
            }
        });
    });

});

// 5. TOAST NOTIFICATION SYSTEM
// Fungsi ini bisa dipanggil dari mana saja di script kamu dengan format: showToast('Pesan', 'success'/'error')
function showToast(message, type = 'success') {
    // Buat container toast jika belum ada
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    // Buat elemen toast
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    
    // Icon berdasarkan tipe
    const icon = type === 'success' ? '✅' : '⚠️';
    toast.innerHTML = `<span class="toast-icon">${icon}</span> <span class="toast-msg">${message}</span>`;

    // Masukkan ke container
    toastContainer.appendChild(toast);

    // Animasi masuk (sedikit delay agar transisi terlihat)
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Hilangkan setelah 3.5 detik
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300); // Tunggu animasi selesai sebelum dihapus dari DOM
    }, 3500);
}

// 6. SCROLL SPY (Highlight Menu Navigasi Otomatis)
    const sections = document.querySelectorAll("main[id], footer[id]");
    const navLinks = document.querySelectorAll("nav ul li a");
    
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Jika posisi scroll sudah melewati bagian atas section
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current) && current !== "") {
                link.classList.add("active");
            }
        });
    });

    // 7. TOMBOL BACK TO TOP
    const backToTopBtn = document.createElement("button");
    backToTopBtn.innerHTML = "↑";
    backToTopBtn.id = "back-to-top";
    document.body.appendChild(backToTopBtn);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 8. EFEK RIPPLE PADA TOMBOL (Klik Estetik)
    const buttons = document.querySelectorAll(".btn-action, .btn-auth, .btn-submit");
    buttons.forEach(button => {
        button.addEventListener("click", function (e) {
            // Posisi klik relative terhadap tombol
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement("span");
            ripple.classList.add("ripple-effect");
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            // Hapus elemen ripple setelah animasi selesai
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 9. EFEK PARALLAX PADA HERO SECTION (Gambar Utama)
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            let scrollPosition = window.pageYOffset;
            // Mengubah posisi background sedikit ke bawah berdasarkan arah scroll
            // Angka 0.4 mengatur seberapa lambat gambar bergerak dibanding scroll (semakin kecil, semakin lambat)
            heroSection.style.backgroundPositionY = (scrollPosition * 0.4) + 'px';
        });
    }

    // 10. EFEK GAMBAR ZOOM HALUS DI KARTU PRODUK (Hover)
    const cardImages = document.querySelectorAll('.card-img');
    cardImages.forEach(img => {
        // Karena gambarnya mungkin diatur via background-image atau <img>, kita atur transisinya
        img.style.transition = "transform 0.5s ease";
        
        img.parentElement.addEventListener('mouseenter', () => {
            img.style.transform = "scale(1.05)"; // Membesar sedikit saat disentuh kursor
        });
        
        img.parentElement.addEventListener('mouseleave', () => {
            img.style.transform = "scale(1)"; // Kembali normal
        });
    });