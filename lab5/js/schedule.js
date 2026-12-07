const table = document.getElementById('schedule-body');
const scheduleStatus = document.getElementById('schedule-status');

async function loadSchedule() {
    try {
        const response = await fetch('http://localhost:8000/schedule', { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const result = await response.json();
        if (!Array.isArray(result.data)) throw new Error('Некорректные данные');
        const rows = result.data.map(item => {
            const row = document.createElement('tr');
            const values = [item.day, item.shop, item.service];
            const classes = ['align-left', 'align-center', 'align-right'];
            for (let i = 0; i < values.length; i++) {
                const cell = document.createElement('td');
                cell.textContent = values[i];
                cell.className = classes[i];
                row.appendChild(cell);
            }
            return row;
        });
        table.replaceChildren(...rows);
        scheduleStatus.textContent = 'График обновлён: ' + new Date().toLocaleTimeString();
    } catch (error) {
        scheduleStatus.textContent = 'Не удалось загрузить график: ' + error.message;
    }
}

loadSchedule();
setInterval(loadSchedule, 10000);
