<footer class="site-footer">
    <div class="footer-container">
        <div class="footer-section">
            <h4>Footer Menu</h4>
            <ul>
                <li><a href="/pages/about.php">About Us</a></li>
                <li><a href="/pages/admissions.php">Admissions</a></li>
                <li><a href="/pages/programs.php">Majors & Programs</a></li>
                <li><a href="/pages/contact.php">Contact Us</a></li>
            </ul>
        </div>
        <div class="footer-section">
            <h4>Resources</h4>
            <ul>
                <li><a href="#">Academic Calendar</a></li>
                <li><a href="#">Diversity, Equity & Inclusion</a></li>
                <li><a href="#">Student Right to Know</a></li>
                <li><a href="#">Campus Policies</a></li>
            </ul>
        </div>
        <div class="footer-section">
            <h4>Contact & Directory</h4>
            <ul>
                <li><a href="#">Campus Directory</a></li>
                <li><a href="#">Office Directory</a></li>
                <li><a href="#">ITS Service Desk</a></li>
                <li><a href="#">Title IX</a></li>
                <li><a href="#">Jobs & Careers</a></li>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        &copy; <?php echo date("Y"); ?> University Portal. All rights reserved.
    </div>
</footer>
<style>
    .site-footer { background: #333; color: #fff; padding: 40px 20px; margin-top: 50px; }
    .footer-container { display: flex; justify-content: space-around; }
    .footer-section h4 { border-bottom: 2px solid #555; padding-bottom: 10px; }
    .footer-section ul { list-style: none; padding: 0; }
    .footer-section ul li a { color: #ccc; text-decoration: none; }
    .footer-bottom { text-align: center; margin-top: 20px; font-size: 0.9em; }
</style>
