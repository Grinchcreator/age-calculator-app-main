// Wait for the page to load before doing anything
document.addEventListener('DOMContentLoaded', function() {
    // Grab all the elements we need
    const dayField = document.getElementById('day');
    const monthField = document.getElementById('month');
    const yearField = document.getElementById('year');
    const calculateBtn = document.getElementById('submit-btn');
    
    // Error message elements
    const dayErrorMsg = document.getElementById('day-error');
    const monthErrorMsg = document.getElementById('month-error');
    const yearErrorMsg = document.getElementById('year-error');
    
    // Where we'll show the results
    const resultYears = document.getElementById('years');
    const resultMonths = document.getElementById('months');
    const resultDays = document.getElementById('days');

    // Check if the date actually makes sense
    function isValidDate(day, month, year) {
        let allGood = true;
        
        // Clear any previous errors first
        dayErrorMsg.style.display = 'none';
        monthErrorMsg.style.display = 'none';
        yearErrorMsg.style.display = 'none';
        dayField.style.borderColor = '';
        monthField.style.borderColor = '';
        yearField.style.borderColor = '';

        // Check day (1-31)
        if (!day || day < 1 || day > 31) {
            dayErrorMsg.textContent = 'Please enter a valid day (1-31)';
            dayErrorMsg.style.display = 'block';
            dayField.style.borderColor = 'hsl(0, 100%, 67%)';
            allGood = false;
        }

        // Check month (1-12)
        if (!month || month < 1 || month > 12) {
            monthErrorMsg.textContent = 'Please enter a valid month (1-12)';
            monthErrorMsg.style.display = 'block';
            monthField.style.borderColor = 'hsl(0, 100%, 67%)';
            allGood = false;
        }

        // Check year (can't be in the future)
        const currentYear = new Date().getFullYear();
        if (!year || year > currentYear) {
            yearErrorMsg.textContent = 'Year must be in the past';
            yearErrorMsg.style.display = 'block';
            yearField.style.borderColor = 'hsl(0, 100%, 67%)';
            allGood = false;
        }

        // Final check - does this date actually exist? (like February 30th)
        if (allGood) {
            const testDate = new Date(year, month - 1, day);
            if (testDate.getFullYear() !== year || testDate.getMonth() !== month - 1 || testDate.getDate() !== day) {
                dayErrorMsg.textContent = 'This date doesn\'t exist!';
                dayErrorMsg.style.display = 'block';
                dayField.style.borderColor = 'hsl(0, 100%, 67%)';
                allGood = false;
            }
        }

        return allGood;
    }

    // Calculate how old someone is based on their birthdate
    function getAge(birthDay, birthMonth, birthYear) {
        const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
        const today = new Date();

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // If we haven't had our birthday this month yet
        if (days < 0) {
            months--;
            // Get the number of days in the previous month
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // If we haven't had our birthday this year yet
        if (months < 0) {
            years--;
            months += 12;
        }

        return { years, months, days };
    }

    // Make the numbers count up nicely
    function animateResults(finalYears, finalMonths, finalDays) {
        function countUp(element, start, end, duration) {
            let startTime = null;
            
            const updateNumber = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const timePassed = timestamp - startTime;
                const progress = Math.min(timePassed / duration, 1);
                
                const currentValue = Math.floor(progress * (end - start) + start);
                element.textContent = currentValue;
                
                if (progress < 1) {
                    window.requestAnimationFrame(updateNumber);
                }
            };
            
            window.requestAnimationFrame(updateNumber);
        }

        countUp(resultYears, 0, finalYears, 1000);
        countUp(resultMonths, 0, finalMonths, 1000);
        countUp(resultDays, 0, finalDays, 1000);
    }

    // When they click the calculate button
    calculateBtn.addEventListener('click', function() {
        const day = parseInt(dayField.value);
        const month = parseInt(monthField.value);
        const year = parseInt(yearField.value);

        if (isValidDate(day, month, year)) {
            const age = getAge(day, month, year);
            animateResults(age.years, age.months, age.days);
        } else {
            // Show dashes if the date is invalid
            resultYears.textContent = '--';
            resultMonths.textContent = '--';
            resultDays.textContent = '--';
        }
    });

    // Let them press Enter instead of clicking the button
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            calculateBtn.click();
        }
    });

    // Only allow numbers in the date fields
    [dayField, monthField, yearField].forEach(field => {
        field.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    });
});