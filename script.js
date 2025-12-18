// script.js - Main JavaScript for Trading Education Website - UPDATED WITH FIXED MOBILE MENU

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all features
    initLanguageToggle();
    initMobileNavigation(); // Fixed this function
    initSessionTimer();
    initStrategyConfidence();
    initIntradayChecklist();
    initTradingCalculators();
    initNewsAlert();
    initResourcesDownload();
    initBackToTop();
    initAnimations();
    initDemoChart();
    setCurrentYear();
    initDesktopNavigation(); // Added for desktop
});

// Language Toggle
function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');

    // Hindi/Hinglish content would be added here in a real implementation
    const languageContent = {
        english: {
            heroTitle: "BTC & Gold Intraday Trading Strategy (Indian Traders)",
            heroSubtitle: "Simple • Rule-Based • High Probability",
            heroDesc: "Learn a proven intraday strategy using EMA 20/50, RSI (14), and VWAP. Strictly based on IST trading sessions. Beginner-friendly, practical, and discipline-focused."
        },
        hinglish: {
            heroTitle: "BTC & Gold Intraday Trading Strategy (Indian Traders ke liye)",
            heroSubtitle: "Simple • Rule-Based • High Probability",
            heroDesc: "EMA 20/50, RSI (14), aur VWAP use karke ek proven intraday strategy seekhein. Strictly IST trading sessions pe based. Beginner-friendly, practical, aur discipline-focused."
        },
        hindi: {
            heroTitle: "बीटीसी और गोल्ड इंट्राडे ट्रेडिंग रणनीति (भारतीय व्यापारियों के लिए)",
            heroSubtitle: "सरल • नियम-आधारित • उच्च संभावना",
            heroDesc: "EMA 20/50, RSI (14), और VWAP का उपयोग करके एक सिद्ध इंट्राडे रणनीति सीखें। सख्ती से IST ट्रेडिंग सत्रों पर आधारित। शुरुआती अनुकूल, व्यावहारिक और अनुशासन-केंद्रित।"
        }
    };

    langButtons.forEach(button => {
        button.addEventListener('click', function () {
            const lang = this.getAttribute('data-lang');

            // Update active button
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Update content based on language
            updateContentForLanguage(lang);
        });
    });

    function updateContentForLanguage(lang) {
        const content = languageContent[lang];
        if (!content) return;

        // Update hero section
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroDesc = document.querySelector('.hero-desc');

        if (heroTitle) heroTitle.innerHTML = content.heroTitle.replace('(Indian Traders)', '<span class="highlight">(Indian Traders)</span>');
        if (heroSubtitle) heroSubtitle.textContent = content.heroSubtitle;
        if (heroDesc) heroDesc.textContent = content.heroDesc;

        // In a full implementation, we would update all text on the page
    }
}

// Mobile Navigation - FIXED VERSION
function initMobileNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        // Ensure menu is hidden on load
        navMenu.classList.remove('active');

        navToggle.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');

            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                // Prevent body scroll when menu is open
                document.body.style.overflow = 'hidden';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                // Restore body scroll
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });

        // Close menu on window resize to desktop size
        window.addEventListener('resize', function () {
            if (window.innerWidth >= 1024) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
    }
}

