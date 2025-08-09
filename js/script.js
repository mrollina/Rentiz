const burger = document.querySelector('.menu-icon');
const menu = document.querySelector('.menu');
const body = document.body

if (burger && menu) {
    burger.addEventListener ('click', () => {
        burger.classList.toggle('_active');
        menu.classList.toggle('_active');
        body.classList.toggle('_lock');

    })
}


//__FILTEER DROPDOWN___

const filter = document.querySelector('.filter');

if (filter) {
    const items = filter.querySelectorAll ('.block-fliter')

    items.forEach(item => {
        item.addEventListener('click', event => {
            item.querySelector('.block-filter_dropdown').classList.toggle('_active');
             item.querySelector('.block-filter_icon').classList.toggle('_active');      
             
             if (event.target.classList.contains('block-filter_item')) {
                    item.querySelector('.block-filter_value').textContent = event.target.textContent;                    
             }
        })
    })
}
