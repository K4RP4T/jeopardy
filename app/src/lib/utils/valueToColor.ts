import questionValues from "./questionValues";

const valueToColor = (value: number, dailyDouble: boolean): string => {
    if (dailyDouble) {
        return 'gold';
    }
    switch (value) {
        case questionValues[0].value:
            return 'blue';
        case questionValues[1].value:
            return 'green';
        case questionValues[2].value:
            return 'yellow';
        case questionValues[3].value:
            return 'orange';
        case questionValues[4].value:
            return 'red';
        default:
            return '';
    }
};

export default valueToColor;