// Desktop Navigation for larger screens
function initDesktopNavigation() {
    // Create desktop nav for screens larger than 1024px
    if (window.innerWidth >= 1024) {
        const mobileNav = document.querySelector('.mobile-nav');
        if (mobileNav) {
            mobileNav.style.display = 'none';
        }

        // Create desktop nav if it doesn't exist
        if (!document.querySelector('.desktop-nav')) {
            const desktopNav = document.createElement('nav');
            desktopNav.className = 'desktop-nav';
            desktopNav.innerHTML = `
                <div class="nav-brand">TradingGyan</div>
                <div class="nav-menu">
                    <a href="#home" class="nav-link">Home</a>
                    <a href="#sessions" class="nav-link">IST Sessions</a>
                    <a href="#indicators" class="nav-link">Indicators</a>
                    <a href="#strategy" class="nav-link">Strategy</a>
                    <a href="#tools" class="nav-link">Tools</a>
                    <a href="#journal" class="nav-link">Journal</a>
                </div>
            `;
            document.body.insertBefore(desktopNav, document.body.firstChild);

            // Add scroll behavior to desktop nav links
            const desktopLinks = desktopNav.querySelectorAll('.nav-link');
            desktopLinks.forEach(link => {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }
    }

    // Update on resize
    window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) {
            const mobileNav = document.querySelector('.mobile-nav');
            if (mobileNav) {
                mobileNav.style.display = 'none';
            }

            if (!document.querySelector('.desktop-nav')) {
                initDesktopNavigation();
            }
        } else {
            const mobileNav = document.querySelector('.mobile-nav');
            if (mobileNav) {
                mobileNav.style.display = 'flex';
            }

            const desktopNav = document.querySelector('.desktop-nav');
            if (desktopNav) {
                desktopNav.remove();
            }
        }
    });
}

// Live Session Timer
function initSessionTimer() {
    const asiaTimer = document.getElementById('asiaTimer');
    const londonTimer = document.getElementById('londonTimer');
    const nyTimer = document.getElementById('nyTimer');
    const overlapTimer = document.getElementById('overlapTimer');
    const currentIST = document.getElementById('currentIST');

    if (!currentIST) return;

    // Update current IST time
    function updateCurrentTime() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const istTime = new Date(utc + (5.5 * 3600000));

        const hours = String(istTime.getHours()).padStart(2, '0');
        const minutes = String(istTime.getMinutes()).padStart(2, '0');
        const seconds = String(istTime.getSeconds()).padStart(2, '0');

        currentIST.textContent = `${hours}:${minutes}:${seconds}`;

        // Calculate session timers
        updateSessionTimers(istTime);
    }

    function updateSessionTimers(istTime) {
        const currentHour = istTime.getHours();
        const currentMinute = istTime.getMinutes();

        // Asia Session (5:30 AM - 12:30 PM IST)
        if (currentHour >= 5 && currentHour < 12) {
            const asiaClose = new Date(istTime);
            asiaClose.setHours(12, 30, 0, 0);
            const asiaDiff = asiaClose - istTime;
            if (asiaTimer) asiaTimer.textContent = formatTime(asiaDiff);
        } else {
            if (asiaTimer) asiaTimer.textContent = "Closed";
        }

        // London Open (12:30 PM IST)
        if (londonTimer) {
            const londonOpen = new Date(istTime);
            if (currentHour < 12 || (currentHour === 12 && currentMinute < 30)) {
                londonOpen.setHours(12, 30, 0, 0);
            } else {
                londonOpen.setDate(londonOpen.getDate() + 1);
                londonOpen.setHours(12, 30, 0, 0);
            }
            const londonDiff = londonOpen - istTime;
            londonTimer.textContent = formatTime(londonDiff);
        }

        // NY Open (6:30 PM IST)
        if (nyTimer) {
            const nyOpen = new Date(istTime);
            if (currentHour < 18 || (currentHour === 18 && currentMinute < 30)) {
                nyOpen.setHours(18, 30, 0, 0);
            } else {
                nyOpen.setDate(nyOpen.getDate() + 1);
                nyOpen.setHours(18, 30, 0, 0);
            }
            const nyDiff = nyOpen - istTime;
            nyTimer.textContent = formatTime(nyDiff);
        }

        // London-NY Overlap (6:30 PM - 12:00 AM IST)
        if (overlapTimer) {
            if (currentHour >= 18 && currentHour < 24) {
                const overlapClose = new Date(istTime);
                overlapClose.setHours(24, 0, 0, 0);
                const overlapDiff = overlapClose - istTime;
                overlapTimer.textContent = formatTime(overlapDiff);
            } else if (currentHour >= 0 && currentHour < 12) {
                overlapTimer.textContent = "Closed";
            } else {
                const nextOverlap = new Date(istTime);
                nextOverlap.setHours(18, 30, 0, 0);
                const overlapDiff = nextOverlap - istTime;
                overlapTimer.textContent = `Opens in ${formatTime(overlapDiff)}`;
            }
        }
    }

    function formatTime(ms) {
        if (ms <= 0) return "00:00:00";

        const hours = Math.floor(ms / (1000 * 60 * 60));
        const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((ms % (1000 * 60)) / 1000);

        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    // Update time every second
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
}

