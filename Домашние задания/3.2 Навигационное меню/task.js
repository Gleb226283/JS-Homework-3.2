
const menuLinks = Array.from(document.querySelectorAll('.menu__link'));

menuLinks.forEach((link) => {
    link.onclick = function () {
        const menuItem = link.closest('.menu__item');
        const submenu = menuItem.querySelector(':scope > .menu_sub');

        // Если подменю нет, разрешаем переход по ссылке
        if (!submenu) {
            return true;
        }

        // Находим основное меню
        const mainMenu = link.closest('.menu_main');

        // Проверяем, открыто ли подменю
        const isActive = submenu.classList.contains('menu_active');

        // Закрываем все открытые подменю
        const activeSubmenus = mainMenu.querySelectorAll('.menu_sub.menu_active');

        activeSubmenus.forEach((activeSubmenu) => {
            activeSubmenu.classList.remove('menu_active');
        });

        // Открываем подменю, если оно было закрыто
        if (!isActive) {
            submenu.classList.add('menu_active');
        }

        // Отменяем переход по ссылке
        return false;
    };
});
