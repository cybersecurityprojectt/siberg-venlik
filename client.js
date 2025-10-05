document.addEventListener('DOMContentLoaded', () => {
    const visitorCountElement = document.getElementById('visitor-count');

    // Sunucudan ziyaretçi sayısını al
    fetch('http://localhost:3000/count')
        .then(response => response.json())
        .then(data => {
            // Sayıyı ekrana yazdır
            visitorCountElement.textContent = data.count;
        })
        .catch(error => {
            console.error('Ziyaretçi sayısı alınamadı:', error);
            visitorCountElement.textContent = 'Hata';
        });
});