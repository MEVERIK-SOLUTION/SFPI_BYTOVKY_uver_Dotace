document.addEventListener('DOMContentLoaded', function() {
  // Initialize interest rate comparison chart
  const programCtx = document.getElementById('programChart').getContext('2d');
  new Chart(programCtx, {
    type: 'bar',
    data: {
      labels: ['Úsporné bytové domy', 'Bytové domy bez bariér', 'Nájemní bydlení'],
      datasets: [{
        label: 'Průměrná úroková sazba [% p.a.]',
        data: [2, 2, 2],
        backgroundColor: [
          'rgba(0, 106, 63, 0.7)',
          'rgba(0, 123, 255, 0.7)',
          'rgba(122, 39, 122, 0.7)'
        ],
        borderColor: [
          'rgba(0, 106, 63, 1)',
          'rgba(0, 123, 255, 1)',
          'rgba(122, 39, 122, 1)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 5,
          title: {
            display: true,
            text: 'Úroková sazba [% p.a.]'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Program SFPI'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.parsed.y + ' %';
            }
          }
        }
      }
    }
  });

  // ROI chart initialisation
  const roiCtx = document.getElementById('roiChart').getContext('2d');
  const roiChart = new Chart(roiCtx, {
    type: 'bar',
    data: {
      labels: ['Dotace', 'Úspora na úroku', 'Úspora na energiích'],
      datasets: [{
        label: 'Přínos (tis. Kč)',
        data: [0, 0, 0],
        backgroundColor: [
          'rgba(0, 106, 63, 0.7)',
          'rgba(255, 193, 7, 0.7)',
          'rgba(23, 162, 184, 0.7)'
        ],
        borderColor: [
          'rgba(0, 106, 63, 1)',
          'rgba(255, 193, 7, 1)',
          'rgba(23, 162, 184, 1)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Hodnota (tis. Kč)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Komponenta'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.parsed.y.toLocaleString('cs-CZ') + ' tis. Kč';
            }
          }
        }
      }
    }
  });

  // Calculator function
  const costInput = document.getElementById('costInput');
  const grantRateInput = document.getElementById('grantRateInput');
  const programRateInput = document.getElementById('programRateInput');
  const marketRateInput = document.getElementById('marketRateInput');
  const energyCostInput = document.getElementById('energyCostInput');
  const energySavingInput = document.getElementById('energySavingInput');
  const calculateBtn = document.getElementById('calculateBtn');
  const resGrant = document.getElementById('res-grant');
  const resLoan = document.getElementById('res-loan');
  const resEnergy = document.getElementById('res-energy');
  const resRoi = document.getElementById('res-roi');
  const calcResults = document.getElementById('calcResults');

  calculateBtn.addEventListener('click', function() {
    const costTis = parseFloat(costInput.value) || 0;
    const grantRate = (parseFloat(grantRateInput.value) || 0) / 100;
    const programRate = (parseFloat(programRateInput.value) || 0) / 100;
    const marketRate = (parseFloat(marketRateInput.value) || 0) / 100;
    const energyCostTis = parseFloat(energyCostInput.value) || 0;
    const energySaving = (parseFloat(energySavingInput.value) || 0) / 100;

    // Convert to currency (Kč) internally by multiplying thousands
    const cost = costTis * 1000;
    const energyCosts = energyCostTis * 1000;

    // Grant amount and loan principal
    const grantAmount = cost * grantRate;
    const loanPrincipal = cost - grantAmount;

    // Annual interest costs (approximate)
    const annualInterestProgram = loanPrincipal * programRate;
    const annualInterestMarket = loanPrincipal * marketRate;
    const interestSavings = annualInterestMarket - annualInterestProgram;

    // Annual energy savings
    const annualEnergySavings = energyCosts * energySaving;

    // Total annual savings (interest + energy)
    const totalAnnualSavings = interestSavings + annualEnergySavings;

    // ROI = annual savings / invested capital (loanPrincipal)
    const roiPercent = loanPrincipal > 0 ? (totalAnnualSavings / loanPrincipal) * 100 : 0;

    // Update result section in thousands
    resGrant.innerHTML = 'Dotace: ' + (grantAmount / 1000).toLocaleString('cs-CZ', {maximumFractionDigits:1}) + ' tis. Kč';
    resLoan.innerHTML = 'Roční úspora na úroku: ' + (interestSavings / 1000).toLocaleString('cs-CZ', {maximumFractionDigits:1}) + ' tis. Kč';
    resEnergy.innerHTML = 'Roční úspora na energiích: ' + (annualEnergySavings / 1000).toLocaleString('cs-CZ', {maximumFractionDigits:1}) + ' tis. Kč';
    resRoi.innerHTML = 'Odhadované ROI: ' + roiPercent.toLocaleString('cs-CZ', {maximumFractionDigits:2}) + ' % p.a.';

    // Show results container
    calcResults.classList.remove('hidden');

    // Update ROI chart
    roiChart.data.datasets[0].data = [
      grantAmount / 1000,
      interestSavings / 1000,
      annualEnergySavings / 1000
    ];
    roiChart.update();
  });
});
