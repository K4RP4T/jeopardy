export default function playSound(soundFile: string): void {
    new Audio(soundFile).play().catch((error) => {
        console.error('Error playing sound:', error);
    });
}