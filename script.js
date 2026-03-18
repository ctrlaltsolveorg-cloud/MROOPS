document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Local storage check (taaki refresh par theme delete na ho)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    // Button click par theme toggle karna
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // Hamburger menu toggle logic
    const hamburger = document.getElementById('hamburger');
    const nav = document.querySelector('.navbar nav');

    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    // Dummy Database for Courses and YouTube Video IDs
    const courseData = {
        html: [
            { title: "HTML Introduction", videoId: "qz0aGYrrlhU" },
            { title: "HTML Tags & Attributes", videoId: "kUMe1ly461U" },
            { title: "Forms and Tables", videoId: "pQN-pnXPaVg" }
        ],
        css: [
            { title: "CSS Basics", videoId: "1Rs2ND1ryYc" },
            { title: "Flexbox Tutorial", videoId: "fYq5JZgSksY" }
        ],
        javascript: [
            { title: "JS Variables and Data Types", videoId: "W6NZfCO5SIk" },
            { title: "Functions and Loops", videoId: "N8ap4k_1QEQ" }
        ],
        python: [
            { title: "Python Setup & Basics", videoId: "kqtD5dpn9C8" }
        ],
        c: [ { title: "C Programming Introduction", videoId: "ZSPZob_1TOk" } ],
        cpp: [ { title: "C++ Object Oriented", videoId: "vLnPwxZdW4Y" } ],
        sql: [ { title: "SQL Queries Masterclass", videoId: "HXV3zeJZ1EQ" } ],
        dbms: [ { title: "Database Architecture", videoId: "kBdlM6hNDAE" } ]
    };

    // UI Elements
    const courseGrid = document.getElementById('course-grid');
    const lectureView = document.getElementById('lecture-view');
    const lectureListBody = document.getElementById('lecture-list-body');
    const backBtn = document.getElementById('back-btn');
    const sectionTitle = document.getElementById('section-title');
    
    const videoModal = document.getElementById('video-modal');
    const closeModal = document.getElementById('close-modal');
    const youtubePlayer = document.getElementById('youtube-player');

    // Open Course Lectures
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => {
            const courseKey = card.getAttribute('data-course');
            const courseName = card.querySelector('h3').innerText;
            
            // Build Spreadsheet Rows
            lectureListBody.innerHTML = '';
            if(courseData[courseKey]) {
                courseData[courseKey].forEach(lecture => {
                    // Fetching high quality YouTube thumbnail using videoId
                    const thumbUrl = `https://img.youtube.com/vi/${lecture.videoId}/hqdefault.jpg`;
                    
                    const row = document.createElement('div');
                    row.className = 'spreadsheet-row';
                    row.innerHTML = `
                        <div><img src="${thumbUrl}" class="lecture-thumb" alt="Thumbnail"></div>
                        <div><h4>${lecture.title}</h4></div>
                        <div><button class="play-btn" onclick="playVideo('${lecture.videoId}')">Play ▶</button></div>
                    `;
                    lectureListBody.appendChild(row);
                });
            }

            // Switch Views
            courseGrid.style.display = 'none';
            lectureView.style.display = 'block';
            sectionTitle.innerText = `${courseName} Lectures`;
        });
    });

    // Global function to play video (called inline from generated HTML)
    window.playVideo = function(videoId) {
        youtubePlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        videoModal.classList.add('active');
    };

    // Close Modal
    closeModal.addEventListener('click', () => {
        videoModal.classList.remove('active');
        youtubePlayer.src = ""; // Stop audio/video playing in background
    });

    // Back Button Logic
    backBtn.addEventListener('click', () => {
        lectureView.style.display = 'none';
        courseGrid.style.display = 'grid'; // restore grid layout
        sectionTitle.innerText = "Explore Courses";
    });

    // Mr. oops Eyes Follow Cursor Logic
    const eyes = document.querySelectorAll('.css-logo .eye');
    const logo = document.querySelector('.css-logo');

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Calculate center of the logo itself
        const logoRect = logo.getBoundingClientRect();
        const logoCenterX = logoRect.left + logoRect.width / 2;
        const logoCenterY = logoRect.top + logoRect.height / 2;
        
        // Find distance between mouse pointer and logo center
        const deltaX = mouseX - logoCenterX;
        const deltaY = mouseY - logoCenterY;
        
        // Use trigonometry to find the exact angle for the eyes to look
        const angle = Math.atan2(deltaY, deltaX);
        
        // Cap the distance at 3 pixels maximum
        const distance = Math.min(3, Math.sqrt(deltaX * deltaX + deltaY * deltaY) / 10);
        
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        eyes.forEach(eye => {
            eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });

    // Mr. oops Speech Bubble Logic
    const speechBubble = document.getElementById('oops-bubble');
    let bubbleTimer;

    function showMessage(msg, duration) {
        speechBubble.textContent = msg;
        speechBubble.classList.add('show');
        
        clearTimeout(bubbleTimer);
        bubbleTimer = setTimeout(() => {
            speechBubble.classList.remove('show');
        }, duration);
    }

    // Random bich-bich me disturb karne ka logic
    setInterval(() => {
        if (!speechBubble.classList.contains('show') && Math.random() > 0.6) {
            const messages = ["hey..!", "hey", "psst..!", "look here!"];
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            showMessage(randomMsg, 1200); // 1.2 second me jaldi se fade
        }
    }, 4000); // Har 4 second me chance check karega

    // Pointer aane par oops bolne ka logic
    logo.addEventListener('mouseenter', () => {
        showMessage('oops!😶‍🌫️', 2000); // Hover par 2 second tak show hoga
    });

    // Pointer hatne par turant message hatane ka logic
    logo.addEventListener('mouseleave', () => {
        clearTimeout(bubbleTimer);
        speechBubble.classList.remove('show');
    });
});