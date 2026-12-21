const billingToggle = document.getElementById('billingToggle');
const monthlyLabel = document.getElementById('monthlyLabel');
const yearlyLabel = document.getElementById('yearlyLabel');
const amounts = document.querySelectorAll('.amount');
const proNote = document.getElementById('proNote');
const teamNote = document.getElementById('teamNote');

function setBillingCycle(isYearly) {
  billingToggle.setAttribute('aria-checked', String(isYearly));
  billingToggle.setAttribute('aria-label', isYearly ? 'Switch to monthly billing' : 'Switch to yearly billing');
  monthlyLabel.classList.toggle('active', !isYearly);
  yearlyLabel.classList.toggle('active', isYearly);

  amounts.forEach((amount) => {
    amount.style.opacity = '0';
    window.setTimeout(() => {
      amount.textContent = isYearly ? amount.dataset.yearly : amount.dataset.monthly;
      amount.style.opacity = '1';
    }, 120);
  });

  proNote.textContent = isYearly ? 'Billed yearly · Save 20%' : 'Billed monthly';
  teamNote.textContent = isYearly ? 'Billed yearly · Save 20%' : 'Billed monthly';
}

billingToggle.addEventListener('click', () => {
  const isYearly = billingToggle.getAttribute('aria-checked') !== 'true';
  setBillingCycle(isYearly);
});
