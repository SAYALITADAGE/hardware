// SwachScan Application JavaScript

// Application Data
const appData = {
    waste_statistics: {
        total_waste_generated: 160038.9,
        collection_efficiency: 95.4,
        waste_treated_percentage: 50,
        landfill_percentage: 18.4,
        unaccounted_percentage: 31.7,
        compliance_affected: 70
    },
    state_compliance: [
        {"state": "Chhattisgarh", "percentage": 100},
        {"state": "Bihar", "percentage": 97},
        {"state": "Gujarat", "percentage": 82},
        {"state": "Haryana", "percentage": 72},
        {"state": "Assam", "percentage": 0}
    ],
    competitors: [
        {"name": "Ajeevi Swachh", "type": "IoT Platform", "limitations": "Limited household integration, High setup cost", "innovation": 4},
        {"name": "Convexicon SSWM", "type": "IoT + GPS", "limitations": "High implementation cost, Complex setup", "innovation": 4},
        {"name": "Aakri (ReSL)", "type": "Mobile App", "limitations": "Limited to recyclables only", "innovation": 3},
        {"name": "WasteConnect", "type": "Mobile App", "limitations": "Very basic functionality", "innovation": 1}
    ],
    demo_users: [
        {"name": "Rajesh Kumar", "ward": "Ward 15", "compliance_score": 85, "total_scans": 127, "points": 1250},
        {"name": "Priya Sharma", "ward": "Ward 12", "compliance_score": 92, "total_scans": 89, "points": 890},
        {"name": "Amit Patel", "ward": "Ward 8", "compliance_score": 78, "total_scans": 156, "points": 1560}
    ],
    ward_data: [
        {"ward": "Ward 1", "households": 850, "compliance_rate": 78, "scans_today": 45},
        {"ward": "Ward 2", "households": 920, "compliance_rate": 85, "scans_today": 62},
        {"ward": "Ward 3", "households": 760, "compliance_rate": 72, "scans_today": 38},
        {"ward": "Ward 4", "households": 1100, "compliance_rate": 90, "scans_today": 78}
    ],
    waste_classification_tips: {
        "wet": "Great! Organic waste perfect for composting. Include food scraps, vegetable peels, and biodegradable materials.",
        "dry": "Perfect! This can be recycled. Include plastic bottles, paper, cardboard, and metal containers.",
        "hazardous": "Caution! Dispose at special collection center. Include batteries, electronic waste, chemicals, and medical waste."
    },
    ulb_metrics: {
        total_households: 15247,
        active_users: 8934,
        daily_scans: 1456,
        avg_compliance: 78.5,
        violations_today: 23,
        collection_efficiency: 94.2
    }
};

// Global variables
let currentUser = null;
let currentSection = 'landing';
let currentULBTab = 'overview';
let complianceChart = null;
let stateChart = null;

// Section Management
function showSection(sectionId) {
    console.log('Showing section:', sectionId);
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show requested section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        console.log('Section changed to:', sectionId);
    } else {
        console.error('Section not found:', sectionId);
    }
}

// Make functions globally available
window.showSection = showSection;
window.citizenLogin = citizenLogin;
window.ulbLogin = ulbLogin;
window.showULBSection = showULBSection;
window.previewImage = previewImage;
window.analyzeWaste = analyzeWaste;
window.returnToDashboard = returnToDashboard;
window.downloadReport = downloadReport;

// Citizen Portal Functions
function citizenLogin(event) {
    event.preventDefault();
    console.log('Citizen login initiated');
    
    const phoneInput = document.getElementById('citizen-phone');
    const phoneNumber = phoneInput.value.trim();
    
    if (phoneNumber.length !== 10 || !/^\d{10}$/.test(phoneNumber)) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    // Simulate login - select random user
    const randomUserIndex = Math.floor(Math.random() * appData.demo_users.length);
    currentUser = appData.demo_users[randomUserIndex];
    console.log('User logged in:', currentUser);
    
    // Update citizen dashboard with user data
    updateCitizenDashboard();
    
    // Show success message and redirect
    showSuccessMessage('Signup successful! Welcome to SwachScan');
    setTimeout(() => {
        showSection('citizen-dashboard');
    }, 1000);
}

