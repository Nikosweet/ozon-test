import logger from "@features/lib/logger/logger.js"

const { logClick } = logger('animateClick');

const animateClick = (event) => {
    const isActive = event.target.checked;
    const wheel = document.querySelector('wheel-component .wheel');

    wheel.classList.toggle('animated', isActive); // Прикольно, что даже такая штука есть, да?

    logClick({isActive: !isActive})
}

export default animateClick;