class Switch extends HTMLElement {
    connectedCallback() {
        const label = this.getAttribute('label') ?? '';
        this.innerHTML = `
            <label class='switch'>
                <input type='checkbox' class='switch__input' 'role='switch'>
                <span class='switch__background' aria-hidden='true'></span>
                <span class='switch__label'></span>
            </label>
        `

        // Для экранирования label'a вроде <Привет всем!>, было бы удобно ${} :)
        this.querySelector('label').append(label);
    }
}

customElements.define('beautiful-switch', Switch);