function updateCitizenDashboard() {
    if (!currentUser) return;
    
    // Update user name
    const nameEl = document.getElementById('citizen-name');
    if (nameEl) nameEl.textContent = currentUser.name;
    
    // Update stats
    const complianceEl = document.getElementById('compliance-score');
    const scansEl = document.getElementById('total-scans');
    const pointsEl = document.getElementById('points-earned');
    
    if (complianceEl) complianceEl.textContent = currentUser.compliance_score;
    if (scansEl) scansEl.textContent = currentUser.total_scans;
    if (pointsEl) pointsEl.textContent = currentUser.points.toLocaleString();
    
    // Update profile
    const profileNameEl = document.getElementById('profile-name');
    const profileWardEl = document.getElementById('profile-ward');
    
    if (profileNameEl) profileNameEl.textContent = currentUser.name;
    if (profileWardEl) profileWardEl.textContent = currentUser.ward;
}

// Image Upload and Preview
function previewImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const placeholder = document.getElementById('upload-placeholder');
        const preview = document.getElementById('preview-image');
        const analyzeBtn = document.getElementById('analyze-btn');
        
        if (placeholder) placeholder.classList.add('hidden');
        if (preview) {
            preview.src = e.target.result;
            preview.classList.remove('hidden');
        }
        if (analyzeBtn) analyzeBtn.disabled = false;
    };
    reader.readAsDataURL(file);
}

// Waste Analysis Simulation
function analyzeWaste() {
    console.log('Analyzing waste...');
    const analyzeBtn = document.getElementById('analyze-btn');
    
    // Show loading state
    if (analyzeBtn) {
        analyzeBtn.textContent = 'Analyzing...';
        analyzeBtn.disabled = true;
    }
    
    // Simulate AI processing delay
    setTimeout(() => {
        const wasteTypes = ['wet', 'dry', 'hazardous'];
        const randomType = wasteTypes[Math.floor(Math.random() * wasteTypes.length)];
        const confidence = Math.floor(Math.random() * 20) + 80; // 80-99%
        
        // Update results
        const wasteTypeEl = document.getElementById('waste-type');
        const confidenceEl = document.getElementById('confidence');
        const tipsEl = document.getElementById('segregation-tips');
        
        if (wasteTypeEl) {
            wasteTypeEl.textContent = capitalizeFirst(randomType) + ' Waste';
            // Set waste type color
            if (randomType === 'wet') wasteTypeEl.style.color = 'var(--color-success)';
            else if (randomType === 'dry') wasteTypeEl.style.color = 'var(--color-info)';
            else wasteTypeEl.style.color = 'var(--color-error)';
        }
        
        if (confidenceEl) confidenceEl.textContent = confidence + '%';
        if (tipsEl) tipsEl.textContent = appData.waste_classification_tips[randomType];
        
        showSection('waste-results');
    }, 2000);
}

function returnToDashboard() {
    // Update user stats (simulate)
    if (currentUser) {
        currentUser.total_scans += 1;
        currentUser.points += 10;
        updateCitizenDashboard();
    }
    
    // Reset scanner
    resetScanner();
    
    showSection('citizen-dashboard');
}

function resetScanner() {
    const placeholder = document.getElementById('upload-placeholder');
    const preview = document.getElementById('preview-image');
    const analyzeBtn = document.getElementById('analyze-btn');
    const fileInput = document.getElementById('waste-image');
    
    if (placeholder) placeholder.classList.remove('hidden');
    if (preview) {
        preview.classList.add('hidden');
        preview.src = '';
    }
    if (fileInput) fileInput.value = '';
    if (analyzeBtn) {
        analyzeBtn.disabled = true;
        analyzeBtn.textContent = 'Analyze Waste';
    }
}

// ULB Portal Functions
function ulbLogin(event) {
    event.preventDefault();
    console.log('ULB login initiated');
    
    const username = document.getElementById('ulb-username').value.trim();
    const password = document.getElementById('ulb-password').value.trim();
    
    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }
    
    // Simulate login success
    showSuccessMessage('ULB Signup successful! Welcome to Admin Dashboard');
    setTimeout(() => {
        showSection('ulb-dashboard');
        showULBSection('overview');
    }, 1000);
}

