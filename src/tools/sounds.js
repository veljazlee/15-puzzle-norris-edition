import click from '../assets/sounds/click.mp3';
import win from '../assets/sounds/win.mp3';
import shuffle from '../assets/sounds/shuffle.mp3';

const sounds = (() => {
    const tileSound = new Audio(click);
    const winSound = new Audio(win);
    const shuffleSound = new Audio(shuffle);

    return {
        tileSound: tileSound,
        winSound: winSound,
        shuffleSound: shuffleSound
    }
})();

export default sounds;