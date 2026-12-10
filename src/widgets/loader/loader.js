import '@shared/ui/BlockContainer/blockContainer.js';
import '@widgets/loader/components/State/state.js';
import '@widgets/loader/components/Wheel/wheel.js';

class Loader extends HTMLElement { 
        // можно сделать и скелетон, но тут будто бы не требуется (это и так загрузка, будто бы) 
    connectedCallback() {
        const wrapper = document.createElement('block-container');
        const wheel = document.createElement('wheel-component');
        const state = document.createElement('state-component');

        wrapper.append(wheel);
        wrapper.append(state);
        this.append(wrapper);
    }
}

customElements.define('loader-widget', Loader);
