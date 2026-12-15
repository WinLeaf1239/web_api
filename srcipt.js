const text = document.getElementById('fact-text');
let showOnlyBookmarks = false;

function getList(arr) {
    if (!arr || arr.length === 0) {
        return 'Нет данных';
    }
    return arr.join(', ');
}

function toggleDetails(btn) {
    let info = btn.nextElementSibling;

    if (info.hidden) {
        info.hidden = false;
        btn.textContent = 'Скрыть';
    } else {
        info.hidden = true;
        btn.textContent = 'Подробнее';
    }
}

function toggleBookmark(btn) {
    let card = btn.closest('.card');
    card.classList.toggle('bookmarked');

    if (card.classList.contains('bookmarked')) {
        btn.textContent = 'В закладках ★';
    } else {
        btn.textContent = 'В закладки ☆';
        if (showOnlyBookmarks) {
            card.hidden = true;
        }
    }
}

function filterBookmarks(headerBtn) {
    let allCards = document.querySelectorAll('.card');
    showOnlyBookmarks = !showOnlyBookmarks;

    if (showOnlyBookmarks) {
        headerBtn.textContent = 'Показать все';
        for (let card of allCards) {
            if (!card.classList.contains('bookmarked')) {
                card.hidden = true;
            }
        }
    } else {
        headerBtn.textContent = 'Закладки';
        for (let card of allCards) {
            card.hidden = false;
        }
    }
}

async function Disney() {
    try {
        let response = await fetch('https://api.disneyapi.dev/character');
        let result = await response.json();
        
        for (let item of result.data) {
            let films = getList(item.films);
            let tvShows = getList(item.tvShows);
            let videoGames = getList(item.videoGames);
            let allies = getList(item.allies);
            let enemies = getList(item.enemies);

            let picture = item.imageUrl ? item.imageUrl : 'https://placehold.co/320x250?text=Нет+фото';

            text.innerHTML += `
                <div class="card">
                    <button class="bookmark-btn" onclick="toggleBookmark(this)">В закладки ☆</button>
                    <img src="${picture}" class="card-image" alt="картинка персонажа">
                    <h3>${item.name || 'Имя неизвестно'}</h3>
                    
                    <button class="details-btn" onclick="toggleDetails(this)">
                        Подробнее
                    </button>
                    
                    <div class="card-details" hidden>
                        <p><strong>ID:</strong> ${item._id || 'нет данных'}</p>
                        <p><strong>Фильмы:</strong> ${films}</p>
                        <p><strong>Сериалы:</strong> ${tvShows}</p>
                        <p><strong>Игры:</strong> ${videoGames}</p>
                        <p><strong>Союзники:</strong> ${allies}</p>
                        <p><strong>Враги:</strong> ${enemies}</p>
                    </div>
                </div>
            `;
        }
    }
    catch(error) {
        console.log("Произошла ошибка:", error);
        text.innerHTML = '<p>Не удалось загрузить данные</p>';
    }
}

Disney();
