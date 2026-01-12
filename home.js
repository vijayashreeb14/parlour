document.addEventListener('DOMContentLoaded', () => {

    /* Preloader */
    const preloader = document.querySelector('.preloader');

    // Simulate loading time for fluidity
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('hide');
            document.body.classList.remove('loading');
        }
    }, 1500);

    /* Navbar Glass Effect on Scroll */
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* Simple Parallax for Images */
    const parallaxImages = document.querySelectorAll('.philo-img, .hero-bg');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        parallaxImages.forEach(img => {
            const speed = img.classList.contains('hero-bg') ? 0.4 : 0.1;
            img.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    /* Reveal Elements on Scroll */
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');

            // Toggle body scroll
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* Success Sound Function */
    function playSuccessSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

            // First note (Gentle chime)
            const osc1 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            gain1.gain.setValueAtTime(0, audioCtx.currentTime);
            gain1.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);
            gain1.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);

            // Second note (Higher follow-up)
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.15); // E5
            gain2.gain.setValueAtTime(0, audioCtx.currentTime + 0.15);
            gain2.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.2);
            gain2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);

            osc1.start(audioCtx.currentTime);
            osc1.stop(audioCtx.currentTime + 0.3);
            osc2.start(audioCtx.currentTime + 0.15);
            osc2.stop(audioCtx.currentTime + 0.5);
        } catch (e) {
            console.log("Audio not supported or blocked");
        }
    }

    // Modal Logic with Booking System
    const modal = document.getElementById('serviceModal');

    if (modal) {
        const modalClose = modal.querySelector('.modal-close');
        const modalTitle = modal.querySelector('.modal-title');
        const modalPrice = modal.querySelector('.modal-price');
        const modalDuration = modal.querySelector('.modal-duration');
        const modalDesc = modal.querySelector('.modal-desc');
        const modalStats = modal.querySelector('.modal-stats');
        const modalBookBtn = modal.querySelector('.modal-book-btn');

        // Helper to get category/gender from URL
        const getGender = () => {
            const path = window.location.pathname.toLowerCase();
            if (path.includes('men.html')) return 'Men';
            if (path.includes('women.html')) return 'Women';
            if (path.includes('kids.html')) return 'Kids';
            return 'General';
        };

        // Get or initialize bookings from localStorage
        function getBookings() {
            return JSON.parse(localStorage.getItem('beautySpotBookings') || '[]');
        }

        function saveBooking(booking) {
            const bookings = getBookings();
            bookings.push(booking);
            localStorage.setItem('beautySpotBookings', JSON.stringify(bookings));
        }

        function getBookingCount(serviceName) {
            const bookings = getBookings();
            return bookings.filter(b => b.serviceName === serviceName).length;
        }

        // Add click listener to all service cards
        const serviceCards = document.querySelectorAll('.service-card');

        serviceCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();

                const title = card.getAttribute('data-name') || card.querySelector('.card-title').textContent;
                const desc = card.getAttribute('data-desc') || "Experience our signature ritual designed to restore balance and enhance your natural beauty.";
                const price = card.getAttribute('data-price') || "₹--";
                const duration = card.getAttribute('data-duration') || "60 min";

                // Get genuine booking count
                const bookedCount = getBookingCount(title);
                const displayCount = bookedCount + Math.floor(Math.random() * 5) + 3; // Add base number for active appearance

                modalTitle.textContent = title;
                modalPrice.textContent = price;
                modalDuration.textContent = duration;
                modalDesc.textContent = desc;
                if (modalStats) modalStats.textContent = `Booked by ${displayCount} members`;

                // Store current service data for booking
                modal.dataset.serviceName = title;
                modal.dataset.servicePrice = price;
                modal.dataset.serviceDuration = duration;

                modal.classList.add('active');
                document.body.classList.add('modal-open');
            });
        });

        // Handle booking button click - Open booking form
        if (modalBookBtn) {
            modalBookBtn.addEventListener('click', (e) => {
                e.preventDefault();

                // Close service modal
                modal.classList.remove('active');

                // Open booking form modal
                const bookingFormModal = document.getElementById('bookingFormModal');
                const bookingServiceName = document.getElementById('bookingServiceName');

                if (bookingFormModal && bookingServiceName) {
                    bookingServiceName.textContent = modal.dataset.serviceName;
                    bookingFormModal.classList.add('active');
                }
            });
        }

        // Handle booking form submission
        const bookingForm = document.getElementById('bookingForm');
        const bookingFormModal = document.getElementById('bookingFormModal');

        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const userName = document.getElementById('customerName').value.trim();
                const userPhone = document.getElementById('customerPhone').value.trim();
                const bookingDate = document.getElementById('appointmentDate').value;
                const bookingTime = document.getElementById('appointmentTime').value;

                // Validation Logic
                let errorMsg = "";
                if (!userName) errorMsg = "Full Name is required.";
                else if (!userPhone) errorMsg = "Phone Number is required.";
                else if (!bookingDate) errorMsg = "Please select a Date.";
                else if (!bookingTime) errorMsg = "Please select a Time.";

                // Date sanity check
                const selectedDate = new Date(bookingDate);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (selectedDate < today) errorMsg = "Past dates are not allowed.";

                if (errorMsg) {
                    let errDisplay = document.getElementById('bookingError');
                    if (!errDisplay) {
                        errDisplay = document.createElement('div');
                        errDisplay.id = 'bookingError';
                        errDisplay.style.color = '#ff4d4d';
                        errDisplay.style.marginTop = '15px';
                        errDisplay.style.textAlign = 'center';
                        errDisplay.style.fontSize = '0.9rem';
                        errDisplay.style.fontWeight = '500';
                        bookingForm.appendChild(errDisplay);
                    }
                    errDisplay.textContent = `❌ ${errorMsg}`;
                    return;
                }

                // Show Payment Method Choice Screen
                const modalContent = bookingForm.parentElement;
                const serviceName = modal.dataset.serviceName;
                const price = modal.dataset.servicePrice;

                modalContent.innerHTML = `
                    <button class="booking-form-close">&times;</button>
                    <span class="modal-eyebrow">Select Payment Method</span>
                    <h2 class="modal-title">Payment Choice</h2>
                    <p style="margin-bottom: 30px; opacity: 0.8;">How would you like to pay for <strong>${serviceName}</strong>?</p>
                    
                    <div class="payment-selection" style="grid-template-columns: 1fr; gap: 20px;">
                        <div class="payment-method" data-choice="cash" style="text-align: left; display: flex; align-items: center; gap: 20px; padding: 25px;">
                            <span style="font-size: 2rem;">💵</span>
                            <div>
                                <strong style="display: block; font-size: 1.1rem;">Offline Payment</strong>
                                <span style="font-size: 0.85rem; opacity: 0.6;">Pay after your service</span>
                            </div>
                        </div>
                        <div class="payment-method" data-choice="online" style="text-align: left; display: flex; align-items: center; gap: 20px; padding: 25px;">
                            <span style="font-size: 2rem;">💳</span>
                            <div>
                                <strong style="display: block; font-size: 1.1rem;">Online Payment</strong>
                                <span style="font-size: 0.85rem; opacity: 0.6;">UPI, Credit or Debit Card</span>
                            </div>
                        </div>
                    </div>

                    <div class="payment-footer" style="margin-top: 40px;">
                        <div>
                            <span class="total-label">Total Amount</span>
                            <div class="total-amount">${price}</div>
                        </div>
                    </div>
                `;

                // Add listeners for choice
                const closeBtn = modalContent.querySelector('.booking-form-close');
                closeBtn.onclick = () => {
                    bookingFormModal.classList.remove('active');
                    document.body.classList.remove('modal-open');
                    location.reload();
                };

                const cashChoice = modalContent.querySelector('[data-choice="cash"]');
                const onlineChoice = modalContent.querySelector('[data-choice="online"]');

                // CASH CHOICE FLOW
                cashChoice.onclick = () => {
                    const booking = {
                        serviceName: modal.dataset.serviceName,
                        price: modal.dataset.servicePrice,
                        duration: modal.dataset.serviceDuration,
                        userName: userName,
                        userPhone: userPhone,
                        bookingDate: bookingDate,
                        bookingTime: bookingTime,
                        gender: getGender(),
                        timestamp: new Date().toISOString(),
                        status: 'Confirmed (Offline)'
                    };
                    saveBooking(booking);
                    showFinalSuccess(modalContent, booking);
                };

                // ONLINE CHOICE FLOW
                onlineChoice.onclick = () => {
                    showOnlinePaymentScreen(modalContent, userName, userPhone, bookingDate, bookingTime);
                };
            });
        }

        function showOnlinePaymentScreen(modalContent, userName, userPhone, bookingDate, bookingTime) {
            const serviceName = modal.dataset.serviceName;
            const price = modal.dataset.servicePrice;

            modalContent.innerHTML = `
                <button class="booking-form-close">&times;</button>
                <span class="modal-eyebrow">Step 2 of 2</span>
                <h2 class="modal-title">Secure Payment</h2>
                <p style="margin-bottom: 20px;">Paying for: <strong>${serviceName}</strong></p>
                
                <div class="payment-selection">
                    <div class="payment-method active" data-method="upi">
                        <span style="display:block; font-size: 1.2rem; margin-bottom: 5px;">📱</span>
                        UPI
                    </div>
                    <div class="payment-method" data-method="card">
                        <span style="display:block; font-size: 1.2rem; margin-bottom: 5px;">💳</span>
                        Card
                    </div>
                </div>

                <div id="upiScreen" class="payment-details active" style="text-align: center; padding: 10px 0;">
                    <p style="font-size: 0.9rem; opacity: 0.7; margin-bottom: 15px;">Scan QR or use UPI ID</p>
                    <div style="width: 150px; height: 150px; background: #eee; margin: 0 auto 15px; display: flex; align-items: center; justify-content: center; border-radius: 8px;">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BeautyspotParlour" alt="QR Code" style="width: 130px;">
                    </div>
                    <input type="text" placeholder="Enter UPI ID (e.g., name@okaxis)" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                </div>

                <div id="cardScreen" class="payment-details" style="display: none; text-align: left;">
                    <div class="form-group" style="margin-bottom: 15px;">
                        <label style="font-size: 0.7rem;">Card Number</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <div class="form-group" style="flex: 1;">
                            <label style="font-size: 0.7rem;">Expiry</label>
                            <input type="text" placeholder="MM/YY" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label style="font-size: 0.7rem;">CVV</label>
                            <input type="password" placeholder="***" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                        </div>
                    </div>
                </div>

                <div class="payment-footer">
                    <div>
                        <span class="total-label">Total Amount</span>
                        <div class="total-amount">${price}</div>
                    </div>
                    <button id="finalPayBtn" class="modal-book-btn">Pay Now</button>
                </div>
            `;

            // Payment method toggle logic
            const upiBtn = modalContent.querySelector('[data-method="upi"]');
            const cardBtn = modalContent.querySelector('[data-method="card"]');
            const upiScreen = modalContent.querySelector('#upiScreen');
            const cardScreen = modalContent.querySelector('#cardScreen');

            upiBtn.onclick = () => {
                upiBtn.classList.add('active');
                cardBtn.classList.remove('active');
                upiScreen.style.display = 'block';
                cardScreen.style.display = 'none';
            };

            cardBtn.onclick = () => {
                cardBtn.classList.add('active');
                upiBtn.classList.remove('active');
                cardScreen.style.display = 'block';
                upiScreen.style.display = 'none';
            };

            const payBtn = modalContent.querySelector('#finalPayBtn');
            payBtn.onclick = () => {
                payBtn.textContent = 'Processing...';
                payBtn.disabled = true;

                setTimeout(() => {
                    const booking = {
                        serviceName: modal.dataset.serviceName,
                        price: modal.dataset.servicePrice,
                        duration: modal.dataset.serviceDuration,
                        userName: userName,
                        userPhone: userPhone,
                        bookingDate: bookingDate,
                        bookingTime: bookingTime,
                        gender: getGender(),
                        timestamp: new Date().toISOString(),
                        status: 'Paid & Confirmed'
                    };
                    saveBooking(booking);
                    showFinalSuccess(modalContent, booking);
                }, 2000);
            };
        }

        function showFinalSuccess(modalContent, booking) {
            const isPaid = booking.status.includes('Paid');

            // Play the unique sound
            playSuccessSound();

            modalContent.innerHTML = `
                <div style="text-align: center; padding: 40px 20px;">
                    <div style="width: 80px; height: 80px; background: #28a745; border-radius: 50%; margin: 0 auto 30px; display: flex; align-items: center; justify-content: center; animation: scaleUp 0.5s ease;">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <h2 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 20px; color: var(--color-text);">${isPaid ? 'Payment Successful!' : 'Booking Confirmed!'}</h2>
                    <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 20px; text-align: left;">
                        <p style="margin: 10px 0;"><strong>Service:</strong> ${booking.serviceName}</p>
                        <p style="margin: 10px 0;"><strong>Name:</strong> ${booking.userName}</p>
                        <p style="margin: 10px 0;"><strong>Date:</strong> ${booking.bookingDate}</p>
                        <p style="margin: 10px 0;"><strong>Time:</strong> ${booking.bookingTime}</p>
                        <p style="margin: 10px 0;"><strong>Status:</strong> ${booking.status}</p>
                    </div>
                    <p style="color: var(--color-text-light); font-size: 0.95rem;">Transaction ID: BS-${Math.floor(Math.random() * 1000000)}</p>
                    <p style="margin-top: 20px; font-weight: 500;">We'll see you soon at BeautySpot!</p>
                </div>
            `;

            setTimeout(() => {
                const bookingFormModal = document.getElementById('bookingFormModal');
                bookingFormModal.classList.remove('active');
                document.body.classList.remove('modal-open');
                location.reload();
            }, 4000);
        }

        // Global close listeners
        const closeModal = (m) => {
            m.classList.remove('active');
            document.body.classList.remove('modal-open');
        };

        if (modalClose) modalClose.addEventListener('click', () => closeModal(modal));

        const bookingFormClose = document.querySelector('.booking-form-close');
        if (bookingFormClose && bookingFormModal) {
            bookingFormClose.addEventListener('click', () => closeModal(bookingFormModal));
        }

        // Close on background click for both modals
        [modal, bookingFormModal].forEach(m => {
            if (m) {
                m.addEventListener('click', (e) => {
                    if (e.target === m) {
                        m.classList.remove('active');
                        document.body.classList.remove('modal-open');
                    }
                });
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
            if (e.key === 'Escape') {
                const bookingFormModal = document.getElementById('bookingFormModal');
                if (bookingFormModal && bookingFormModal.classList.contains('active')) {
                    bookingFormModal.classList.remove('active');
                    document.body.classList.remove('modal-open');
                    location.reload();
                }
            }
        });
    }

});
