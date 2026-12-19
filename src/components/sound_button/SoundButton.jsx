import { soundOn, toggleSound } from '../../tools/gameData';
import styles from './SoundButton.module.css';
import icon1 from '../../assets/soundOn.png';
import icon2 from '../../assets/soundOff.png';

function SoundButton() {
    return <button type = 'button' onClick = {toggleSound} class = {styles.soundButton} style = {{'background-image': `url(${soundOn() ? icon1 : icon2})`}}>
        
    </button>
}

export default SoundButton;