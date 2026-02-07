// Selecting DOM elements
const password = document.getElementById('password');
const toggleBtn = document.getElementById('toggleBtn');
const checkBtn = document.getElementById('checkSecurityBtn');
const resultsArea = document.getElementById('resultsArea');
const strengthBar = document.getElementById('strength-bar');
const statusText = document.getElementById('statusText');
const crackTime = document.getElementById('crackTime');
const card = document.querySelector('.card');

let isSecure = false;

// 1. Password Visibility Toggle (Eye Icon)
toggleBtn.addEventListener('click', () => {
    const isPass = password.type === 'password';
    password.type = isPass ? 'text' : 'password';
    toggleBtn.textContent = isPass ? '🔒' : '👁️';
});

// 2. Main Analysis Logic
password.addEventListener('input', () => {
    const val = password.value;
    
    // Requirements Logic
    const rules = {
        length: val.length >= 8,
        upper: /[A-Z]/.test(val),
        num: /[0-9]/.test(val),
        special: /[^A-Za-z0-9]/.test(val)
    };

    let score = 0;
    Object.keys(rules).forEach(rule => {
        const el = document.querySelector(`[data-rule="${rule}"]`);
        if (rules[rule]) {
            el.classList.add('met');
            score++;
        } else {
            el.classList.remove('met');
        }
    });

    // Check if fully secure
    isSecure = (score === 4);

    // 3. Dynamic Neon UI Feedback
    const neonColors = {
        none: { border: '#30363d', glow: 'none' },
        weak: { border: '#ff3131', glow: '0 0 20px rgba(255, 49, 49, 0.3)' },
        medium: { border: '#d29922', glow: '0 0 20px rgba(210, 153, 34, 0.3)' },
        secure: { border: '#39ff14', glow: '0 0 30px rgba(57, 255, 20, 0.5)' }
    };

    if (val.length === 0) {
        card.style.borderColor = neonColors.none.border;
        card.style.boxShadow = neonColors.none.glow;
    } else if (score < 3) {
        card.style.borderColor = neonColors.weak.border;
        card.style.boxShadow = neonColors.weak.glow;
    } else if (score === 3) {
        card.style.borderColor = neonColors.medium.border;
        card.style.boxShadow = neonColors.medium.glow;
    } else {
        card.style.borderColor = neonColors.secure.border;
        card.style.boxShadow = neonColors.secure.glow;
    }

    // 4. Update Strength Bar and Stats
    const labels = ['CRITICAL', 'WEAK', 'MEDIUM', 'SECURE'];
    const times = ['Instant', 'Minutes', 'Months', 'Centuries'];
    const barColors = ['#ff3131', '#ff5733', '#ffbd33', '#39ff14'];

    strengthBar.style.width = `${(score / 4) * 100}%`;
    strengthBar.style.backgroundColor = barColors[score - 1] || '#30363d';
    statusText.innerText = labels[score - 1] || 'NULL';
    statusText.style.color = barColors[score - 1] || '#8b949e';
    crackTime.innerText = val.length > 0 ? `~${times[score - 1] || 'Seconds'}` : '~0s';

    // Reset button if user changes password to be weak again
    if (!isSecure) {
        resultsArea.classList.remove('visible');
        resultsArea.classList.add('hidden');
        checkBtn.style.transform = 'translate(0, 0)';
        checkBtn.innerText = "Check Security";
        checkBtn.style.borderColor = '#00d2ff';
        checkBtn.style.color = '#00d2ff';
        checkBtn.style.background = 'transparent';
    }
});

// 5. Fleeing Button Interaction (Forced Security Compliance)
checkBtn.addEventListener('mouseover', () => {
    if (!isSecure) {
        // Random displacement for the "runaway" effect
        const x = (Math.random() - 0.5) * 300; 
        const y = (Math.random() - 0.5) * 100; 
        
        checkBtn.style.transform = `translate(${x}px, ${y}px)`;
        checkBtn.style.borderColor = '#ff3131';
        checkBtn.style.color = '#ff3131';
        checkBtn.innerText = "Too Weak!";
    }
});

// 6. Final Verification Click
checkBtn.addEventListener('click', () => {
    if (isSecure) {
        checkBtn.style.transform = 'translate(0, 0)';
        resultsArea.classList.remove('hidden');
        resultsArea.classList.add('visible');
        checkBtn.innerText = "ACCESS GRANTED";
        checkBtn.style.background = '#39ff14';
        checkBtn.style.color = '#000';
        checkBtn.style.borderColor = '#39ff14';
    }
});