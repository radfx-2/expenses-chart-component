const ctx = document.getElementById('myChart');
const chartsValues  = [6, 10, 13, 8, 6, 10, 5];
const Chartcolors = chartsValues.map(value => {
    if (value >= 13) {
        return "hsl(186, 34%, 65%)"
    }else{
        return "hsl(10, 79%, 65%)";
    }
})



new Chart(ctx, {
    type: 'bar',
    data: {
    labels: [
        'mon',
        'tue',
        'wed',
        'thu',
        'fri',
        'sat',
        'sun'
    ],
    datasets: [{
        label: 'المبيعات',
        data: chartsValues,
        backgroundColor: Chartcolors,
        borderRadius: 3
        

    }]
    },
        options: {

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            y: {

                display: false, // حذف أرقام الجانب

                grid: {
                    display: false // حذف خطوط الشارت
                }

            },

            x: {

                grid: {
                    display: false // حذف الخطوط السفلية
                }

            }

        }

    }
});