import logger from "@features/lib/logger/logger.js"

const { logClick } = logger('hideClick')

const hideClick = (event) => {
    const isActive = event.target.checked;
    const wheel = document.querySelector('wheel-component .wheel');

    wheel.classList.toggle('hidden', isActive);

    logClick({isActive: !isActive})
}

export default hideClick;