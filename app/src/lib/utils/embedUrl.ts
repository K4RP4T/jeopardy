const embedUrl = (url: string, mute: boolean, loop: boolean, start: number): string => {
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
            const videoId = urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop() || 'FUMoXRYwv7c';
            const videoStart = Number(urlObj.searchParams.get('start') || urlObj.searchParams.get('t') || start);
            const videoMute = mute ? '1' : '0';
            const videoLoop = loop ? '1' : '0';
            return (`https://www.youtube.com/embed/${videoId}?
                &rel=0
                &autoplay=1
                &mute=${videoMute}
                &loop=${videoLoop}
                &playlist=${videoId}
                ${videoStart <= 0 ? '' : `&start=${videoStart.toString()}`}
                &enablejsapi=1`).replaceAll('\n', '').replaceAll(' ', '');
        } else {
            return (`https://www.youtube.com/embed/FUMoXRYwv7c?&rel=0&autoplay=1&mute=0&loop=1&playlist=FUMoXRYwv7c&enablejsapi=1`);
        }
    } catch (error) {
        console.error(error);
        return (`https://www.youtube.com/embed/FUMoXRYwv7c?&rel=0&autoplay=1&mute=0&loop=1&playlist=FUMoXRYwv7c&enablejsapi=1`);
    }
};

export default embedUrl;