import Button from '../button/Button';
import styles from './NewGameButton.module.css';
import { newGameBtnHandler, win } from '../../tools/gameData';
function NewGameButton() {
   
    return <Button class = {styles.newGameButton} onClick = {newGameBtnHandler} glowSignal = {win}>
        NEW GAME
    </Button>
}

export default NewGameButton;