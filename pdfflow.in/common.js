// ===== PDFFlow - Common JavaScript =====

// Toast notification function
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast`;
    toast.style.cssText = `
        position: fixed; bottom: 20px; right: 20px; 
        background: ${type === 'success' ? '#10b981' : '#ef4444'}; 
        color: white; padding: 12px 20px; 
        border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        z-index: 1000;
    `;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Hex to RGB converter
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? { 
        r: parseInt(result[1], 16) / 255, 
        g: parseInt(result[2], 16) / 255, 
        b: parseInt(result[3], 16) / 255 
    } : { r: 0, g: 0, b: 0 };
}

// Console log that common.js is loaded
console.log('Common JS loaded successfully');