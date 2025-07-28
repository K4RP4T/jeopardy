const valueToColor = (value: number): string => {
    switch (value) {
        case 200:
            return 'blue';
        case 400:
            return 'green';
        case 600:
            return 'yellow';
        case 800:
            return 'orange';
        case 1000:
            return 'red';
        default:
            return '';
    }
};

export default valueToColor;