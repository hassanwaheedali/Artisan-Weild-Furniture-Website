# Artisan Weld - Custom Metal Furniture Website

## Project Overview

I built this simple HTML/CSS/JS project for my friend about "Artisan Weld," a small business specializing in industrial-style metal furniture. The site showcases products (Tables, Shelving, Lighting), highlights the artisan's philosophy, and provides a contact form for inquiries.

Built using **Vanilla HTML5, CSS3, and JavaScript** with no external frameworks or libraries, strictly adhering to clean code principles and semantic structure.

## File Structure

- `index.html`: The home page featuring a hero section, featured products preview, and navigation.
- `products.html`: A gallery of all products categorized by type (Tables, Shelving, Lighting), with Lightbox functionality.
- `about.html`: Detail page about the artisan's philosophy and core values.
- `contact.html`: A contact form with client-side validation.
- `css/style.css`: The central stylesheet handling all visual design, layout (Flexbox/Grid), and responsiveness.
- `js/script.js`: Handles interactive elements like form validation, dark mode toggling, and the lightbox gallery.
- `assets/`: Directory for images (backgrounds, product photos).

## Design Decisions

### Color Palette

The design uses a strictly defined color palette to convey a premium, industrial aesthetic:

- **Background**: `#F5F5F5` (Alabaster) - Provides a clean, modern canvas.
- **Text**: `#333333` (Charcoal) - Ensuring high readability.
- **Primary Accent**: `#4A6274` (Steel Blue) - Used for primary buttons and borders, reflecting the "cool" tone of metal.
- **Highlight**: `#C25E3B` (Rust Orange) - Used sparingly for Call-to-Action buttons to draw attention to key conversions.

### Typography

A system font stack (`PlayFair Display`, `Inter`, `sans-serif`) was chosen for performance and native feel, ensuring the site looks great on all devices without loading heavy external font files.

### Layout & Responsiveness

- **Flexbox & Grid**: Used extensively for layout management. The product grid typically uses a 3-column layout on desktop.
- **Mobile-First**: The base styles are optimized for mobile. A media query at `768px` handles the transition to desktop layouts (expanding grids, adjusting navigation).

## Key Features

### 1. Mobile Menu

The website is responsive. On smaller screens, the menu collapses into a "hamburger" icon. Clicking this icon runs a simple JavaScript function `mobileBtn.addEventListener` which toggles the `navLinks` display between `flex` (shown) and `none` (hidden).

### 2. Lightbox Gallery

On the Products page, clicking small product images opens a larger version in a popup overlay (Lightbox). This is done using JavaScript:

- We listen for clicks on images with class `.lightbox-trigger`.
- We get the high-res image URL from the `data-full` attribute.
- We set that URL to the hidden `lightbox-img` and change the display to `flex`.

### 3. Contact Form Validation

The contact form disables default submission and runs a JavaScript check:

- It checks if Name, Email, and Details are empty.
- If they are, it shows an error message.
- If they are valid, it shows a "Success" message to simulate sending an email.
- This ensures users don't submit empty forms.
