const footer = `
<footer style="padding:30px 0 20px;">

    <!-- FOOTER TOP -->
    <section style="max-width: 1200px; margin: 0 auto; text-align: center; padding: 0 20px;">

        <!-- Logo Section -->
        <div style="margin-bottom: 30px;">
            <h2 style="color: white; margin: 0; font-weight: 700; font-size: 32px;">Compass Housing Society</h2>
        </div>

        <!-- Navigation Links -->
        <div style="display: flex; justify-content: center; gap: 40px; margin-bottom: 30px; flex-wrap: wrap;">
            <a href="home.html" style="text-decoration: none; font-size: 18px; color: white; transition: opacity 0.3s;">Home</a>
            <a href="aboutus.html" style="text-decoration: none; font-size: 18px; color: white; transition: opacity 0.3s;">About</a>
            <a href="services.html" style="text-decoration: none; font-size: 18px; color: white; transition: opacity 0.3s;">Services</a>
            <a href="contactus.html" style="text-decoration: none; font-size: 18px; color: white; transition: opacity 0.3s;">Contact</a>
            <a href="blog1.html" style="text-decoration: none; font-size: 18px; color: white; transition: opacity 0.3s;">Blog</a>
        </div>

      

    </section>

    <!-- FOOTER BOTTOM -->
    <section style="max-width: 1200px; margin: 0 auto; padding: 20px; border-top: 1px solid rgba(255,255,255,0.3); text-align: center; color: white; font-size: 18px;">

        <div style="display: flex; justify-content: center; gap: 30px; flex-wrap: wrap; margin-bottom: 15px;">
            <span style="color: white;">© 2026 Compass Housing Society</span>
            <span style="color: white;">+91 98765 43210</span>
            <span style="color: white;">Hyderabad, India – 500084</span>
        </div>

    </section>

</footer>
`

document.getElementById("side-footer").innerHTML = footer;

