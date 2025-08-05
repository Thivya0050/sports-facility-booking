// Facility pricing data
const facilityPricing = {
    swimming: { name: 'Swimming Pool x1', price: 80, marketPrice: 100 },
    football: { name: 'Football Fields x2', price: 120, marketPrice: 150 },
    tennis: { name: 'Tennis Court x3 + Slazenger Tennis Balls (pack of 3)', price: 150, marketPrice: 200 },
    volleyball: { name: 'Volleyball Court x3', price: 90, marketPrice: 120 }
};

// DOM elements
const facilitySelect = document.getElementById('facility');
const dateInput = document.getElementById('date');
const timeSelect = document.getElementById('time');
const costBreakdown = document.getElementById('costBreakdown');
const totalCostElement = document.getElementById('totalCost');
const bookingForm = document.getElementById('bookingForm');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    setupDateRestrictions();
    setupFormValidation();
    setupCostCalculation();
    setupSocialShareButtons();
});

// Set up date restrictions (weekends only)
function setupDateRestrictions() {
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 1); // Start from tomorrow
    
    // Set minimum date
    dateInput.min = minDate.toISOString().split('T')[0];
    
    // Set maximum date (3 months from now)
    const maxDate = new Date(today);
    maxDate.setMonth(today.getMonth() + 3);
    dateInput.max = maxDate.toISOString().split('T')[0];
    
    // Add event listener to restrict to weekends
    dateInput.addEventListener('change', function() {
        const selectedDate = new Date(this.value);
        const dayOfWeek = selectedDate.getDay();
        
        if (dayOfWeek !== 0 && dayOfWeek !== 6) { // 0 = Sunday, 6 = Saturday
            alert('Please select a weekend date (Saturday or Sunday)');
            this.value = '';
        }
    });
}

// Set up form validation
function setupFormValidation() {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Simulate booking submission
            submitBooking();
        }
    });
    
    // Real-time validation
    const inputs = bookingForm.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Validate individual field
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remove existing error styling
    field.classList.remove('error');
    
    // Check if field is required and empty
    if (field.hasAttribute('required') && !value) {
        field.classList.add('error');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('error');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            field.classList.add('error');
            return false;
        }
    }
    
    return true;
}

// Clear field error on input
function clearFieldError(e) {
    e.target.classList.remove('error');
}

// Validate entire form
function validateForm() {
    const requiredFields = bookingForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Set up cost calculation
function setupCostCalculation() {
    facilitySelect.addEventListener('change', updateCostCalculation);
    timeSelect.addEventListener('change', updateCostCalculation);
}

// Update cost calculation
function updateCostCalculation() {
    const selectedFacility = facilitySelect.value;
    const selectedTime = timeSelect.value;
    
    if (!selectedFacility) {
        costBreakdown.innerHTML = '<p>Select a facility to see pricing</p>';
        totalCostElement.textContent = '$0';
        return;
    }
    
    const facility = facilityPricing[selectedFacility];
    const basePrice = facility.price;
    const marketPrice = facility.marketPrice;
    const discount = marketPrice - basePrice;
    const discountPercentage = Math.round((discount / marketPrice) * 100);
    
    const costHTML = `
        <div class="cost-item">
            <strong>${facility.name}</strong>
            <div class="cost-details">
                <span class="market-price">Market Rate: $${marketPrice}</span>
                <span class="our-price">Our Price: $${basePrice}</span>
                <span class="discount">Discount: $${discount} (${discountPercentage}%)</span>
            </div>
        </div>
    `;
    
    costBreakdown.innerHTML = costHTML;
    totalCostElement.textContent = `$${basePrice}`;
}

// Submit booking (simulated)
function submitBooking() {
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Processing...';
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification('Booking submitted successfully! We will contact you soon.', 'success');
        
        // Reset form
        bookingForm.reset();
        updateCostCalculation();
        
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }, 2000);
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Set up social share buttons
function setupSocialShareButtons() {
    const shareButtons = document.querySelectorAll('.btn-share');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.classList.contains('facebook') ? 'Facebook' :
                           this.classList.contains('whatsapp') ? 'WhatsApp' : 'Instagram';
            
            // Simulate sharing
            showNotification(`Sharing to ${platform}...`, 'info');
        });
    });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .error {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1) !important;
    }
`;
document.head.appendChild(style);

// Add smooth scrolling for navigation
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

// Add form field focus effects
document.querySelectorAll('input, select').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    field.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// Add loading animation for poster image
const posterImage = document.querySelector('.poster-image');
if (posterImage) {
    posterImage.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    
    posterImage.addEventListener('error', function() {
        this.innerHTML = '🏟️ Sports Facilities<br>Poster Placeholder';
        this.style.display = 'flex';
        this.style.alignItems = 'center';
        this.style.justifyContent = 'center';
        this.style.fontSize = '1.5rem';
        this.style.fontWeight = 'bold';
        this.style.textAlign = 'center';
        this.style.lineHeight = '1.4';
    });
} 