// Strategy Confidence Score
function initStrategyConfidence() {
    const calculateBtn = document.getElementById('calculateScore');
    if (!calculateBtn) return;

    calculateBtn.addEventListener('click', calculateConfidenceScore);

    function calculateConfidenceScore() {
        const emaPosition = document.getElementById('emaPosition').value;
        const rsiValue = parseInt(document.getElementById('rsiValue').value) || 50;
        const vwapPosition = document.getElementById('vwapPosition').value;

        let score = 50; // Base score

        // EMA weight: 30%
        if (emaPosition === 'bullish' || emaPosition === 'bearish') {
            score += 30;
        } else if (emaPosition === 'neutral') {
            score -= 10;
        }

        // RSI weight: 30%
        if (rsiValue >= 60 && rsiValue <= 70) {
            score += 20;
        } else if (rsiValue > 70 || rsiValue < 30) {
            score -= 20; // Overbought/oversold
        } else if (rsiValue >= 50 && rsiValue < 60) {
            score += 10;
        } else if (rsiValue >= 30 && rsiValue < 50) {
            score -= 10;
        }

        // VWAP weight: 20%
        if (vwapPosition === 'above' || vwapPosition === 'below') {
            score += 20;
        } else if (vwapPosition === 'near') {
            score += 5;
        }

        // Clamp score between 0 and 100
        score = Math.max(0, Math.min(100, score));

        // Update UI
        const scoreValue = document.getElementById('scoreValue');
        const scoreTitle = document.getElementById('scoreTitle');
        const scoreDescription = document.getElementById('scoreDescription');

        if (scoreValue) scoreValue.textContent = score;

        if (score >= 70) {
            scoreTitle.textContent = "HIGH CONFIDENCE SETUP";
            scoreDescription.textContent = "All major conditions align. Consider taking this trade with proper risk management.";
        } else if (score >= 50) {
            scoreTitle.textContent = "MODERATE CONFIDENCE SETUP";
            scoreDescription.textContent = "Some conditions align. Wait for better confirmation or use smaller position size.";
        } else {
            scoreTitle.textContent = "LOW CONFIDENCE SETUP";
            scoreDescription.textContent = "Multiple conditions not aligned. Avoid this trade or wait for better setup.";
        }

        // Update the score circle visualization
        const scoreCircle = document.querySelector('.score-circle');
        if (scoreCircle) {
            scoreCircle.style.background = `conic-gradient(var(--accent-green) 0% ${score}%, var(--secondary-bg) ${score}% 100%)`;
        }
    }

    // Calculate on input change
    const emaPosition = document.getElementById('emaPosition');
    const rsiValue = document.getElementById('rsiValue');
    const vwapPosition = document.getElementById('vwapPosition');

    if (emaPosition) emaPosition.addEventListener('change', calculateConfidenceScore);
    if (rsiValue) rsiValue.addEventListener('input', calculateConfidenceScore);
    if (vwapPosition) vwapPosition.addEventListener('change', calculateConfidenceScore);

    // Calculate initial score
    calculateConfidenceScore();
}

