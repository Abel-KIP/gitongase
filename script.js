now i want it production ready what about changing everything to his email . list threm// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const body = document.body;

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    body.style.overflow = 'auto';
}));

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        body.style.overflow = 'auto';
    }
});

// Smooth scrolling for navigation links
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

// Modal functionality with mobile optimization
function openModal(type) {
    const modal = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    
    // Prevent body scroll on mobile
    document.body.style.overflow = 'hidden';
    
    let modalContent = '';
    
    switch(type) {
        case 'house-sell':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Sell Your House</h2>
                    <p class="modal-subtitle">List your property with us for quick sale</p>
                </div>
                <form class="modal-form" id="house-sell-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="housesell_name" placeholder="Mr. Samuel Njoroge" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="housesell_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="housesell_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Property Location</label>
<input type="text" class="form-input" name="housesell_location" placeholder="Kinoo, Kenya" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Property Type</label>
                            <select class="form-select" name="housesell_propertyType" required>
                                <option value="">Select type</option>
                                <option value="apartment">Apartment</option>
                                <option value="bungalow">Bungalow</option>
                                <option value="maisonette">Maisonette</option>
                                <option value="villa">Villa</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Bedrooms</label>
                            <input type="number" class="form-input" name="housesell_bedrooms" placeholder="4" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Asking Price (KES)</label>
                        <input type="number" class="form-input" name="housesell_price" placeholder="12000000" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Property Description</label>
                        <textarea class="form-textarea" name="housesell_description" placeholder="Beautiful 4-bedroom house with modern kitchen, spacious living room, garden, parking for 2 cars, in a quiet neighborhood..." required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Property Photos (select multiple files)</label>
                        <input type="file" class="form-input" id="housesell_photos_input" accept="image/*" multiple style="padding: 10px;">
                        <small style="color: #64748b; font-size: 0.8rem;">Upload photos of your property (exterior, interior, rooms)</small>
                        <div id="photo-preview" style="margin-top: 10px;"></div>
                    </div>
                    <button type="submit" class="form-submit">List My House</button>
                </form>
            `;
            break;

        case 'househelp-apply':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Apply for House Help Job</h2>
                    <p class="modal-subtitle">Join our network of professional house help providers</p>
                </div>
                <form class="modal-form" id="househelp-apply-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" name="househelpapply_name" placeholder="Mary Wanjiku" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="househelpapply_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="househelpapply_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Location (Kinoo Area)</label>
                        <input type="text" class="form-input" name="househelpapply_location" placeholder="e.g., Kinoo, Karen, Kikuyu" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Position Applied For</label>
                            <select class="form-select" name="househelpapply_position" required>
                                <option value="">Select position</option>
                                <option value="house-girl">House Girl</option>
                                <option value="house-boy">House Boy</option>
                                <option value="cook">Cook</option>
                                <option value="nanny">Nanny</option>
                                <option value="gardener">Gardener</option>
                                <option value="driver">Driver</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Years of Experience</label>
                            <input type="number" class="form-input" name="househelpapply_experience" placeholder="3" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Availability</label>
                        <select class="form-select" name="househelpapply_availability" required>
                            <option value="">Select availability</option>
                            <option value="immediate">Immediate</option>
                            <option value="1-week">Within 1 week</option>
                            <option value="2-weeks">Within 2 weeks</option>
                            <option value="1-month">Within 1 month</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Brief Description of Skills</label>
                        <textarea class="form-textarea" name="househelpapply_skills" placeholder="Describe your cooking skills, cleaning experience, childcare experience, etc." required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Upload CV/Resume (optional)</label>
                        <input type="file" class="form-input" name="househelpapply_cv" accept=".pdf,.doc,.docx">
                    </div>
                    <button type="submit" class="form-submit">Submit Application</button>
                </form>
            `;
            break;

        case 'househelp-request':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Request House Help</h2>
                    <p class="modal-subtitle">Find reliable house help for your home</p>
                </div>
                <form class="modal-form" id="househelp-request-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="househelprequest_name" placeholder="Mr. John Kamau" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="househelprequest_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="househelprequest_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Your Location</label>
<input type="text" class="form-input" name="househelprequest_location" placeholder="e.g., Kinoo, Karen" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Service Type</label>
                            <select class="form-select" name="househelprequest_serviceType" required>
                                <option value="">Select service</option>
                                <option value="full-time">Full-time House Help</option>
                                <option value="part-time">Part-time House Help</option>
                                <option value="live-in">Live-in House Help</option>
                                <option value="day-worker">Day Worker</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Preferred Start Date</label>
                            <input type="date" class="form-input" name="househelprequest_startdate" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Specific Requirements</label>
                        <textarea class="form-textarea" name="househelprequest_requirements" placeholder="Describe your specific requirements: cooking skills needed, languages, driving license, etc." required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Budget (KES per month)</label>
                        <input type="number" class="form-input" name="househelprequest_budget" placeholder="15000">
                    </div>
                    <button type="submit" class="form-submit">Submit Request</button>
                </form>
            `;
            break;

        case 'house-buy':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Buy a House</h2>
                    <p class="modal-subtitle">Let us help you find your dream home</p>
                </div>
                <form class="modal-form" id="house-buy-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="housebuy_name" placeholder="Mr. David Otieno" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="housebuy_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="housebuy_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Preferred Location</label>
<input type="text" class="form-input" name="housebuy_location" placeholder="e.g., Kinoo, Runda, Karen" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Budget Range (KES)</label>
                            <select class="form-select" name="housebuy_budget" required>
                                <option value="">Select budget</option>
                                <option value="5m-10m">5M - 10M</option>
                                <option value="10m-20m">10M - 20M</option>
                                <option value="20m-50m">20M - 50M</option>
                                <option value="50m-100m">50M - 100M</option>
                                <option value="100m+">100M+</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Bedrooms</label>
                            <select class="form-select" name="housebuy_bedrooms">
                                <option value="">Any</option>
                                <option value="1">1 Bedroom</option>
                                <option value="2">2 Bedrooms</option>
                                <option value="3">3 Bedrooms</option>
                                <option value="4">4 Bedrooms</option>
                                <option value="5+">5+ Bedrooms</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Specific Requirements</label>
                        <textarea class="form-textarea" name="housebuy_requirements" placeholder="Describe your ideal home: garden, parking, security, swimming pool, etc."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Timeline</label>
                        <select class="form-select" name="housebuy_timeline" required>
                            <option value="">Select timeline</option>
                            <option value="immediate">Immediate</option>
                            <option value="1-3months">1-3 months</option>
                            <option value="3-6months">3-6 months</option>
                            <option value="6months+">6+ months</option>
                        </select>
                    </div>
                    <button type="submit" class="form-submit">Search for Houses</button>
                </form>
            `;
            break;

        case 'land-sell':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Sell Your Land</h2>
                    <p class="modal-subtitle">Sell your land quickly with our expert assistance</p>
                </div>
                <form class="modal-form" id="land-sell-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="landsell_name" placeholder="Mr. Peter Njoroge" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="landsell_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="landsell_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Land Location</label>
                        <input type="text" class="form-input" name="landsell_location" placeholder="e.g., Juja, Ruiru, Athi River" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Land Size</label>
                            <input type="text" class="form-input" name="landsell_size" placeholder="e.g., 1/8 acre, 0.5 acre, 1 acre" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Title Status</label>
                            <select class="form-select" name="landsell_titlestatus" required>
                                <option value="">Select status</option>
                                <option value="freehold">Freehold Title</option>
                                <option value="leasehold">Leasehold Title</option>
                                <option value="allotment">Allotment Letter</option>
                                <option value="contract">Contract</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Asking Price (KES)</label>
                        <input type="number" class="form-input" name="landsell_price" placeholder="2000000" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Land Description</label>
                        <textarea class="form-textarea" name="landsell_description" placeholder="Describe the land: topography, access road, water, electricity, nearby developments..." required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Land Photos</label>
                        <input type="file" class="form-input" id="landsell_photos_input" accept="image/*" multiple style="padding: 10px;">
                        <div id="photo-preview" style="margin-top: 10px;"></div>
                    </div>
                    <button type="submit" class="form-submit">List My Land</button>
                </form>
            `;
            break;

        case 'land-buy':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Buy Land</h2>
                    <p class="modal-subtitle">Find the perfect plot for your dream project</p>
                </div>
                <form class="modal-form" id="land-buy-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="landbuy_name" placeholder="Mr. James Mwangi" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="landbuy_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="landbuy_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Preferred Location(s)</label>
                        <input type="text" class="form-input" name="landbuy_location" placeholder="e.g., Juja, Ruiru, Ngong, Athi River" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Budget Range (KES)</label>
                            <select class="form-select" name="landbuy_budget" required>
                                <option value="">Select budget</option>
                                <option value="500k-1m">500K - 1M</option>
                                <option value="1m-3m">1M - 3M</option>
                                <option value="3m-5m">3M - 5M</option>
                                <option value="5m-10m">5M - 10M</option>
                                <option value="10m+">10M+</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Land Size Needed</label>
                            <input type="text" class="form-input" name="landbuy_size" placeholder="e.g., 1/8 acre, 0.5 acre, 1 acre">
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Purpose</label>
                        <select class="form-select" name="landbuy_purpose" required>
                            <option value="">Select purpose</option>
                            <option value="residential">Residential (to build home)</option>
                            <option value="investment">Investment</option>
                            <option value="agriculture">Agriculture/Farming</option>
                            <option value="commercial">Commercial Development</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Specific Requirements</label>
                        <textarea class="form-textarea" name="landbuy_requirements" placeholder="Describe any specific requirements: access road, water availability, level ground, etc."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Timeline</label>
                        <select class="form-select" name="landbuy_timeline" required>
                            <option value="">Select timeline</option>
                            <option value="immediate">Immediate</option>
                            <option value="1-3months">1-3 months</option>
                            <option value="3-6months">3-6 months</option>
                            <option value="6months+">6+ months</option>
                        </select>
                    </div>
                    <button type="submit" class="form-submit">Search for Land</button>
                </form>
            `;
            break;

        case 'security-request':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Request Security Services</h2>
                    <p class="modal-subtitle">Get comprehensive security solutions for your property</p>
                </div>
                <form class="modal-form" id="security-request-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="securityrequest_name" placeholder="Mr. Robert Kariuki" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="securityrequest_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="securityrequest_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Property Location</label>
<input type="text" class="form-input" name="securityrequest_location" placeholder="e.g., Kinoo, Loresho" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Service Type</label>
                        <select class="form-select" name="securityrequest_serviceType" required>
                            <option value="">Select service</option>
                            <option value="manned-guarding">Manned Guarding</option>
                            <option value="cctv-installation">CCTV Installation</option>
                            <option value="alarm-systems">Alarm Systems</option>
                            <option value="security-audit">Security Audit</option>
                            <option value="event-security">Event Security</option>
                            <option value="corporate-security">Corporate Security</option>
                            <option value="residential-security">Residential Security</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Duration Required</label>
                            <select class="form-select" name="securityrequest_duration" required>
                                <option value="">Select duration</option>
                                <option value="one-time">One-time Service</option>
                                <option value="daily">Daily</option>
                                <option value="weekly">Weekly</option>
                                <option value="monthly">Monthly</option>
                                <option value="long-term">Long-term Contract</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Preferred Start Date</label>
                            <input type="date" class="form-input" name="securityrequest_startdate" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Description of Security Needs</label>
                        <textarea class="form-textarea" name="securityrequest_details" placeholder="Describe your security requirements in detail..." required></textarea>
                    </div>
                    <button type="submit" class="form-submit">Submit Request</button>
                </form>
            `;
            break;

        case 'security-apply':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Join Our Security Team</h2>
                    <p class="modal-subtitle">Become part of Kenya's trusted security professionals</p>
                </div>
                <form class="modal-form" id="security-apply-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" name="securityapply_name" placeholder="John Mburu" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="securityapply_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="securityapply_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Current Location</label>
<input type="text" class="form-input" name="securityapply_location" placeholder="e.g., Kinoo, Kasarani" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Position Applied For</label>
                            <select class="form-select" name="securityapply_position" required>
                                <option value="">Select position</option>
                                <option value="security-guard">Security Guard</option>
                                <option value="supervisor">Security Supervisor</option>
                                <option value="manager">Security Manager</option>
                                <option value="cctv-operator">CCTV Operator</option>
                                <option value="alarm-technician">Alarm Technician</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Years of Experience</label>
                            <input type="number" class="form-input" name="securityapply_experience" placeholder="5" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Availability</label>
                        <select class="form-select" name="securityapply_availability" required>
                            <option value="">Select availability</option>
                            <option value="immediate">Immediate</option>
                            <option value="1-week">Within 1 week</option>
                            <option value="2-weeks">Within 2 weeks</option>
                            <option value="1-month">Within 1 month</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Certifications/Qualifications</label>
                        <textarea class="form-textarea" name="securityapply_certifications" placeholder="List any security certifications, training, or qualifications..." required></textarea>
                    </div>
                    <button type="submit" class="form-submit">Submit Application</button>
                </form>
            `;
            break;

        case 'mamafua-request':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Request Laundry Service</h2>
                    <p class="modal-subtitle">Professional laundry and washing services</p>
                </div>
                <form class="modal-form" id="mamafua-request-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="mamafuarequest_name" placeholder="Mr. John Kamau" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="mamafuarequest_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Your Location</label>
<input type="text" class="form-input" name="mamafuarequest_location" placeholder="e.g., Kinoo, Karen" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Service Type</label>
                            <select class="form-select" name="mamafuarequest_serviceType" required>
                                <option value="">Select service</option>
                                <option value="wash-and-fold">Wash & Fold</option>
                                <option value="dry-cleaning">Dry Cleaning</option>
                                <option value="ironing-only">Ironing Only</option>
                                <option value="bedding-linens">Bedding & Linens</option>
                                <option value="full-service">Full Service (Wash, Dry, Iron)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pickup Date</label>
                            <input type="date" class="form-input" name="mamafuarequest_pickupdate" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Number of Items</label>
                            <input type="number" class="form-input" name="mamafuarequest_items" min="1" placeholder="10" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Preferred Return Date</label>
                            <input type="date" class="form-input" name="mamafuarequest_returndate" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Special Instructions</label>
                        <textarea class="form-textarea" name="mamafuarequest_instructions" placeholder="Describe any special washing instructions, fabric types, stains to treat, etc."></textarea>
                    </div>
                    <button type="submit" class="form-submit">Submit Request</button>
                </form>
            `;
            break;

        case 'mamafua-apply':
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Join Our Mama Fua Team</h2>
                    <p class="modal-subtitle">Become a laundry service provider</p>
                </div>
                <form class="modal-form" id="mamafua-apply-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" name="mamafuaapply_name" placeholder="Mary Wanjiku" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="mamafuaapply_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="mamafuaapply_email" placeholder="martingitonga251@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Location (Kinoo Area)</label>
                        <input type="text" class="form-input" name="mamafuaapply_location" placeholder="e.g., Kinoo, Karen, Kikuyu" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Service Offered</label>
                            <select class="form-select" name="mamafuaapply_service" required>
                                <option value="">Select service</option>
                                <option value="wash-and-fold">Wash & Fold (Laundry)</option>
                                <option value="dry-cleaning">Dry Cleaning</option>
                                <option value="ironing">Ironing Only</option>
                                <option value="bedding-linens">Bedding & Linens</option>
                                <option value="all-services">All Services</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Years of Experience</label>
                            <input type="number" class="form-input" name="mamafuaapply_experience" placeholder="3" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Availability</label>
                        <select class="form-select" name="mamafuaapply_availability" required>
                            <option value="">Select availability</option>
                            <option value="full-time">Full-time</option>
                            <option value="part-time">Part-time</option>
                            <option value="weekends-only">Weekends Only</option>
                            <option value="on-call">On Call</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Describe Your Laundry Experience</label>
                        <textarea class="form-textarea" name="mamafuaapply_experience_desc" placeholder="Describe your experience with different fabrics, washing machines, dryers, ironing, stain removal, etc." required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Upload CV/Resume (optional)</label>
                        <input type="file" class="form-input" name="mamafuaapply_cv" accept=".pdf,.doc,.docx">
                    </div>
                    <button type="submit" class="form-submit">Submit Application</button>
                </form>
            `;
            break;

        case 'gas-refill':
            const refillPrices = JSON.parse(localStorage.getItem('gasPrices') || '{"3kg":800,"6kg":1400,"13kg":2500,"25kg":4500}');
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Gas Refill Service</h2>
                    <p class="modal-subtitle">Quick and reliable gas cylinder refilling</p>
                </div>
                <form class="modal-form" id="gas-refill-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="gasrefill_name" placeholder="Mr. Robert Kariuki" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="gasrefill_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Your Location</label>
<input type="text" class="form-input" name="gasrefill_location" placeholder="e.g., Kinoo, Loresho" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Cylinder Size</label>
                            <select class="form-select" name="gasrefill_size" id="gas-refill-size" onchange="calculateGasPrice('refill')" required>
                                <option value="">Select size</option>
                                <option value="3kg" data-price="${refillPrices['3kg']}">3kg - KES ${refillPrices['3kg']}</option>
                                <option value="6kg" data-price="${refillPrices['6kg']}">6kg - KES ${refillPrices['6kg']}</option>
                                <option value="13kg" data-price="${refillPrices['13kg']}">13kg - KES ${refillPrices['13kg']}</option>
                                <option value="25kg" data-price="${refillPrices['25kg']}">25kg - KES ${refillPrices['25kg']}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Preferred Delivery Date</label>
                            <input type="date" class="form-input" name="gasrefill_deliverydate" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Special Instructions</label>
                        <textarea class="form-textarea" name="gasrefill_instructions" placeholder="Any special instructions for delivery or refill..."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Total Price (KES)</label>
                        <input type="text" class="form-input" name="gasrefill_price" id="gas-refill-price" readonly style="background: #f3f4f6; font-weight: 600;" placeholder="Select cylinder size">
                    </div>
                    <button type="submit" class="form-submit">Submit Request</button>
                </form>
            `;
            break;

        case 'gas-buy':
            const buyPrices = JSON.parse(localStorage.getItem('gasBuyPrices') || '{"6kg":4500,"13kg":7500,"25kg":12000}');
            modalContent = `
                <div class="modal-header">
                    <button class="close" onclick="closeModal()">&times;</button>
                    <h2>Buy Gas Cylinder</h2>
                    <p class="modal-subtitle">Purchase new gas cylinders with full gas</p>
                </div>
                <form class="modal-form" id="gas-buy-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-input" name="gasbuy_name" placeholder="Mr. Samuel Otieno" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" name="gasbuy_phone" placeholder="0722 333 444" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Delivery Location</label>
<input type="text" class="form-input" name="gasbuy_location" placeholder="e.g., Kinoo, Karen" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Cylinder Size</label>
                            <select class="form-select" name="gasbuy_size" id="gas-buy-size" onchange="calculateGasPrice('buy')" required>
                                <option value="">Select size</option>
                                <option value="6kg" data-price="${buyPrices['6kg']}">6kg Full Cylinder + Tank - KES ${buyPrices['6kg']}</option>
                                <option value="13kg" data-price="${buyPrices['13kg']}">13kg Full Cylinder + Tank - KES ${buyPrices['13kg']}</option>
                                <option value="25kg" data-price="${buyPrices['25kg']}">25kg Full Cylinder + Tank - KES ${buyPrices['25kg']}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" class="form-input" name="gasbuy_quantity" id="gas-buy-quantity" placeholder="1" min="1" value="1" onchange="calculateGasPrice('buy')" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Preferred Delivery Date</label>
                        <input type="date" class="form-input" name="gasbuy_deliverydate" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Special Instructions</label>
                        <textarea class="form-textarea" name="gasbuy_instructions" placeholder="Any special delivery or installation instructions..."></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Total Price (KES)</label>
                        <input type="text" class="form-input" name="gasbuy_price" id="gas-buy-price" readonly style="background: #f3f4f6; font-weight: 600;" placeholder="Select size and quantity">
                    </div>
                    <button type="submit" class="form-submit">Submit Request</button>
                </form>
            `;
            break;
    }
    
    content.innerHTML = modalContent;
    content.dataset.serviceType = type;
    modal.style.display = 'block';
    
    // Add form submission handler
    const form = content.querySelector('.modal-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmission);
    }
    
    // Add photo preview for house-sell forms
    const photoInput = content.querySelector('#housesell_photos_input');
    if (photoInput) {
        photoInput.addEventListener('change', function() {
            const preview = content.querySelector('#photo-preview');
            if (preview) {
                preview.innerHTML = '';
                const files = this.files;
                if (files.length > 0) {
                    preview.innerHTML = '<p style="color: #10b981; font-size: 0.9rem;">' + files.length + ' file(s) selected</p>';
                    Array.from(files).forEach((file, i) => {
                        preview.innerHTML += '<p style="color: #64748b; font-size: 0.8rem; margin: 2px 0;">' + (i+1) + '. ' + file.name + ' (' + (file.size/1024).toFixed(1) + ' KB)</p>';
                    });
                }
            }
        });
    }
}

function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Function to convert file to base64 with compression
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            console.log('DEBUG: fileToBase64 success for', file.name);
            resolve(reader.result);
        };
        reader.onerror = error => {
            console.error('DEBUG: fileToBase64 error for', file.name, error);
            reject(error);
        };
    });
}

// Function to compress image
function compressImage(base64Image, maxWidth = 800, quality = 0.7) {
    return new Promise((resolve) => {
        const img = new Image();
        img.src = base64Image;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            let width = img.width;
            let height = img.height;
            
            // Calculate new dimensions
            if (width > maxWidth) {
                height = (height * maxWidth) / width;
                width = maxWidth;
            }
            
            canvas.width = width;
            canvas.height = height;
            
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            // Compress to JPEG with quality
            const compressed = canvas.toDataURL('image/jpeg', quality);
            console.log('Image compressed from', (base64Image.length / 1024).toFixed(1), 'KB to', (compressed.length / 1024).toFixed(1), 'KB');
            resolve(compressed);
        };
        img.onerror = () => {
            // If compression fails, return original
            resolve(base64Image);
        };
    });
}

// Form submission handler
async function handleFormSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = {};
    
    console.log('=== FORM SUBMISSION DEBUG ===');
    
    // First, collect all files
    const files = [];
    for (let [key, value] of formData.entries()) {
        if (value instanceof File && value.size > 0) {
            files.push({ key, file: value, name: value.name });
        }
    }
    
    console.log('Files found:', files.length);
    files.forEach((f, i) => console.log('  ' + (i+1) + '. ' + f.key + ': ' + f.name + ' (' + (f.file.size/1024).toFixed(1) + ' KB)'));
    
    // Convert all files to base64 and compress
    const base64Results = [];
    for (const f of files) {
        try {
            const base64 = await fileToBase64(f.file);
            console.log('Converting ' + f.name + '...');
            
            // Compress the image
            const compressed = await compressImage(base64);
            base64Results.push({ key: f.key, base64: compressed, name: f.name });
            console.log('Converted & compressed ' + f.name + ': ' + compressed.substring(0, 50) + '...');
        } catch (error) {
            console.error('Failed to convert ' + f.name + ':', error);
        }
    }
    
    // Build data object
    for (let [key, value] of formData.entries()) {
        if (!(value instanceof File && value.size > 0)) {
            data[key] = value;
        }
    }
    
    // Add base64 images as arrays
    base64Results.forEach(result => {
        // Check if this key already has images
        if (data[result.key]) {
            if (Array.isArray(data[result.key])) {
                data[result.key].push(result.base64);
            } else {
                data[result.key] = [data[result.key], result.base64];
            }
        } else {
            data[result.key] = result.base64;
        }
        
        // Store filename
        const filenameKey = result.key + '_filename';
        if (data[filenameKey]) {
            if (Array.isArray(data[filenameKey])) {
                data[filenameKey].push(result.name);
            } else {
                data[filenameKey] = [data[filenameKey], result.name];
            }
        } else {
            data[filenameKey] = result.name;
        }
    });
    
    console.log('Final data.housesell_photos:', data.housesell_photos);
    console.log('Final data.housesell_photos_filename:', data.housesell_photos_filename);
    
    // Get service type
    const modalContent = document.getElementById('modal-content');
    const serviceType = modalContent.dataset.serviceType;
    if (serviceType) {
        data.type = serviceType;
    }
    
    // Calculate total size of data
    const dataString = JSON.stringify(data);
    const dataSize = new Blob([dataString]).size;
    console.log('Total data size:', (dataSize / 1024 / 1024).toFixed(2), 'MB');
    
    // Save to database API
    try {
        const response = await fetch('./api.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('Saved to database:', result);
        }
    } catch (error) {
        console.error('Database save failed:', error);
    }
    
    // Send to Basin.io
    try {
        const basinFormData = new FormData();
        
        // Add all data fields
        for (const [key, value] of Object.entries(data)) {
            if (Array.isArray(value)) {
                // For arrays (like images), add each item separately with indexed keys
                value.forEach((item, index) => {
                    // Add the base64 image directly as a form field
                    basinFormData.append(`${key}_${index + 1}`, item);
                });
                // Also add a count field for reference
                basinFormData.append(key + '_count', value.length.toString());
            } else {
                basinFormData.append(key, value);
            }
        }
        
        const response = await fetch('https://usebasin.com/f/04881e2405bb', {
            method: 'POST',
            body: basinFormData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            console.log('Email sent to Basin.io successfully');
        } else {
            console.error('Basin.io response:', response.status);
        }
    } catch (error) {
        console.error('Error sending to Basin.io:', error);
        // Fallback: Create mailto link
        const subject = encodeURIComponent('New Service Request - ' + (data.type || 'Contact'));
        const body = encodeURIComponent(Object.entries(data).map(([key, value]) => `${key}: ${value}`).join('\n'));
        window.location.href = `mailto:martingitonga251@gmail.com?subject=${subject}&body=${body}`;
    }
    
    // Show success message
    const successContent = document.getElementById('modal-content');
    successContent.innerHTML = `
        <div class="success-message">
            <div class="success-icon">
                <i class="fas fa-check"></i>
            </div>
            <h2>Thank You!</h2>
            <p>Your request has been submitted successfully. Our team will contact you within 24 hours.</p>
            <button onclick="closeModal()" class="form-submit">Close</button>
        </div>
    `;
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Touch-friendly interactions
function toggleCertUpload() {
    const checkbox = document.getElementById('cert-check');
    const uploadSection = document.getElementById('cert-upload');
    
    if (checkbox && uploadSection) {
        uploadSection.style.display = checkbox.checked ? 'block' : 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Add touch feedback for buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    buttons.forEach(btn => {
        btn.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Contact Form Submission Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {};
        
        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        // Add type for admin panel filtering
        data.type = 'contact-form';
        
        // Save to database API
        try {
            const response = await fetch('./api.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                console.log('Contact form saved to database');
            }
        } catch (error) {
            console.error('Database save failed:', error);
        }
        
        // Send to Basin.io
        try {
            const basinFormData = new FormData();
            for (const [key, value] of Object.entries(data)) {
                basinFormData.append(key, value);
            }
            
            const response = await fetch('https://usebasin.com/f/04881e2405bb', {
                method: 'POST',
                body: basinFormData
            });
            
            if (response.ok) {
                console.log('Contact form email sent to Basin.io');
            }
        } catch (error) {
            console.error('Error sending contact form to Basin.io:', error);
        }
        
        // Show success message
        const successHTML = `
            <div style="padding: 20px; text-align: center; background: #f0f9ff; border-radius: 8px; margin-top: 10px;">
                <div style="font-size: 48px; margin-bottom: 10px;">✓</div>
                <h3 style="color: #10b981; margin: 10px 0;">Message Sent!</h3>
                <p style="color: #6b7280;">Thank you for contacting us. We'll get back to you soon.</p>
            </div>
        `;
        
        contactForm.innerHTML = successHTML;
        
        // Reset form after 3 seconds
        setTimeout(() => {
            contactForm.reset();
            contactForm.innerHTML = `
                <input type="text" name="contact_name" placeholder="Your Name" required>
                <input type="email" name="contact_email" placeholder="Your Email" required>
                <input type="tel" name="contact_phone" placeholder="Your Phone">
                <select name="contact_service" required>
                    <option value="">Select Service</option>
                    <option value="House Help">House Help</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Security">Security</option>
                </select>
                <textarea name="contact_message" placeholder="Your Message" rows="5" required></textarea>
                <button type="submit" class="btn-primary">Send Message</button>
            `;
        }, 3000);
    });
}

// Price calculation functions
function calculateGasPrice(type) {
    if (type === 'refill') {
        const sizeSelect = document.getElementById('gas-refill-size');
        const priceInput = document.getElementById('gas-refill-price');
        
        if (sizeSelect && priceInput) {
            const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
            const price = parseFloat(selectedOption.getAttribute('data-price')) || 0;
            
            if (price > 0) {
                priceInput.value = `KES ${price.toLocaleString()}`;
            } else {
                priceInput.value = '';
            }
        }
    } else if (type === 'buy') {
        const sizeSelect = document.getElementById('gas-buy-size');
        const quantityInput = document.getElementById('gas-buy-quantity');
        const priceInput = document.getElementById('gas-buy-price');
        
        if (sizeSelect && quantityInput && priceInput) {
            const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
            const pricePerUnit = parseFloat(selectedOption.getAttribute('data-price')) || 0;
            const quantity = parseInt(quantityInput.value) || 1;
            
            if (pricePerUnit > 0) {
                const total = pricePerUnit * quantity;
                priceInput.value = `KES ${total.toLocaleString()}`;
            } else {
                priceInput.value = '';
            }
        }
    }
}
