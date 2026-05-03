const ctx = document.getElementById('earningsChart').getContext('2d');

    const labels = [
      '1 May', '2 May', '4 May', '6 May', '8 May',
      '10 May', '12 May', '14 May', '15 May',
      '17 May', '19 May', '21 May', '22 May',
      '24 May', '26 May', '28 May', '29 May', '31 May'
    ];

    const data = [
      2000, 8000, 12000, 13000, 15000, 14000, 16000, 18000,
      21000, 22000, 24000, 25000, 28000, 30000, 33000,
      34000, 38000, 45000
    ];

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Earnings',
          data: data,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointBackgroundColor: '#fff',
          pointBorderWidth: 2,
          pointBorderColor: '#3b82f6',
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1f2937',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            displayColors: false,
            callbacks: {
              label: (context) => 'PKR ' + context.raw.toLocaleString()
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 50000,
            ticks: {
              stepSize: 10000,
              font: { size: 12 },
              color: '#6b7280',
              callback: (value) => value === 0 ? '0' : (value / 1000) + 'K'
            },
            grid: {
              color: '#e5e7eb',
              lineWidth: 1
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#6b7280',
              font: { size: 12 },
              maxRotation: 0,
              autoSkipPadding: 10
            }
          }
        },
        elements: {
          line: {
            borderJoinStyle: 'round'
          }
        }
      }
    });