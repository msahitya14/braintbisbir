document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navigation Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            
            // Remove active state from all nav items and views
            navItems.forEach(nav => nav.classList.remove('active'));
            viewSections.forEach(view => view.classList.remove('active'));
            
            // Add active state to clicked nav item and target view
            item.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- Upload Simulation Logic ---
    const dropZone = document.getElementById('dropZone');
    const uploadText = document.getElementById('uploadText');
    const uploadSubtext = document.getElementById('uploadSubtext');
    const analyzeBtn = document.getElementById('analyzeBtn');

    dropZone.addEventListener('click', simulateUpload);

    function simulateUpload() {
        // Change UI to reflect success
        dropZone.style.backgroundColor = '#e8f8f5'; // Success green background
        dropZone.style.borderColor = 'var(--success-green)';
        
        uploadText.innerHTML = '✓ DICOM Files Uploaded & Anonymized';
        uploadText.style.color = 'var(--success-green)';
        
        uploadSubtext.innerHTML = 'Ready for cloud processing.';
        
        // Reveal the "Run Filter" button
        analyzeBtn.style.display = 'block';
    }
});

// Helper function to switch views programmatically (used by buttons)
// Helper function to switch views programmatically
function switchView(viewId) {
    // 1. Hide all view sections
    document.querySelectorAll('.view-section').forEach(view => {
        view.classList.remove('active');
    });
    
    // 2. Show the target view section
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
    }

    // 3. Manage sidebar active states
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    const targetNav = document.querySelector(`.nav-item[data-target="${viewId}"]`);
    
    // If a sidebar link exists for this view, highlight it. 
    if(targetNav) {
        targetNav.classList.add('active');
    }
}

// --- "View Report" Dashboard Integration ---
function loadPatientReport(patientId, btnElement) {
    // 1. Save original button text
    const originalText = btnElement.innerText;
    
    // 2. Change button to show a loading state
    btnElement.innerText = 'Fetching...';
    btnElement.disabled = true;
    btnElement.style.opacity = '0.7';

    // 3. Simulate a brief server delay (800 milliseconds)
    setTimeout(() => {
        // Update the title on the Results page to match the clicked patient
        document.getElementById('reportPatientTitle').innerText = 'Diagnostic Report: ' + patientId;
        
        // Switch the screen to the Results view
        switchView('results');
        
        // Reset the button back to normal so it's ready if the user goes back
        btnElement.innerText = originalText;
        btnElement.disabled = false;
        btnElement.style.opacity = '1';
    }, 800);
}