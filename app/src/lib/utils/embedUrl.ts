const embedUrl = (url: string, mute: boolean, loop: boolean): string => {
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
            const videoId = urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop() || 'FUMoXRYwv7c';
            const videoStart = urlObj.searchParams.get('t') || '0';
            const videoMute = mute ? 1 : 0;
            const videoLoop = loop ? 1 : 0;
            return (`https://www.youtube.com/embed/${videoId}?&rel=0&autoplay=1&mute=${videoMute}&loop=${videoLoop}&playlist=${videoId}&start=${videoStart}&enablejsapi=1`);
        } else {
            return (`https://www.youtube.com/embed/FUMoXRYwv7c?&rel=0&autoplay=1&mute=0&loop=1&playlist=FUMoXRYwv7c&start=0&enablejsapi=1`);
        }
    } catch (error) {
        console.error(error);
        return (`https://www.youtube.com/embed/FUMoXRYwv7c?&rel=0&autoplay=1&mute=0&loop=1&playlist=FUMoXRYwv7c&start=0&enablejsapi=1`);
    }
};

export default embedUrl;