// Intraday Checklist
function initIntradayChecklist() {
    const checkTradeBtn = document.getElementById('checkTrade');
    if (!checkTradeBtn) return;

    checkTradeBtn.addEventListener('click', checkTradeStatus);

    function checkTradeStatus() {
        const checkboxes = document.querySelectorAll('.checklist-items input[type="checkbox"]');
        let checkedCount = 0;

        checkboxes.forEach(checkbox => {
            if (checkbox.checked) checkedCount++;
        });

        const resultIcon = document.querySelector('.checklist-result .result-icon i');
        const resultTitle = document.querySelector('.checklist-result .result-text h4');
        const resultDesc = document.querySelector('.checklist-result .result-text p');

        if (!resultIcon || !resultTitle || !resultDesc) return;

        if (checkedCount === checkboxes.length) {
            resultIcon.className = 'fas fa-check-circle green-text';
            resultIcon.parentElement.classList.remove('red-text');
            resultIcon.parentElement.classList.add('green-text');
            resultTitle.textContent = 'TRADE ALLOWED';
            resultDesc.textContent = 'All checklist items passed. You may proceed with the trade.';
            document.querySelector('.checklist-result').style.borderColor = 'var(--accent-green)';
        } else {
            resultIcon.className = 'fas fa-times-circle red-text';
            resultIcon.parentElement.classList.remove('green-text');
            resultIcon.parentElement.classList.add('red-text');
            resultTitle.textContent = 'NO TRADE';
            resultDesc.textContent = `Only ${checkedCount} of ${checkboxes.length} conditions met. Avoid trading.`;
            document.querySelector('.checklist-result').style.borderColor = 'var(--accent-red)';
        }
    }

    // Add event listeners to checkboxes
    const checkboxes = document.querySelectorAll('.checklist-items input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', checkTradeStatus);
    });

    // Initial check
    checkTradeStatus();
}

// Trading Calculators
function initTradingCalculators() {
    // Lot Size Calculator
    const calculateLotBtn = document.getElementById('calculateLot');
    if (calculateLotBtn) {
        calculateLotBtn.addEventListener('click', calculateLotSize);
    }

    function calculateLotSize() {
        const asset = document.getElementById('lotAsset').value;
        const balance = parseFloat(document.getElementById('lotBalance').value) || 1000;
        const riskPercent = parseFloat(document.getElementById('lotRisk').value) || 1;
        const stopLoss = parseFloat(document.getElementById('lotSl').value) || 50;

        const riskAmount = balance * (riskPercent / 100);
        let lotSize;

        if (asset === 'btc') {
            // Assuming 1 pip = $1 for BTC (simplified)
            lotSize = (riskAmount / stopLoss).toFixed(3);
            document.getElementById('lotResult').textContent = `${lotSize} BTC`;
        } else if (asset === 'gold') {
            // Assuming 1 pip = $0.10 for Gold (simplified)
            lotSize = (riskAmount / (stopLoss * 0.1)).toFixed(2);
            document.getElementById('lotResult').textContent = `${lotSize} lots`;
        }
    }

    // Risk-Reward Calculator
    const calculateRRBtn = document.getElementById('calculateRR');
    if (calculateRRBtn) {
        calculateRRBtn.addEventListener('click', calculateRiskReward);
    }

    function calculateRiskReward() {
        const entry = parseFloat(document.getElementById('rrEntry').value) || 50000;
        const sl = parseFloat(document.getElementById('rrSl').value) || 49800;
        const tp = parseFloat(document.getElementById('rrTp').value) || 50400;

        const risk = Math.abs(entry - sl);
        const reward = Math.abs(tp - entry);
        const rrRatio = reward / risk;

        document.getElementById('riskResult').textContent = risk.toFixed(2);
        document.getElementById('rewardResult').textContent = reward.toFixed(2);
        document.getElementById('rrResult').textContent = `1:${rrRatio.toFixed(2)}`;
    }

    // Initialize with default values
    calculateLotSize();
    calculateRiskReward();

    // Add input event listeners for real-time updates
    const lotInputs = ['lotAsset', 'lotBalance', 'lotRisk', 'lotSl'];
    lotInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', calculateLotSize);
            element.addEventListener('input', calculateLotSize);
        }
    });

    const rrInputs = ['rrEntry', 'rrSl', 'rrTp'];
    rrInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', calculateRiskReward);
            element.addEventListener('input', calculateRiskReward);
        }
    });
}

