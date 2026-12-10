// либа для логгирования всего и вся, что есть на сайте

// сюда бы тайпскрипт
import debounce from '@shared/lib/debounce/debounce.js'

const log = (data) => {
    setTimeout(() => {
        console.log(data, 'отправлена!');
    }, 300)
}

const logger = (nodeName) => {
    const logClick = (data) => {
        log({eventName: 'click', nodeName, data});
    }

    const logInput = debounce((data) => {
            log({'eventName': 'input', nodeName, data})
        }, 
        5000
    );

    return {
        logClick,
        logInput,
    }
}

export default logger;