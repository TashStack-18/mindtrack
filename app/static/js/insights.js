// Insights page: mood chart (Chart.js) and the Mood × Context filter.
(function () {
    const MOOD_NAMES = { 1: 'Very Low', 2: 'Low', 3: 'Okay', 4: 'Good', 5: 'Great' };
    const COLORS = { good: '#5BDDB0', okay: '#F7E64A', low: '#7CC4FF' }; // match .lg-* / .dot-* in journal_insights.css
    const groupOf = (v) => (v >= 3.5 ? 'good' : v >= 2.5 ? 'okay' : 'low');

    // --- Chart -----------------------------------------------------------------
    const dataEl = document.getElementById('mood-series');
    const canvas = document.getElementById('moodChart');
    if (dataEl && canvas) {
        const series = JSON.parse(dataEl.textContent);
        if (typeof window.Chart === 'undefined') {
            canvas.hidden = true;
            canvas.parentElement.querySelector('.in-chart-fallback').hidden = false;
        } else {
            const values = series.map((p) => p.value); // null = no check-in (left as a gap)
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const mono = { family: "'Martian Mono', ui-monospace, monospace", size: 11, weight: '600' };
            const draw = () => new window.Chart(canvas, {
                type: 'line',
                data: {
                    labels: series.map((p) => p.short),
                    datasets: [{
                        label: 'Recorded mood',
                        data: values,
                        spanGaps: false,
                        tension: 0,
                        borderColor: '#141414',
                        borderWidth: 3,
                        borderJoinStyle: 'miter',
                        pointStyle: 'rect',
                        pointRadius: values.map((v) => (v === null ? 0 : 7)),
                        pointHoverRadius: 9,
                        pointBorderWidth: 3,
                        pointBorderColor: '#141414',
                        pointBackgroundColor: values.map((v) => (v === null ? 'transparent' : COLORS[groupOf(v)])),
                        fill: false,
                    }],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: reduce ? false : { duration: 700, easing: 'easeOutQuart' },
                    layout: { padding: { top: 14, right: 16, left: 4, bottom: 2 } },
                    scales: {
                        y: {
                            min: 0.6, max: 5.4,
                            border: { color: '#141414', width: 3 },
                            ticks: { stepSize: 1, callback: (v) => MOOD_NAMES[v] || '', color: '#3F3A4D', font: mono },
                            grid: { color: 'rgba(20, 20, 20, .14)', lineWidth: 1.5 },
                        },
                        x: {
                            border: { color: '#141414', width: 3 },
                            ticks: { color: '#3F3A4D', autoSkip: true, autoSkipPadding: 14, maxRotation: 0, font: mono },
                            grid: { display: false },
                        },
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#141414', titleColor: '#fff', bodyColor: '#fff',
                            titleFont: mono, bodyFont: { family: "'Bricolage Grotesque', sans-serif", size: 13, weight: '700' },
                            cornerRadius: 6, displayColors: false, padding: 10,
                            callbacks: {
                                title: (items) => series[items[0].dataIndex].label,
                                label: (item) => {
                                    const p = series[item.dataIndex];
                                    const lines = [`Mood: ${p.moods.join(', ')}`];
                                    if (p.count > 1) lines.push(`${p.count} check-ins (average ${p.value})`);
                                    if (p.contexts.length) lines.push(`Contexts: ${p.contexts.join(', ')}`);
                                    return lines;
                                },
                            },
                        },
                    },
                },
            });
            // Wait for the webfonts so the canvas does not paint fallback labels.
            (document.fonts ? document.fonts.ready : Promise.resolve()).then(draw);
        }
    }

    // --- Mood × Context filter --------------------------------------------------
    const filter = document.querySelector('.mt-filter');
    if (filter) {
        const cards = [...document.querySelectorAll('.in-ctx')];
        const empty = document.querySelector('.in-matrix-empty');
        const names = { good: 'Good or Great', okay: 'Okay', low: 'Low or Very Low' };
        filter.addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-filter]');
            if (!btn) return;
            const group = btn.dataset.filter;
            filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            let visible = 0;
            cards.forEach((card) => {
                const show = group === 'all' || Number(card.dataset[group]) > 0;
                card.hidden = !show;
                if (show) visible += 1;
                card.querySelectorAll('.in-ctx-row').forEach((row) => {
                    row.classList.toggle('is-dim', group !== 'all' && row.dataset.group !== group);
                });
            });
            empty.hidden = visible > 0;
            empty.textContent = visible ? '' : `No entries with a context were recorded as ${names[group]} in this period.`;
        });
    }
})();