// News Alert
function initNewsAlert() {
    const newsStatus = document.getElementById('newsStatus');
    if (!newsStatus) return;

    // Simulate checking for high-impact news
    // In a real implementation, this would fetch from a news API
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth();

    // Simulate: Assume high-impact news on certain days for demo
    const highImpactDays = [5, 10, 15, 20, 25]; // Days of month with "news"
    const hasNews = highImpactDays.includes(day);

    if (hasNews) {
        newsStatus.textContent = "High-Impact News Today";
        newsStatus.style.backgroundColor = "var(--accent-red)";

        // Update news tag in strategy section
        const newsTag = document.querySelector('.news-tag');
        if (newsTag) {
            newsTag.textContent = "High-Impact News Today";
        }
    } else {
        newsStatus.textContent = "No High-Impact News Today";
        newsStatus.style.backgroundColor = "var(--accent-green)";
    }
}

// Resources Download
function initResourcesDownload() {
    // Strategy PDF download
    const downloadStrategy = document.getElementById('downloadStrategy');
    if (downloadStrategy) {
        downloadStrategy.addEventListener('click', function () {
            alert('In a real implementation, this would download the Complete Strategy PDF.\n\nFor demo purposes, this is a placeholder.');
            // In real implementation: window.open('path/to/strategy.pdf');
        });
    }

    // Indicators PDF download
    const downloadIndicators = document.getElementById('downloadIndicators');
    if (downloadIndicators) {
        downloadIndicators.addEventListener('click', function () {
            alert('In a real implementation, this would download the Indicator Settings PDF.\n\nFor demo purposes, this is a placeholder.');
        });
    }

    // Checklist PDF download
    const downloadChecklist = document.getElementById('downloadChecklist');
    if (downloadChecklist) {
        downloadChecklist.addEventListener('click', function () {
            alert('In a real implementation, this would download the Intraday Checklist PDF.\n\nFor demo purposes, this is a placeholder.');
        });
    }
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Scroll Animations
function initAnimations() {
    // Use Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Demo Chart
function initDemoChart() {
    const demoChart = document.getElementById('demoChart');
    if (!demoChart) return;

    // Create a simple SVG chart for demo
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("viewBox", "0 0 800 300");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

    // Create chart background
    const bgRect = document.createElementNS(svgNS, "rect");
    bgRect.setAttribute("width", "800");
    bgRect.setAttribute("height", "300");
    bgRect.setAttribute("fill", "#0c1021");
    svg.appendChild(bgRect);

    // Create grid lines
    for (let i = 0; i <= 10; i++) {
        const x = i * 80;
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", x);
        line.setAttribute("y1", "0");
        line.setAttribute("x2", x);
        line.setAttribute("y2", "300");
        line.setAttribute("stroke", "#1a1f30");
        line.setAttribute("stroke-width", "1");
        svg.appendChild(line);
    }

    for (let i = 0; i <= 6; i++) {
        const y = i * 50;
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", "0");
        line.setAttribute("y1", y);
        line.setAttribute("x2", "800");
        line.setAttribute("y2", y);
        line.setAttribute("stroke", "#1a1f30");
        line.setAttribute("stroke-width", "1");
        svg.appendChild(line);
    }

    // Create EMA lines (simplified)
    const ema20Points = "0,150 100,140 200,130 300,145 400,160 500,155 600,170 700,180 800,190";
    const ema50Points = "0,160 100,155 200,150 300,160 400,170 500,165 600,175 700,185 800,195";

    const ema20Line = document.createElementNS(svgNS, "polyline");
    ema20Line.setAttribute("points", ema20Points);
    ema20Line.setAttribute("fill", "none");
    ema20Line.setAttribute("stroke", "#00c853");
    ema20Line.setAttribute("stroke-width", "2");
    svg.appendChild(ema20Line);

    const ema50Line = document.createElementNS(svgNS, "polyline");
    ema50Line.setAttribute("points", ema50Points);
    ema50Line.setAttribute("fill", "none");
    ema50Line.setAttribute("stroke", "#ff3d00");
    ema50Line.setAttribute("stroke-width", "2");
    svg.appendChild(ema50Line);

    // Create VWAP line
    const vwapPoints = "0,155 100,150 200,145 300,155 400,165 500,160 600,170 700,180 800,185";
    const vwapLine = document.createElementNS(svgNS, "polyline");
    vwapLine.setAttribute("points", vwapPoints);
    vwapLine.setAttribute("fill", "none");
    vwapLine.setAttribute("stroke", "#2979ff");
    vwapLine.setAttribute("stroke-width", "2");
    vwapLine.setAttribute("stroke-dasharray", "5,5");
    svg.appendChild(vwapLine);

    // Create candlesticks (simplified)
    const candlePositions = [
        { x: 50, open: 155, close: 150, high: 160, low: 145 },
        { x: 150, open: 150, close: 145, high: 155, low: 140 },
        { x: 250, open: 145, close: 155, high: 160, low: 140 },
        { x: 350, open: 155, close: 165, high: 170, low: 150 },
        { x: 450, open: 165, close: 160, high: 170, low: 155 },
        { x: 550, open: 160, close: 170, high: 175, low: 155 },
        { x: 650, open: 170, close: 180, high: 185, low: 165 },
        { x: 750, open: 180, close: 190, high: 195, low: 175 }
    ];

    candlePositions.forEach(pos => {
        const isBullish = pos.close > pos.open;
        const color = isBullish ? "#00c853" : "#ff3d00";

        // Create candle wick
        const wick = document.createElementNS(svgNS, "line");
        wick.setAttribute("x1", pos.x);
        wick.setAttribute("y1", pos.high);
        wick.setAttribute("x2", pos.x);
        wick.setAttribute("y2", pos.low);
        wick.setAttribute("stroke", color);
        wick.setAttribute("stroke-width", "1");
        svg.appendChild(wick);

        // Create candle body
        const body = document.createElementNS(svgNS, "rect");
        body.setAttribute("x", pos.x - 15);
        body.setAttribute("y", Math.min(pos.open, pos.close));
        body.setAttribute("width", "30");
        body.setAttribute("height", Math.abs(pos.close - pos.open));
        body.setAttribute("fill", color);
        svg.appendChild(body);
    });

    demoChart.appendChild(svg);
}

// Set current year in footer
function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Set today's date in journal form
    const tradeDate = document.getElementById('tradeDate');
    if (tradeDate) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        tradeDate.value = `${yyyy}-${mm}-${dd}`;
        tradeDate.max = `${yyyy}-${mm}-${dd}`;
    }
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offset = 80; // Height of fixed navbar
                const targetPosition = targetElement.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize smooth scroll
initSmoothScroll();

// Fix for iOS viewport height
function fixVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', fixVH);
window.addEventListener('orientationchange', fixVH);
fixVH();

// Add responsive table handling
function initResponsiveTables() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        const wrapper = document.createElement('div');
        wrapper.className = 'table-responsive-wrapper';
        wrapper.style.overflowX = 'auto';
        wrapper.style.webkitOverflowScrolling = 'touch';

        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
    });
}

// Initialize responsive tables
initResponsiveTables();

// Prevent zoom on mobile
document.addEventListener('touchstart', function (event) {
    if (event.touches.length > 1) {
        event.preventDefault();
    }
}, { passive: false });

let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);