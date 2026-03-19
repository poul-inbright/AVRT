window.avrt = {
    baseURL     : 'http://localhost:3000/avrt/cgi/',
    imageDir    : 'static/',
    imageURL    : 'http://localhost/avrt/',
    loginURL    : 'http://localhost/avrt/login/index.html',
    startURL    : 'http://localhost/avrt/editor/index.html',
    getDataURL  : 'http://localhost:3000/avrt/cgi/get_products',
    uploadURL   : 'http://localhost:3000/avrt/cgi/save_products',
    loginCGIURL : 'http://localhost:3000/avrt/cgi/login',

    i18n : {
        ukr : {
            "NAME": "Назва",
            "ITEMS": "Товари",
            "ITEM": "Товар",
            "CODE": "Код",
            "QTY": "Кількість",
            "INTRO": "Виберіть товар з сайдбару або додайте новий щоб почати редагування/перегляд.",
            "REMOVE": "Видалити",
            "ADD": "Додати",
            "FILE": "Файл",
            "LINK": "Посилання",
            "PHOTO": "Фото",
            "SEARCH": "Пошук",
            "OPEN_LIST": "Відкрити список товарів",
            "SAVE": "Зберегти",
            "SETTINGS": "Налаштування",
            "LOGOUT": "Вийти",
            "PROFILE": "Профіль",
            "CLEAR_ALL": "Очистити все",
            "EDITOR": "Редактор",
            "GAME_NAME": "Тренувальник",
            "QUESTION": "Скільки штук в упаковці?",
            "FINISH": "Фініш",
            "RESULT": "Результат",
            "PLAY_AGAIN": "Грати знову",
            "PLAY": "Грати",
            "Q_REMOVE_ITEM": "Видалити цей товар?",
            "CANCEL": "Скасувати",
            "CONFIRM_OPERATION": "Підтвердіть операцію",
            "LANGUAGE": "Мова"
        },
        eng : {
            "NAME": "Name",
            "ITEMS": "Items",
            "ITEM": "Item",
            "CODE": "Code",
            "QTY": "Quantity",
            "INTRO": "Choose an item from the sidebar or add a new one to start editing.",
            "REMOVE": "Remove",
            "ADD": "Add",
            "FILE": "File",
            "LINK": "Link",
            "PHOTO": "Photo",
            "SEARCH": "Search",
            "OPEN_LIST": "Open the item list",
            "SAVE": "Save",
            "SETTINGS": "Settings",
            "LOGOUT": "Log out",
            "PROFILE": "Profile",
            "CLEAR_ALL": "Clear all",
            "EDITOR": "Editor",
            "GAME_NAME": "Trainer",
            "QUESTION": "How many units in the package?",
            "FINISH": "Finish",
            "RESULT": "Result",
            "PLAY_AGAIN": "Play again",
            "PLAY": "Play",
            "Q_REMOVE_ITEM": "Remove this item?",
            "CANCEL": "Cancel",
            "CONFIRM_OPERATION": "Confirm operation",
            "LANGUAGE": "Language"
        }
    },
    commonAuthGateway: function(){
        const auth = localStorage.getItem('avrt_auth');
        if (!auth) {
            window.location.href = avrt.loginURL; // Standard redirect
        }
        return JSON.parse(auth)
    }
};

