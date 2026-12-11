class ListContainer extends HTMLElement {
    connectedCallback() {
        const list = document.createElement('ul');
        list.className = 'list';
        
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