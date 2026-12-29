// Builds the chart from the rows of the dataset
function makeChart(cement) {
  const rangeStart = 64;
  const rangeEnd = new Date().getFullYear() - 1899;
  const rangeLabels = cement.map(function(d) {return d.Year}).slice(rangeStart, rangeEnd);
  const rangeOne = cement.map(function(d) {return d.Real_price_over}).slice(rangeStart, rangeEnd);
  const rangeTwo = cement.map(function(d) {return d.Cement_mt}).slice(rangeStart, rangeEnd);

  Chart.defaults.font.size = 12;
  new Chart('cement', {
    type: 'bar',  // default for bar+line mixed
    data: {
      labels: rangeLabels,
      datasets: [
        {
          label: 'Precio real sobreponderado',
          type: 'line',
          data: rangeOne,
          yAxisID: 'yLeft',               // ← correct axis
          backgroundColor: 'white',
          borderColor: 'black',
          borderWidth: 1.2,
          pointStyle: 'circle',
          pointRadius: 3,
          fill: false
        },
        {
          label: 'Consumo de cemento (Tm)',
          type: 'bar',
          yAxisID: 'yRight',
          data: rangeTwo,
          backgroundColor: ctx =>
            ctx.parsed.y >= 0
              ? 'rgb(255, 153, 0, 1)'
              : 'rgba(255, 153, 0, 1)',
          borderColor: ctx =>
            ctx.parsed.y >= 0
              ? 'rgb(0, 0, 0, 1)'
              : 'rgba(0, 0, 0, 1)',
          categoryPercentage: 1,
          borderWidth: 1,
        },
      ]
    },
    options: {
      plugins: {
        datalabels: false,
    tooltip: {
      callbacks: {
        label(ctx) {
                  const label = ctx.dataset.label || '';
                  let value = ctx.parsed.y;

                  // Only format this one dataset’s value
                  if (label === 'Consumo de cemento (Tm)' ||
                      label === 'Precio real sobreponderado') {
                    // toLocaleString adds thousand separators; force 0 decimals
                    value = Number(value).toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    });
                  } else if (label === '...') {
                    // two decimals
                    value = value.toFixed(2);
                  }
                  // For all others, leave as-is (or format differently)
                  return `${label}: ${value}`;
                },
            }
          }
        },
      responsive: true,
      scales: {
        x: {
          stacked: true,
          ticks: {
            maxRotation: 90,
            minRotation: 90,
            beginAtZero: true,
          }
        },
        yLeft: {
          type: 'linear',
          position: 'left',
          stacked: false,
          ticks: { beginAtZero: true }
        },
        yRight: {
          type: 'linear',
          position: 'right',
          stacked: false,
          ticks: { beginAtZero: true, }
        }
      }
    }
  });
}

// Load the dataset (shared by all charts on the page) and draw the chart
loadCsv(SPAIN_STATS_CSV)
  .then(makeChart);
