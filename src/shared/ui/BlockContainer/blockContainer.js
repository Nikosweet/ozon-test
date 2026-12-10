class BlockContainer extends HTMLElement {
    connectedCallback() {
        const block = document.createElement('section');
        block.className = 'blockContainer'

        /*
            Вообще хочется задавать ширину и высоту через атрибуты, но пока не понял, как правильно это сделать
            Можно в теории выделить размеры s, m, l и к ним написать классы с медиа-запросами
            Но это избыточно, пока что
        */
    }
}

customElements.define('block-container', BlockContainer);