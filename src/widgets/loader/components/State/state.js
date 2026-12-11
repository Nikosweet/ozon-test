import '@shared/ui/Input/input.js'
import '@shared/ui/Switch/switch.js'
import '@shared/ui/ListContainer/listContainer.js'

import valueInput from '@features/api/loader/valueInput.js'
import animateClick from '@features/api/loader/animateClick.js'
import hideClick from '@features/api/loader/hideClick.js'


class State extends HTMLElement {
    connectedCallback() {
        const list = document.createElement('list-container');

        // const media = window.matchMedia('(orientation: landscape)'); // learn.javascript.ru

        // const updateDirection = () => {
        //     list.setAttribute('direction', media.matches ? 'column' : 'row');
        // }

        // updateDirection();

        // media.onchange = updateDirection;

        const value = document.createElement('beautiful-input');
        const animate = document.createElement('beautiful-switch');
        const hide = document.createElement('beautiful-switch');
        
        // Вообще может быть стоит использовать dataset.control вместо id, но не будет же 2 таких компонента на странице :)
        value.id = 'value'; 
        value.setAttribute('label', 'Value');
        value.oninput = valueInput;
        value.setAttribute('value', '75'); // Можно сделать двусвязность, но и так норм пока что.

        animate.id = 'animate';
        animate.setAttribute('label', 'Animate');
        animate.onchange = animateClick;

        hide.id = 'hide';
        hide.setAttribute('label', 'Hide');
        hide.onchange = hideClick;

        list.append(value, animate, hide);
        this.append(list)
    }
}

customElements.define("state-component", State);