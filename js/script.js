document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Fungsi untuk mengatur nama tamu saat halaman dimuat
    function setGuestName() {
        const guestNameSpan = document.getElementById('guest-name');
        // Meminta input nama dari pengguna
        const name = prompt("Please enter your name:", "Guest");
        // Jika nama tidak kosong, tampilkan. Jika tidak, gunakan 'Guest'.
        if (name) {
            guestNameSpan.textContent = name;
        }
    }

    // Panggil fungsi sapaan selamat datang
    setGuestName();

    // 2. Validasi Form, Menampilkan Hasil, dan Kontrol Modal
    const messageForm = document.getElementById('message-form');
    const formResultArea = document.getElementById('form-result');
    
    // Elemen-elemen Modal
    const successModal = document.getElementById('success-modal');
    const errorModal = document.getElementById('error-modal');
    const closeButtons = document.querySelectorAll('.close-button');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    // Fungsi untuk menampilkan modal
    function showModal(modal) {
        modal.classList.add('show-modal');
    }

    // Fungsi untuk menyembunyikan modal
    function hideModal(modal) {
        modal.classList.remove('show-modal');
    }

    // Tambahkan event listener untuk tombol close pada setiap modal
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            hideModal(button.closest('.modal-overlay'));
        });
    });

    // Tambahkan event listener untuk menutup modal saat mengklik area overlay
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) {
                hideModal(overlay);
            }
        });
    });

    messageForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Mengambil nilai dari setiap input
        const name = document.getElementById('name').value;
        const birthdate = document.getElementById('birthdate').value;
        const genderElement = document.querySelector('input[name="gender"]:checked');
        const message = document.getElementById('message').value;

        // Validasi: periksa apakah semua field sudah diisi
        if (name.trim() === '' || birthdate.trim() === '' || !genderElement || message.trim() === '') {
            showModal(errorModal); // Tampilkan pop-up error
            formResultArea.innerHTML = ''; // Kosongkan hasil sebelumnya jika ada
            return; 
        }
        
        const gender = genderElement.value;

        // Mendapatkan waktu saat ini
        const currentTime = new Date().toLocaleString('id-ID', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
        
        // Menampilkan hasil submit di area yang ditentukan
        const resultHTML = `
            <h3>Your Message Details</h3>
            <p><strong>Current Time:</strong><br> ${currentTime}</p>
            <p><strong>Nama:</strong><br> ${name}</p>
            <p><strong>Tanggal Lahir:</strong><br> ${birthdate}</p>
            <p><strong>Jenis Kelamin:</strong><br> ${gender}</p>
            <p><strong>Pesan:</strong><br> ${message}</p>
        `;

        formResultArea.innerHTML = resultHTML;
        messageForm.reset(); // Mengosongkan form setelah submit
        showModal(successModal); // Tampilkan pop-up sukses
    });

    // 3. Efek "active" pada navigasi saat scroll (scrollspy)
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let current = 'home'; // Default to home
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            // Cek href tanpa '#'
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // 4. Animasi fade-in untuk section saat terlihat di layar
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Muncul saat 10% section terlihat
    });

    sections.forEach(section => {
        observer.observe(section);
    });

});

