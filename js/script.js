document.addEventListener('DOMContentLoaded', function() {
    const messageForm = document.getElementById('message-form');
    const formResultArea = document.getElementById('form-result');

    messageForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const birthdate = document.getElementById('birthdate').value;
        const genderElement = document.querySelector('input[name="gender"]:checked');
        const gender = genderElement ? genderElement.value : 'Tidak disebutkan'; // Default jika tidak dipilih
        const message = document.getElementById('message').value;

        const currentTime = new Date().toLocaleString('id-ID', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
        });
        
        const resultHTML = `
            <h3>Message Details</h3>
            <p><strong>Current Time:</strong> ${currentTime}</p>
            <p><strong>Nama:</strong> ${name}</p>
            <p><strong>Tanggal Lahir:</strong> ${birthdate}</p>
            <p><strong>Jenis Kelamin:</strong> ${gender}</p>
            <p><strong>Pesan:</strong> ${message}</p>
        `;

        formResultArea.innerHTML = resultHTML;
        messageForm.reset(); // Mengosongkan form setelah submit
    });

    // Optional: Menambahkan class 'active' ke navigasi saat di-scroll
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Adjust sensitivity
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Menandai 'Home' sebagai aktif saat pertama kali dimuat
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
});