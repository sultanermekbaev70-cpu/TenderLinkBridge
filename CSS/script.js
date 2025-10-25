// Подключение кошелька
document.getElementById('connectWallet').addEventListener('click', async () => {
    if (window.ethereum) {
        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            // Сокращаем адрес для удобного отображения
            alert(`✅ Кошелёк подключен: ${accounts[0].substring(0, 6)}...${accounts[0].substring(accounts[0].length - 4)}`); 
        } catch (error) {
            alert('❌ Ошибка при подключении кошелька.');
        }
    } else {
        alert('⚠️ MetaMask не найден. Установите расширение.');
    }
});

// Обработчик для кнопки "Подать ставку" (пример)
document.getElementById('addBidBtn').addEventListener('click', () => {
     alert('💸 Открыто окно подачи ставки. Для реального проекта здесь будет вызов смарт-контракта.');
});

// --- Тестовые данные тендера ---
const bids = [
    { name: 'Компания A', amount: 9500, date: '2025-10-22' },
    { name: 'Компания B', amount: 8700, date: '2025-10-23' },
    { name: 'Компания C', amount: 9100, date: '2025-10-23' },
    { name: 'Компания D', amount: 8600, date: '2025-10-24' }
];

// Вывод таблицы
const tbody = document.querySelector('#tenderTable tbody'); 
bids.forEach(bid => {
    // Форматирование числа для отображения
    const formattedAmount = bid.amount.toLocaleString('ru-RU'); 
    const row = `<tr><td>${bid.name}</td><td>$${formattedAmount}</td><td>${bid.date}</td></tr>`;
    tbody.insertAdjacentHTML('beforeend', row);
});

// Определяем победителя (минимальная ставка)
const winner = bids.reduce((min, b) => b.amount < min.amount ? b : min, bids[0]);
const formattedWinnerAmount = winner.amount.toLocaleString('ru-RU');
document.getElementById('winner').innerHTML = `🏆 Победитель тендера: <b>${winner.name}</b> со ставкой <b>$${formattedWinnerAmount} USD</b>`;

// График Chart.js
const ctx = document.getElementById('tenderChart'); 
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: bids.map(b => b.name),
        datasets: [{
            label: 'Ставки (USD)',
            data: bids.map(b => b.amount),
            backgroundColor: ['#5b48f1', '#7163f2', '#8a7df4', '#a296f6'], 
            borderColor: '#4635c4',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: 'Сравнение предложений',
                font: { size: 16 }
            }
        },
        scales: {
            y: { 
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Сумма (USD)'
                }
            }
        }
    }
});