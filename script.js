document.addEventListener('DOMContentLoaded', () => {
    // Input Elements
    const personalExpenses = document.getElementById('personal-expenses');
    const businessExpenses = document.getElementById('business-expenses');
    const desiredSavings = document.getElementById('desired-savings');
    const workDays = document.getElementById('work-days');
    const workHours = document.getElementById('work-hours');
    const billablePercent = document.getElementById('billable-percent');

    // Display Value Elements
    const workDaysVal = document.getElementById('work-days-val');
    const workHoursVal = document.getElementById('work-hours-val');
    const billablePercentVal = document.getElementById('billable-percent-val');

    // Result Elements
    const hourlyRateDisplay = document.getElementById('hourly-rate');
    const totalRevenueDisplay = document.getElementById('total-revenue');
    const totalBillableHoursDisplay = document.getElementById('total-billable-hours');
    const savingStatDisplay = document.getElementById('saving-stat');
    const expensesStatDisplay = document.getElementById('expenses-stat');

    const inputs = [personalExpenses, businessExpenses, desiredSavings, workDays, workHours, billablePercent];

    // Format currency
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    };

    const calculate = () => {
        // Values
        const pExp = parseFloat(personalExpenses.value) || 0;
        const bExp = parseFloat(businessExpenses.value) || 0;
        const savings = parseFloat(desiredSavings.value) || 0;
        
        const days = parseInt(workDays.value);
        const hours = parseInt(workHours.value);
        const billable = parseInt(billablePercent.value) / 100;

        // UI Value Updates
        workDaysVal.textContent = `${days} días`;
        workHoursVal.textContent = `${hours} horas`;
        billablePercentVal.textContent = `${billablePercent.value}%`;

        // Core Calculation
        const totalMonthlyGoal = pExp + bExp + savings;
        
        // Assume 4.33 weeks per month for better accuracy than exactly 4
        const weeksPerMonth = 4.33; 
        const totalPotentialHours = days * hours * weeksPerMonth;
        const billableHours = totalPotentialHours * billable;

        const hourlyRate = billableHours > 0 ? totalMonthlyGoal / billableHours : 0;

        // Update Displays
        hourlyRateDisplay.textContent = formatCurrency(hourlyRate);
        totalRevenueDisplay.textContent = formatCurrency(totalMonthlyGoal);
        totalBillableHoursDisplay.textContent = `${Math.round(billableHours)}h`;
        savingStatDisplay.textContent = formatCurrency(savings);
        expensesStatDisplay.textContent = formatCurrency(pExp + bExp);

        // Save to Local Storage
        const data = {
            pExp, bExp, savings, days, hours, billable: billablePercent.value
        };
        localStorage.setItem('freelance_calc_data', JSON.stringify(data));
    };

    // Load from Local Storage
    const loadData = () => {
        const savedData = localStorage.getItem('freelance_calc_data');
        if (savedData) {
            const data = JSON.parse(savedData);
            personalExpenses.value = data.pExp;
            businessExpenses.value = data.bExp;
            desiredSavings.value = data.savings;
            workDays.value = data.days;
            workHours.value = data.hours;
            billablePercent.value = data.billable;
        }
    };

    // Event Listeners
    inputs.forEach(input => {
        input.addEventListener('input', calculate);
    });

    loadData();
    calculate();
});
