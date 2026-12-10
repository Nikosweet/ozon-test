class Wheel extends HTMLElement {
    connectedCallback() {
        const wheel = document.createElement('div');
        wheel.className = 'wheel';

        this.append(wheel);
    }
}

customElements.define("wheel-component", Wheel);