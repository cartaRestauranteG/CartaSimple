document.addEventListener('DOMContentLoaded', () => {

    const menuData = {
        bebidas: {
            title: 'Bebidas',
            items: [
                { name: 'Caña de Cerveza', price: '2.50€' },
                { name: 'Copa de Vino Tinto', price: '3.00€' },
                { name: 'Copa de Vino Blanco', price: '3.00€' },
                { name: 'Refresco (Cola, Limón, Naranja)', price: '2.80€' },
                { name: 'Agua Mineral', price: '2.00€' },
                { name: 'Café Solo', price: '1.50€' },
                { name: 'Café con Leche', price: '1.80€' },
            ]
        },
        tapas: {
            title: 'Tapas',
            items: [
                { name: 'Patatas Bravas', price: '5.50€' },
                { name: 'Calamares a la Romana', price: '8.00€' },
                { name: 'Croquetas de Jamón (6 uds)', price: '7.50€' },
                { name: 'Ensaladilla Rusa', price: '6.00€' },
                { name: 'Pimientos de Padrón', price: '5.00€' },
                { name: 'Tabla de Quesos', price: '12.00€' },
            ]
        },
        carta: {
            title: 'Platos de la Carta',
            items: [
                { name: 'Entrecot de Ternera (300g)', price: '18.50€' },
                { name: 'Solomillo al Whisky', price: '16.00€' },
                { name: 'Parrillada de Verduras', price: '12.50€' },
                { name: 'Bacalao a la Vizcaína', price: '17.00€' },
                { name: 'Hamburguesa New Park', price: '13.50€' },
                { name: 'Lasaña de Carne', price: '11.00€' },
            ]
        }
    };

    const menuContainer = document.getElementById('menu-container');
    const buttons = {
        bebidas: document.getElementById('btn-bebidas'),
        tapas: document.getElementById('btn-tapas'),
        carta: document.getElementById('btn-carta'),
    };

    function displayCategory(category) {
        // Limpiar el contenedor
        menuContainer.innerHTML = '';

        // Actualizar el botón activo
        Object.values(buttons).forEach(button => button.classList.remove('active'));
        buttons[category].classList.add('active');

        const categoryData = menuData[category];

        // Añadir título de la categoría
        const titleElement = document.createElement('h2');
        titleElement.className = 'menu-category-title';
        titleElement.textContent = categoryData.title;
        menuContainer.appendChild(titleElement);

        // Añadir items del menú
        categoryData.items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'menu-item';

            const nameElement = document.createElement('span');
            nameElement.className = 'item-name';
            nameElement.textContent = item.name;

            const priceElement = document.createElement('span');
            priceElement.className = 'item-price';
            priceElement.textContent = item.price;

            itemElement.appendChild(nameElement);
            itemElement.appendChild(priceElement);
            menuContainer.appendChild(itemElement);
        });
    }

    // Añadir listeners a los botones
    buttons.bebidas.addEventListener('click', () => displayCategory('bebidas'));
    buttons.tapas.addEventListener('click', () => displayCategory('tapas'));
    buttons.carta.addEventListener('click', () => displayCategory('carta'));

    // Mostrar la primera categoría por defecto al cargar la página
    displayCategory('bebidas');
});