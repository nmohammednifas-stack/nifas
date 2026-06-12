/**
 * Mohamed Nifas Portfolio Scripting
 * Interactive Terminal, Matrix Rain, Scroll-Linked progress, Audio synthesizer, Preloader logs.
 */

$(document).ready(function() {
    
    // ==========================================
    // AUDIO SYNTHESIZER (No external files)
    // ==========================================
    let soundEnabled = false;
    
    function playAudio(type) {
        if (!soundEnabled) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            osc.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            const now = ctx.currentTime;
            
            if (type === 'keypress') {
                // Short digital tick sound
                osc.type = 'sine';
                osc.frequency.setValueAtTime(1200, now);
                osc.frequency.exponentialRampToValueAtTime(800, now + 0.03);
                gainNode.gain.setValueAtTime(0.015, now);
                gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.03);
                osc.start(now);
                osc.stop(now + 0.03);
            } else if (type === 'enter') {
                // Execution tone
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.exponentialRampToValueAtTime(1000, now + 0.08);
                gainNode.gain.setValueAtTime(0.03, now);
                gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.08);
                osc.start(now);
                osc.stop(now + 0.08);
            } else if (type === 'alert') {
                // Multi-tone alarm sound
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(220, now);
                osc.frequency.setValueAtTime(440, now + 0.1);
                gainNode.gain.setValueAtTime(0.03, now);
                gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.2);
                osc.start(now);
                osc.stop(now + 0.2);
            } else if (type === 'success') {
                // Success beep chord
                osc.type = 'sine';
                osc.frequency.setValueAtTime(880, now);
                osc.frequency.setValueAtTime(1320, now + 0.08);
                gainNode.gain.setValueAtTime(0.02, now);
                gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.15);
                osc.start(now);
                osc.stop(now + 0.15);
            } else if (type === 'boot') {
                // Heavy tech humming sound
                osc.type = 'sine';
                osc.frequency.setValueAtTime(150, now);
                osc.frequency.exponentialRampToValueAtTime(450, now + 0.4);
                gainNode.gain.setValueAtTime(0.04, now);
                gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.4);
                osc.start(now);
                osc.stop(now + 0.4);
            }
        } catch (e) {
            console.warn("Audio Context block or unsupported browser: ", e);
        }
    }

    // Toggle Sound
    $('#soundToggle').click(function() {
        soundEnabled = !soundEnabled;
        if (soundEnabled) {
            $(this).html('<i class="fas fa-volume-up"></i> SOUND: ON').removeClass('btn-cyber-sm').addClass('btn-cyber-sm-primary');
            playAudio('boot');
        } else {
            $(this).html('<i class="fas fa-volume-mute"></i> SOUND: OFF').removeClass('btn-cyber-sm-primary').addClass('btn-cyber-sm');
        }
    });

    // ==========================================
    // SYSTEM PRELOADER LOGIC
    // ==========================================
    const preloaderLogs = [
        "SYS: RUNNING SECURITY STACK DIAGNOSTIC...",
        "SYS: CONFIGURE ENVIRONMENT KEYS [PASS]",
        "SYS: ESTABLISH CRYPTO ENTROPY LAYER...",
        "SYS: MOUNTING MATRIX ANIMATION STREAM...",
        "SYS: LOAD ASSETS IN SANDBOX [100%]",
        "SYS: HANDSHAKE SUCCESSFUL [ADMIN]",
        "SYS: PROFILE ACQUIRED: MOHAMED NIFAS"
    ];

    let logIndex = 0;
    const $logContainer = $('#preloader-log');
    
    function renderPreloaderLog() {
        if (logIndex < preloaderLogs.length) {
            const entry = $('<div class="log-entry font-monospace"></div>').text(preloaderLogs[logIndex]);
            $logContainer.append(entry);
            $logContainer.scrollTop($logContainer[0].scrollHeight);
            
            // Speed up the preloader bar
            const percent = ((logIndex + 1) / preloaderLogs.length) * 100;
            $('.cyber-loading-bar').css('width', percent + '%');
            
            logIndex++;
            setTimeout(renderPreloaderLog, 300);
        } else {
            // Finished log rendering
            setTimeout(function() {
                $('#preloader').css({
                    'opacity': 0,
                    'visibility': 'hidden'
                });
                playAudio('success');
            }, 600);
        }
    }

    // Begin Preloader simulation
    renderPreloaderLog();

    // ==========================================
    // MATRIX RAIN BACKGROUND SYSTEM
    // ==========================================
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');

    // Resize canvas on resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Characters from numbers, katakana, binary and hex
    const matrixChars = "010101100101010101001001101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*+-=";
    const alphabet = matrixChars.split("");
    
    const fontSize = 14;
    let columns = canvas.width / fontSize;
    
    // Rain columns tracker
    let rainDrops = [];
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }

    function drawMatrix() {
        // Semi-transparent black rect to create fading tail effect
        ctx.fillStyle = 'rgba(5, 8, 22, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Font setup
        ctx.font = fontSize + 'px monospace';
        
        // Loop through drops
        for (let i = 0; i < rainDrops.length; i++) {
            // Select random character
            const text = alphabet[Math.floor(Math.random() * alphabet.length)];
            
            // Alternating green / cyan colors for premium look
            if (i % 5 === 0) {
                ctx.fillStyle = '#00e5ff'; // Cyber blue
                ctx.shadowColor = '#00e5ff';
            } else {
                ctx.fillStyle = '#00ff88'; // Neon green
                ctx.shadowColor = '#00ff88';
            }
            
            ctx.shadowBlur = 1;
            
            const x = i * fontSize;
            const y = rainDrops[i] * fontSize;
            
            ctx.fillText(text, x, y);
            
            // Reset drop to top if it hits bottom or randomly to vary spacing
            if (y > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
        ctx.shadowBlur = 0; // Reset blur for performance
    }

    // Refresh rate setting
    setInterval(drawMatrix, 33);

    // ==========================================
    // STICKY NAVBAR SCROLL EVENT
    // ==========================================
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('#cyberNavbar').addClass('navbar-scrolled');
        } else {
            $('#cyberNavbar').removeClass('navbar-scrolled');
        }
    });

    // ==========================================
    // TYPEWRITER ANIMATION (HERO)
    // ==========================================
    const designations = [
        "Cybersecurity Trainer",
        "Ethical Hacker",
        "MERN Stack Developer",
        "AI Enthusiast"
    ];

    let designationIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const $typewriterEl = $('#typewriter');
    
    function runTypewriter() {
        const currentString = designations[designationIdx];
        
        if (isDeleting) {
            $typewriterEl.text(currentString.substring(0, charIdx - 1));
            charIdx--;
        } else {
            $typewriterEl.text(currentString.substring(0, charIdx + 1));
            charIdx++;
            if (soundEnabled && Math.random() > 0.4) {
                playAudio('keypress');
            }
        }
        
        // Speed control
        let typingSpeed = isDeleting ? 35 : 75;
        
        if (!isDeleting && charIdx === currentString.length) {
            // Wait before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            // Move to next title
            designationIdx = (designationIdx + 1) % designations.length;
            typingSpeed = 500;
        }
        
        setTimeout(runTypewriter, typingSpeed);
    }
    
    // Wait until preloader finishes before typing starts
    setTimeout(runTypewriter, 2500);

    // ==========================================
    // DRAGGABLE INTERACTIVE TERMINAL
    // ==========================================
    const $terminalBody = $('#terminalBody');
    const $terminalInput = $('#terminalInput');

    // Help commands object
    const terminalCommands = {
        'help': 'List of available commands:<br>' +
                '- <span class="neon-blue-text">about</span>: Brief summary of who I am<br>' +
                '- <span class="neon-blue-text">skills</span>: List my tech stack & cybersecurity tools<br>' +
                '- <span class="neon-blue-text">experience</span>: Details on professional trainer role<br>' +
                '- <span class="neon-blue-text">projects</span>: Active repositories & cyber setups<br>' +
                '- <span class="neon-blue-text">contact</span>: Access secure contact endpoints<br>' +
                '- <span class="neon-blue-text">system</span>: Review local environment statistics<br>' +
                '- <span class="neon-blue-text">nmap</span>: Run simulated port analysis on local socket<br>' +
                '- <span class="neon-blue-text">clear</span>: Wipe terminal logs',
        'whoami': 'Subject: Mohamed Nifas<br>Designation: Cybersecurity Specialist & Full Stack Developer<br>Qualification: B.Sc Computer Science from TBML College',
        'about': 'Subject: Mohamed Nifas<br>Designation: Cybersecurity Specialist & Full Stack Developer<br>Qualification: B.Sc Computer Science from TBML College<br>Summary: Cybersecurity Trainer at Livewire. Focused on ethical hacking, pen testing, network security architecture, and developing secure full-stack (MERN) nodes.',
        'skills': 'SKILLS MATRIX ARCHITECTURE:<br>' +
                  '- Cybersecurity: Ethical Hacking (95%), PenTesting (90%), Network Security (92%)<br>' +
                  '- MERN Stack: MongoDB (87%), Express (85%), React (90%), Node (88%)<br>' +
                  '- Programming: JavaScript (92%), CSS3 (95%), Bootstrap (90%), jQuery (85%)<br>' +
                  '- Artificial Intelligence: Machine Learning, AI Applications, Prompt Engineering',
        'experience': 'PROFESSIONAL DISPATCH RECORD:<br>' +
                      'Cybersecurity Trainer at Livewire [ACTIVE DUTY]<br>' +
                      '- Setup vulnerability mapping workshops & pen test grids<br>' +
                      '- Facilitate ethical exploits & firewall audits<br>' +
                      '- Mentor student pools on secure scripting paradigms',
        'projects': 'DEPLOYED PROJECT INDEX:<br>' +
                    '1. AI Threat Detection System: ML anomaly detection on packet traces.<br>' +
                    '2. Vulnerability Scanner: Multi-threaded port auditing tool.<br>' +
                    '3. Secure Authentication: Argon2, session tokens & MFA modules.<br>' +
                    '4. Cybersecurity LMS: CTF challenge engine & training hub.<br>' +
                    '5. MERN Security Dashboard: Local network analytics console.',
        'contact': 'CONTACT SECURE COORDINATES:<br>' +
                   '- Email: <a href="mailto:nifas@example.com" class="neon-blue-text text-decoration-none">nifas@example.com</a><br>' +
                   '- Phone: +91 98765 43210<br>' +
                   '- Github: github.com/mohamednifas<br>' +
                   '- LinkedIn: linkedin.com/in/mohamednifas',
        'system': 'LOCAL CONTAINER SPECS:<br>' +
                  '- OS: CyberGrid Kernel v8.4.1-dist<br>' +
                  '- Shell: Guest Bash v2.4-stable<br>' +
                  '- Host Node: Livewire-Sec-001<br>' +
                  '- Connection: SSL/TLS v1.3 encrypted<br>' +
                  '- Status: <span class="neon-green-text">SECURE</span>',
        'nmap': 'Starting Nmap 7.92 ( https://nmap.org ) at 2026-06-12 10:30 UTC<br>' +
                'Nmap scan report for localhost (127.0.0.1)<br>' +
                'Host is up (0.000084s latency).<br>' +
                'PORT     STATE SERVICE<br>' +
                '22/tcp   <span class="neon-green-text">open</span>  ssh (Secure Shell)<br>' +
                '80/tcp   <span class="neon-green-text">open</span>  http (System Site)<br>' +
                '443/tcp  <span class="neon-green-text">open</span>  https (SSL Encryption)<br>' +
                '3000/tcp <span class="neon-green-text">open</span>  node-dev-port<br>' +
                '27017/tcp <span class="neon-green-text">open</span> mongodb-database<br><br>' +
                'Nmap done: 1 IP address (1 host up) scanned in 0.45 seconds'
    };

    // Listen for Enter key on terminal input
    $terminalInput.on('keydown', function(e) {
        if (e.key === 'Enter') {
            const inputVal = $(this).val().trim().toLowerCase();
            const originalVal = $(this).val().trim();
            $(this).val(''); // Clear input
            
            playAudio('enter');
            
            // Append the line typed by user
            const echoLine = $('<p class="mb-1"></p>');
            echoLine.html('<span class="text-success me-2">nifas-guest$</span>' + escapeHTML(originalVal));
            $terminalBody.find('.terminal-output').append(echoLine);
            
            if (inputVal === 'clear') {
                $terminalBody.find('.terminal-output').empty();
            } else if (inputVal === '') {
                // Empty command, do nothing
            } else if (inputVal === 'hack') {
                runMatrixHackingLog();
            } else if (terminalCommands[inputVal]) {
                const response = $('<p class="mb-2 text-gray"></p>').html(terminalCommands[inputVal]);
                $terminalBody.find('.terminal-output').append(response);
            } else {
                playAudio('alert');
                const errorLine = $('<p class="mb-2 text-danger"></p>').html(
                    'Command \'' + escapeHTML(originalVal) + '\' not found. Type <span class="neon-blue-text">help</span> to view active command indexes.'
                );
                $terminalBody.find('.terminal-output').append(errorLine);
            }
            
            // Auto scroll to bottom
            $terminalBody.scrollTop($terminalBody[0].scrollHeight);
        } else {
            // Keyclick sound
            if (e.key.length === 1) {
                playAudio('keypress');
            }
        }
    });

    function escapeHTML(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // Interactive Hack Mode Easter Egg
    let isHackingAnimation = false;
    function runMatrixHackingLog() {
        if (isHackingAnimation) return;
        isHackingAnimation = true;
        $terminalInput.prop('disabled', true);
        
        let counter = 0;
        const hackingPhrases = [
            "CONNECTING TO REMOTE SHELL HOST...",
            "SUCCESS. ACQUIRING BIND PRIVILEGES...",
            "RUNNING BRUTEFORCE ON HASH (MD5)... [12%]",
            "RUNNING BRUTEFORCE ON HASH (MD5)... [64%]",
            "RUNNING BRUTEFORCE ON HASH (MD5)... [100%]",
            "HASH DECRYPTED: admin:admin1234",
            "BYPASSING INTRUSION DETECTION SYSTEM...",
            "WARNING: FIREWALL TRAP TRIGGERED! REROUTING...",
            "PROXIES ESTABLISHED: NODE_IN -> DE_BERLIN -> UA_KIEV",
            "ROOT SHELL ACCESSED SUCCESSFULLY.",
            "WIPING COMPROMISED SYSTEM LOGGER DATA...",
            "PACKET TRANSMISSION COMPLETE. DISCONNECTING."
        ];
        
        function appendHackingLine() {
            if (counter < hackingPhrases.length) {
                let colorClass = 'text-cyan';
                if (hackingPhrases[counter].indexOf('WARNING') !== -1) {
                    colorClass = 'text-danger';
                    playAudio('alert');
                } else if (hackingPhrases[counter].indexOf('SUCCESS') !== -1 || hackingPhrases[counter].indexOf('COMPLETE') !== -1) {
                    colorClass = 'neon-green-text';
                    playAudio('success');
                } else {
                    playAudio('keypress');
                }
                
                const logLine = $('<p class="mb-1 extra-small font-monospace ' + colorClass + '"></p>').text('>>> ' + hackingPhrases[counter]);
                $terminalBody.find('.terminal-output').append(logLine);
                $terminalBody.scrollTop($terminalBody[0].scrollHeight);
                counter++;
                setTimeout(appendHackingLine, 250);
            } else {
                isHackingAnimation = false;
                $terminalInput.prop('disabled', false);
                $terminalInput.focus();
            }
        }
        
        appendHackingLine();
    }

    // Focus terminal input when clicking inside terminal body
    $terminalBody.on('click', function() {
        $terminalInput.focus();
    });

    // ==========================================
    // INTERSECTION OBSERVERS (Scroll Actions)
    // ==========================================
    
    // Skills progress bars animation
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const $progressBar = $(entry.target);
                const targetWidth = $progressBar.attr('data-width');
                $progressBar.css('width', targetWidth);
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    $('.progress-bar').each(function() {
        progressObserver.observe(this);
    });

    // Achievements Counters Animation
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const $counter = $(entry.target);
                const target = parseInt($counter.attr('data-target'));
                let current = 0;
                const duration = 1500; // 1.5 seconds
                const increment = Math.ceil(target / (duration / 20)); // step amount
                
                const counterTimer = setInterval(function() {
                    current += increment;
                    if (current >= target) {
                        $counter.text(target + "+");
                        clearInterval(counterTimer);
                        playAudio('success');
                    } else {
                        $counter.text(current);
                    }
                }, 20);
                
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    $('.counter-number').each(function() {
        counterObserver.observe(this);
    });

    // ==========================================
    // CONTACT FORM INTERACTION
    // ==========================================
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        const $submitBtn = $(this).find('button[type="submit"]');
        const originalBtnHtml = $submitBtn.html();
        
        playAudio('enter');
        $submitBtn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span> TRANSMITTING DATA PACKETS...');
        
        // Simulate sending telemetry packets
        setTimeout(function() {
            playAudio('success');
            
            // Alert overlay
            alert("TRANSMISSION DEPLOYED. Security team will respond via email channels shortly.");
            
            $('#contactForm')[0].reset();
            $submitBtn.prop('disabled', false).html(originalBtnHtml);
        }, 2000);
    });

    // Handle mock CV Download button click
    $('#downloadCvBtn').on('click', function(e) {
        e.preventDefault();
        playAudio('success');
        
        // Print message in terminal that CV was analyzed/downloaded
        const dlLine = $('<p class="mb-2 text-cyan font-monospace"></p>').html(
            '>>> [RECON TASK] Download request triggered.<br>' +
            '>>> Decrypting CV Payload (Mohamed_Nifas_CV.pdf)... [SUCCESS]<br>' +
            '>>> Secure download pipeline established.'
        );
        $terminalBody.find('.terminal-output').append(dlLine);
        $terminalBody.scrollTop($terminalBody[0].scrollHeight);
        
        // Smooth scroll to About block
        $('html, body').animate({
            scrollTop: $("#about").offset().top - 80
        }, 800);
    });

});