function showULBSection(tabId) {
    console.log('Showing ULB section:', tabId);
    
    // Update nav buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    const activeBtn = [...navButtons].find(btn => 
        btn.textContent.toLowerCase().includes(tabId.toLowerCase())
    );
    if (activeBtn) activeBtn.classList.add('active');
    
    // Update tabs
    const tabs = document.querySelectorAll('.ulb-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    const targetTab = document.getElementById(`ulb-${tabId}`);
    if (targetTab) {
        targetTab.classList.add('active');
        currentULBTab = tabId;
        
        // Initialize charts when analytics tab is shown
        if (tabId === 'analytics') {
            setTimeout(initializeCharts, 100);
        }
    }
}

// Chart Initialization
function initializeCharts() {
    initializeComplianceChart();
    initializeStateChart();
}

function initializeComplianceChart() {
    const ctx = document.getElementById('complianceChart');
    if (!ctx) return;
    
    // Destroy existing chart if it exists
    if (complianceChart && typeof complianceChart.destroy === 'function') {
        complianceChart.destroy();
    }
    
    complianceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Compliance Rate (%)',
                data: [65, 68, 72, 75, 78, 76, 78.5],
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

function initializeStateChart() {
    const ctx = document.getElementById('stateChart');
    if (!ctx) return;
    
    // Destroy existing chart if it exists
    if (stateChart && typeof stateChart.destroy === 'function') {
        stateChart.destroy();
    }
    
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'];
    
    stateChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: appData.state_compliance.map(item => item.state),
            datasets: [{
                label: 'Compliance %',
                data: appData.state_compliance.map(item => item.percentage),
                backgroundColor: chartColors,
                borderColor: chartColors.map(color => color),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Report Generation
function downloadReport(reportType) {
    console.log('Downloading report:', reportType);
    showSuccessMessage(`${capitalizeFirst(reportType)} report generated successfully!`);
    
    // Simulate report download
    const reportData = generateReportData(reportType);
    const blob = new Blob([reportData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType}-report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function generateReportData(reportType) {
    let csvContent = '';
    
    switch (reportType) {
        case 'compliance':
            csvContent = 'Ward,Households,Compliance Rate,Daily Scans\n';
            appData.ward_data.forEach(ward => {
                csvContent += `${ward.ward},${ward.households},${ward.compliance_rate}%,${ward.scans_today}\n`;
            });
            break;
        case 'ward':
            csvContent = 'Ward,Performance Score,Status\n';
            appData.ward_data.forEach(ward => {
                const status = ward.compliance_rate >= 80 ? 'Good' : ward.compliance_rate >= 60 ? 'Average' : 'Poor';
                csvContent += `${ward.ward},${ward.compliance_rate}%,${status}\n`;
            });
            break;
        case 'monthly':
            csvContent = 'Metric,Value,Change\n';
            csvContent += `Total Households,${appData.ulb_metrics.total_households},+2.3%\n`;
            csvContent += `Active Users,${appData.ulb_metrics.active_users},+5.1%\n`;
            csvContent += `Average Compliance,${appData.ulb_metrics.avg_compliance}%,-1.2%\n`;
            csvContent += `Daily Scans,${appData.ulb_metrics.daily_scans},+8.7%\n`;
            break;
    }
    
    return csvContent;
}

// Alert Management
function sendAlert() {
    const textarea = document.querySelector('.alert-composer textarea');
    const select = document.querySelector('.alert-options select');
    
    if (!textarea || !select) return;
    
    const message = textarea.value.trim();
    const target = select.value;
    
    if (!message) {
        alert('Please enter an alert message');
        return;
    }
    
    // Add to recent alerts
    const alertList = document.querySelector('.alert-list');
    if (alertList) {
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item';
        alertItem.innerHTML = `
            <div class="alert-content">
                <strong>New Alert</strong>
                <p>${message}</p>
                <span class="alert-time">Just now • ${target}</span>
            </div>
        `;
        
        alertList.insertBefore(alertItem, alertList.firstChild);
    }
    
    // Clear form
    textarea.value = '';
    select.value = 'All Wards';
    
    showSuccessMessage('Alert sent successfully!');
}

// Utility Functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showSuccessMessage(message) {
    console.log('Success:', message);
    
    // Create or update success message element
    let msgEl = document.getElementById('success-message');
    if (!msgEl) {
        msgEl = document.createElement('div');
        msgEl.id = 'success-message';
        msgEl.className = 'success-message';
        document.body.appendChild(msgEl);
        
        // Style the message
        Object.assign(msgEl.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '1000',
            maxWidth: '300px',
            opacity: '0',
            transform: 'translateY(-20px)',
            transition: 'all 0.3s ease'
        });
    }
    
    msgEl.textContent = message;
    msgEl.style.opacity = '1';
    msgEl.style.transform = 'translateY(0)';
    
    // Hide after 3 seconds
    setTimeout(() => {
        msgEl.style.opacity = '0';
        msgEl.style.transform = 'translateY(-20px)';
    }, 3000);
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application initialized');
    showSection('landing');
    
    // Set up event listeners for buttons that might be dynamically created
    setTimeout(() => {
        setupEventListeners();
    }, 500);
});

function setupEventListeners() {
    // Alert button listener
    const alertBtn = document.querySelector('.alert-options .btn--primary');
    if (alertBtn && !alertBtn.hasAttribute('data-listener')) {
        alertBtn.setAttribute('data-listener', 'true');
        alertBtn.addEventListener('click', sendAlert);
    }
    
    // File input listener
    const fileInput = document.getElementById('waste-image');
    if (fileInput && !fileInput.hasAttribute('data-listener')) {
        fileInput.setAttribute('data-listener', 'true');
        fileInput.addEventListener('change', previewImage);
    }
}

// Simulated Real-time Updates
function startRealTimeUpdates() {
    setInterval(() => {
        if (currentSection !== 'ulb-dashboard') return;
        
        // Update daily scans count
        const dailyScansEl = document.querySelector('.metric-card .metric-number');
        if (dailyScansEl) {
            const currentScans = parseInt(dailyScansEl.textContent.replace(',', ''));
            const newScans = currentScans + Math.floor(Math.random() * 3);
            dailyScansEl.textContent = newScans.toLocaleString();
        }
        
        // Update compliance rates slightly
        const complianceBars = document.querySelectorAll('.compliance-fill');
        complianceBars.forEach(bar => {
            const currentWidth = parseInt(bar.style.width);
            const change = (Math.random() - 0.5) * 2; // ±1%
            const newWidth = Math.max(60, Math.min(95, currentWidth + change));
            bar.style.width = newWidth + '%';
            
            // Update text
            const text = bar.parentElement.querySelector('.compliance-text');
            if (text) {
                text.textContent = Math.round(newWidth) + '%';
            }
        });
    }, 30000); // Update every 30 seconds
}

// Start real-time updates
startRealTimeUpdates();

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // ESC to go back
    if (e.key === 'Escape') {
        if (currentSection === 'citizen-dashboard') {
            showSection('citizen-login');
        } else if (currentSection === 'ulb-dashboard') {
            showSection('ulb-login');
        } else if (currentSection.includes('citizen-') || currentSection.includes('waste-')) {
            showSection('citizen-dashboard');
        }
    }
    
    // Tab navigation for ULB dashboard
    if (currentSection === 'ulb-dashboard') {
        const tabs = ['overview', 'analytics', 'reports', 'alerts'];
        const currentIndex = tabs.indexOf(currentULBTab);
        
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            showULBSection(tabs[currentIndex - 1]);
        } else if (e.key === 'ArrowRight' && currentIndex < tabs.length - 1) {
            showULBSection(tabs[currentIndex + 1]);
        }
    }
});

// Window resize handler for charts
window.addEventListener('resize', function() {
    if (complianceChart && typeof complianceChart.resize === 'function') {
        complianceChart.resize();
    }
    if (stateChart && typeof stateChart.resize === 'function') {
        stateChart.resize();
    }
});