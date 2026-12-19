import styles from './Header.module.css';
import { aboutToggle } from '../../tools/gameData';
function Header() {
    return <div class = {`row ${styles.header} fontRubik`}>
            15 PUZZLE: Norris Edition
            <button class = {styles.aboutBtn} onClick = {aboutToggle}>ABOUT</button>
          </div>
}

export default Header;