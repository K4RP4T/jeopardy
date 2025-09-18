const embedUrl = (url: string): string => {
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
            return (
                'https://www.youtube.com/embed/' +
                (urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop() || '')
            );
        }
    } catch (error) {
        console.error(error);
        return '';
    }
    return '';
};

export default embedUrl;