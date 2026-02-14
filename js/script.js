/* 
  Artisan Weld - Main Scripts
  
  This file handles all the interactive parts of the website.
  1. Mobile Menu: Toggles the navigation on small screens.
  2. Testimonials: Autoslides the customer reviews.
  3. Lightbox: Shows a bigger image when you click a product.
  4. Contact Form: Checks if you filled out the form correctly.
*/

document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. Mobile Navigation Toggle
    // =========================================
    // We get the button and the menu links from the HTML
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    // If the button exists (it's hidden on desktop), adding a click listener
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // Check if the menu is currently visible (flex) or hidden (none)
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none'; // Hide it
            } else {
                navLinks.style.display = 'flex'; // Show it

                // Styling for the mobile menu dropdown
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px'; // Height of the header
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '2rem';
                navLinks.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                navLinks.style.zIndex = '999'; // Ensure it's on top of everything
            }
        });
    }

    // =========================================
    // 2. Testimonial Carousel (Auto-Slider)
    // =========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');

    // Only run this if there are slides on the page
    if (slides.length > 0) {
        let currentSlide = 0;

        // Helper function: Show slide at specific index, hide others
        function showSlide(index) {
            // 1. Remove 'active' class from all slides and dots
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // 2. Add 'active' class to the target slide and dot
            slides[index].classList.add('active');
            dots[index].classList.add('active');

            // 3. Update our tracker
            currentSlide = index;
        }

        // Allow clicking the dots to change slides
        // We attach this function to the window so HTML onclick="currentSlide(1)" works
        window.currentSlide = (n) => {
            // n is 1, 2, 3 in HTML, but arrays start at 0, so we subtract 1
            showSlide(n - 1);
        };

        // Automatic Timer: Change slide every 5000ms (5 seconds)
        setInterval(() => {
            // Calculate the next slide index. The % operator loops it back to 0.
            let next = (currentSlide + 1) % slides.length;
            showSlide(next);
        }, 5000);
    }

    // =========================================
    // 3. Lightbox Gallery (Image Popup)
    // =========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const triggers = document.querySelectorAll('.lightbox-trigger'); // All images with this class
    const triggerBtns = document.querySelectorAll('.lightbox-trigger-btn');
    const closeBtn = document.querySelector('.close-lightbox');

    if (lightbox && triggers.length > 0) {
        // Loop through every image that should trigger the lightbox
        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault(); // Stop default link behavior

                // Get the high-res image URL from 'data-full' attribute, or fallback to src
                const src = trigger.getAttribute('data-full') || trigger.src;

                if (src) {
                    lightboxImg.src = src;         // Set the popup image source
                    lightbox.style.display = 'flex'; // Show the popup
                    document.body.style.overflow = 'hidden'; // Stop background scrolling
                }
            });
        });
        triggerBtns.forEach(triggerBtn => {
            triggerBtn.addEventListener('click', (e) => {
                e.preventDefault();

                // Find the image in the same container (sibling or parent relationship)
                // In HTML structure: .product-image-container > img.lightbox-trigger + .product-overlay > button
                const container = triggerBtn.closest('.product-image-container');
                const img = container.querySelector('.lightbox-trigger');

                if (img) {
                    const src = img.getAttribute('data-full') || img.src;
                    if (src) {
                        lightboxImg.src = src;
                        lightbox.style.display = 'flex';
                        document.body.style.overflow = 'hidden';
                    }
                }
            });
        });
        // Function to close the lightbox
        const closeLightbox = () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        };

        // Close when clicking the "X" button
        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

        // Close when clicking the dark background outside the image
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        // Close when pressing the 'Escape' key on keyboard
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.style.display === 'flex') closeLightbox();
        });
    }

    // =========================================
    // 4. Contact Form Validation
    // =========================================
    const contactForm = document.getElementById('contactForm');
    const formError = document.getElementById('formError');
    const successResult = document.getElementById('success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // 1. Stop the form from actually sending to a server (since we don't have one)
            e.preventDefault();

            // 2. Get values from the inputs
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const details = document.getElementById('details').value.trim();

            let errors = [];

            // 3. Check for empty fields
            if (name === '') errors.push("Name is required.");
            if (email === '' || !email.includes('@')) errors.push("Valid email is required.");
            if (details === '') errors.push("Project details are required.");

            // 4. Show errors or Show success
            if (errors.length > 0) {
                // Show error message
                formError.style.display = 'block';
                formError.innerHTML = errors.join('<br>');
                successResult.style.display = 'none';
            } else {
                // Success!
                formError.style.display = 'none';
                successResult.style.display = 'block';
                contactForm.reset(); // Clear the form

                // Hide success message after 5 seconds to be clean
                setTimeout(() => {
                    successResult.style.display = 'none';
                }, 5000);
            }
        });
    }

    console.log("Artisan Weld scripts loaded successfully.");
});
