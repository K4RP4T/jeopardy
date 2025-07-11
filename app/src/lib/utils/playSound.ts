export default function playSound(soundFile: string): void {
    const sound = new Audio(soundFile);
    sound.volume = 0.4;
    sound.play().catch((error) => {
        console.error('Error playing sound:', error);
    });
}