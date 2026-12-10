class ListContainer extends HTMLElement {
    connectedCallback() {
        const list = document.createElement('ul');
        list.className = 'list';
        
        const direction = this.getAttribute('direction') === 'column' ? 'column' : 'row';
        if (direction === 'column') list.classList.add('column');
        else list.classList.add('row');

        const children = [...this.children];

        for(let i = 0; i < children.length; i++) {
            const child = children[i];

            const item = document.createElement('li');
            item.append(child);
            list.append(item);
        }
        this.append(list);
    }
}

customElements.define('list-container', ListContainer);