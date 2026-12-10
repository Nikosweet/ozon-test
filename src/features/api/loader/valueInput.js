import logger from "@features/lib/logger/logger.js"

const { logInput } = logger('valueInput');

const valueInput = (event) => {
    const input = event.target;
    const value = Math.min(100, Math.max(0, Number(input.value)));

    input.value = String(value);

    const wheel = document.querySelector('wheel-component .wheel');
    wheel.style.setProperty('--value', `${value}%`);

    logInput({ value });
};

export default valueInput;