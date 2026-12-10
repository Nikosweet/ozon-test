class Input extends HTMLElement {
    connectedCallback() {
        const label = this.getAttribute('label') ?? '';

        this.innerHTML = `
            <label class="input">
                <input class="input__input" type="number"/>
            </label>
        `
        const input = this.querySelector('.input__input');
        input.value = this.getAttribute('value') ?? '0';
        this.querySelector('label').append(label)
    }
}

customElements.define('beautiful-input', Input);
