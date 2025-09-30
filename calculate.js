if (document.readyState !== 'loading') {
  detectChanges();
} else {
  document.addEventListener('DOMContentLoaded', detectChanges);
}
function detectChanges() {
  const totalEarnings = document.querySelector('input[name="total-earnings"]');
  const bestWeeks = document.querySelector('input[name="best-weeks"]');
  const benefitRate = document.querySelector('input[name="benefit-rate"]');
  const declaredEarnings = document.querySelector(
    'input[name="declared-earnings"]'
  );
  const calculateButton = document.getElementById('calculate-gross');
  const saveButton = document.getElementById('save');

  totalEarnings.addEventListener('input', updateCalculations);
  bestWeeks.addEventListener('input', updateCalculations);
  benefitRate.addEventListener('input', updateCalculations);
  calculateButton.addEventListener('click', calculate);
  saveButton.addEventListener('click', saveSettings);

  totalEarnings.setAttribute('value', localStorage.getItem('earnings'));
  bestWeeks.setAttribute('value', localStorage.getItem('weeks'));
  benefitRate.setAttribute('value', localStorage.getItem('rate'));
  updateCalculations();

  function calculate() {
    const earnings = Number(totalEarnings?.value);
    const weeks = Number(bestWeeks?.value);
    const rate = Number(benefitRate?.value);
    const declared = Number(declaredEarnings?.value);

    const weekly = Math.round(earnings / weeks);
    const threshold = Math.round(0.9 * weekly);

    const amountOver = Math.max(declared - threshold, 0);
    const amountLeft = declared - amountOver;

    const benefitsPaid = Math.round(rate - amountOver - amountLeft / 2);

    document.getElementById(
      'result'
    ).innerText = `Your gross benefits paid this week are $${Math.max(
      0,
      benefitsPaid
    )}`;
  }

  function saveSettings() {
    localStorage.setItem('earnings', totalEarnings?.value);
    localStorage.setItem('weeks', bestWeeks?.value);
    localStorage.setItem('rate', benefitRate?.value);
    document.getElementById('save').setAttribute('disabled', 'true');
  }

  function updateCalculations() {
    const earnings = Number(totalEarnings?.value);
    const weeks = Number(bestWeeks?.value);
    const rate = Number(benefitRate?.value);
    const declared = Number(declaredEarnings?.value);

    if (
      earnings !== Number(localStorage.getItem('earnings')) ||
      rate !== Number(localStorage.getItem('rate')) ||
      weeks !== Number(localStorage.getItem('weeks'))
    ) {
      console.log('enable save button');
      document.getElementById('save').removeAttribute('disabled');
    } else {
			    document.getElementById('save').setAttribute('disabled', 'true');
		}

    const weekly = Math.round(earnings / weeks);
    const threshold = Math.round(0.9 * weekly);
    const max = Math.round(rate + threshold / 2);

    if (isNaN(weekly) || weekly === Infinity || weekly === 0) {
      document.getElementById('weekly-average').innerText = null;
    } else {
      document.getElementById(
        'weekly-average'
      ).innerText = `Your average weekly earnings were $${weekly}`;
    }

    if (isNaN(threshold) || threshold === Infinity || threshold === 0) {
      document.getElementById('threshold').innerText = null;
    } else {
      document.getElementById(
        'threshold'
      ).innerText = `Your earnings threshold is $${threshold}`;
    }

    if (
      isNaN(max) ||
      max === Infinity ||
      max === 0 ||
      isNaN(rate) ||
      rate === Infinity ||
      rate === 0
    ) {
      document.getElementById('maximum').innerText = null;
    } else {
      document.getElementById(
        'maximum'
      ).innerText = `The maximum earnings you can report before losing benefits for the week is $${
        max - 1
      }`;
    }

    if (
      isNaN(declared) ||
      isNaN(rate) ||
      rate === 0 ||
      isNaN(threshold) ||
      threshold === Infinity ||
      threshold === 0
    ) {
      document
        .getElementById('calculate-gross')
        .setAttribute('disabled', 'true');
    } else {
      document.getElementById('calculate-gross').removeAttribute('disabled');
    }
  }

  return () => {
    totalEarnings.removeEventListener('input', updateCalculations);
    bestWeeks.removeEventListener('input', updateCalculations);
    benefitRate.removeEventListener('input', updateCalculations);
    calculateButton.removeEventListener('click', calculate);
  };
}
