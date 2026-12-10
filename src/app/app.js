import '@widgets/loader/loader.js';

class App extends HTMLElement {
    connectedCallback() {
        const main = document.createElement('main');
        const loader = document.createElement('loader-widget');
        
        main.append(loader);
        main.className = 'main';
        this.append(main);
    }
}

customElements.define('root-app', App);