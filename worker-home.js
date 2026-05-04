// Initialize Lucide Icons
lucide.createIcons();

// Sidebar Toggle
document.getElementById('open-sidebar')?.addEventListener('click', () => {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
});

document.getElementById('close-sidebar')?.addEventListener('click', () => {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
});

document.getElementById('sidebar-overlay')?.addEventListener('click', () => {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
});

// Initialize Chart
document.addEventListener('DOMContentLoaded', () => {
    const chartElement = document.getElementById('earningsChart');
    if (chartElement) {
        const ctx = chartElement.getContext('2d');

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
    }
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.5s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.m-4, .m-3, .sec').forEach(element => {
    observer.observe(element);
});

// Add fade-in-up animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
