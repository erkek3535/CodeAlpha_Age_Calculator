// DOM Elements
const ageForm = document.getElementById('ageForm');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
const yearsSpan = document.getElementById('years');
const monthsSpan = document.getElementById('months');
const daysSpan = document.getElementById('days');

// Form Submit Event Listener
ageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    calculateAge();
});

// Input validation on change
dayInput.addEventListener('input', validateDay);
monthInput.addEventListener('input', validateMonth);
yearInput.addEventListener('input', validateYear);

function validateDay() {
    const day = parseInt(dayInput.value);
    if (day < 1 || day > 31) {
        dayInput.setCustomValidity('Day must be between 1 and 31');
    } else {
        dayInput.setCustomValidity('');
    }
}

function validateMonth() {
    const month = parseInt(monthInput.value);
    if (month < 1 || month > 12) {
        monthInput.setCustomValidity('Month must be between 1 and 12');
    } else {
        monthInput.setCustomValidity('');
    }
}

function validateYear() {
    const year = parseInt(yearInput.value);
    const currentYear = new Date().getFullYear();
    if (year < 1900 || year > currentYear) {
        yearInput.setCustomValidity(`Year must be between 1900 and ${currentYear}`);
    } else {
        yearInput.setCustomValidity('');
    }
}

function calculateAge() {
    // Hide previous results and errors
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
    
    // Get input values
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);
    
    // Validate inputs
    if (!day || !month || !year) {
        showError('Please fill in all fields!');
        return;
    }
    
    // Check if date is valid
    if (!isValidDate(day, month, year)) {
        showError('Invalid date! Please enter a valid date.');
        return;
    }
    
    // Create birth date object
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    
    // Check if birth date is in the future
    if (birthDate > today) {
        showError('Birth date cannot be in the future!');
        return;
    }
    
    // Calculate age
    const age = getAge(birthDate, today);
    
    // Display result
    displayResult(age);
}

function isValidDate(day, month, year) {
    // Check basic ranges
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    
    // Days in each month
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    // Check for leap year
    if (isLeapYear(year)) {
        daysInMonth[1] = 29;
    }
    
    // Check if day is valid for the given month
    if (day > daysInMonth[month - 1]) {
        return false;
    }
    
    return true;
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function getAge(birthDate, currentDate) {
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();
    
    // Adjust days if negative
    if (days < 0) {
        months--;
        // Get days in previous month
        const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += previousMonth.getDate();
    }
    
    // Adjust months if negative
    if (months < 0) {
        years--;
        months += 12;
    }
    
    return { years, months, days };
}

function displayResult(age) {
    yearsSpan.textContent = age.years;
    monthsSpan.textContent = age.months;
    daysSpan.textContent = age.days;
    
    resultDiv.classList.remove('hidden');
    
    // Smooth scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorDiv.classList.add('hidden');
    }, 5000);
}

// Add enter key support for inputs
[dayInput, monthInput, yearInput].forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            calculateAge();
        }
    });
});
