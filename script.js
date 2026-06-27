// ======================================
// GENRE BREAKDOWN CHART
// ======================================

const genreCtx = document.getElementById('genreChart');

new Chart(genreCtx, {
    type: 'bar',

    data: {
        labels: [
            'Animation',
            'Crime',
            'Sci-Fi',
            'Action',
            'Drama',
            'Thriller',
            'Comedy'
        ],

        datasets: [{
            data: [2, 6, 6, 6, 21, 7, 2],

            backgroundColor: [
                '#8FE7E7',
                '#FFC107',
                '#A4F4C3',
                '#D8A7FF',
                '#9FC4FF',
                '#F7A6A6',
                '#EAC6A2'
            ],

            borderRadius: 6
        }]
    },

    options: {

        indexAxis: 'y',

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            x: {
                grid: {
                    color: '#222'
                },

                ticks: {
                    color: '#999'
                }
            },

            y: {
                grid: {
                    display: false
                },

                ticks: {
                    color: '#999'
                }
            }
        }
    }
});


// ======================================
// RATING CHARTS
// ======================================

let chart;

const ctx = document.getElementById('ratingChart');

createDistributionChart();

function createDistributionChart() {

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: 'bar',

        data: {
            labels: ['6.5', '7.0', '7.5', '8.0', '8.5', '9.0'],

            datasets: [{
                data: [3, 5, 15, 8, 15, 4],
                backgroundColor: '#ffbf00',
                borderRadius: 6,
                barThickness: 40
            }]
        },

        options: {
            plugins: {
                legend: { display: false }
            },

            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#999' }
                },

                y: {
                    grid: { color: '#222' },
                    ticks: { color: '#999' }
                }
            }
        }
    });

}

function createTrendChart() {

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: 'line',

        data: {
            labels: ['1970', '1980', '1990', '2000', '2010', '2020'],

            datasets: [{
                data: [7.1, 7.5, 8.0, 8.4, 8.2, 8.7],
                borderColor: '#ffbf00',
                backgroundColor: '#ffbf00',
                tension: 0.4
            }]
        },

        options: {
            plugins: {
                legend: { display: false }
            },

            scales: {
                x: {
                    ticks: { color: '#999' },
                    grid: { display: false }
                },

                y: {
                    ticks: { color: '#999' },
                    grid: { color: '#222' }
                }
            }
        }
    });

}

function createScatterChart() {

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: 'scatter',

        data: {
            datasets: [{
                label: 'Movies',

                data: [
                    { x: 1, y: 7 },
                    { x: 2, y: 8 },
                    { x: 3, y: 7.5 },
                    { x: 4, y: 9 },
                    { x: 5, y: 8.5 },
                    { x: 6, y: 7.8 }
                ],

                backgroundColor: '#ffbf00'
            }]
        },

        options: {
            plugins: {
                legend: { display: false }
            },

            scales: {
                x: {
                    ticks: { color: '#999' },
                    grid: { color: '#222' }
                },

                y: {
                    ticks: { color: '#999' },
                    grid: { color: '#222' }
                }
            }
        }
    });

}

function showChart(type, event) {

    document
        .querySelectorAll('.chart-btn')
        .forEach(btn => btn.classList.remove('active'));

    event.target.classList.add('active');

    if (type === 'distribution') {
        createDistributionChart();
    }

    if (type === 'trend') {
        createTrendChart();
    }

    if (type === 'scatter') {
        createScatterChart();
    }

}
// Genre Filter

const genreButtons = document.querySelectorAll(".genre-btn");
const movieRows = document.querySelectorAll("tbody tr");

genreButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active button highlight
        genreButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedGenre = button.getAttribute("data-genre");

        movieRows.forEach(row => {

            // Get movie genre from table
            const movieGenre =
                row.querySelector(".genre").classList[1];

            if (
                selectedGenre === "all" ||
                movieGenre === selectedGenre
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

});
