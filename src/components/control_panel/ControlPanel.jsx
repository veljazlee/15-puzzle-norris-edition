import styles from './ControlPanel.module.css';
import MoveCounter from '../move_counter/MoveCounter';
import NewGameButton from '../new_game_button/NewGameButton';
import SoundButton from '../sound_button/SoundButton';
import TimeCounter from '../time_counter/TimeCounter';


function ControlPanel() {

    const { controlPanel, middle, stats } = styles;

    return <div class = {`row ${controlPanel} fontBungee`}>
            <TimeCounter class = {stats}/>
        <div class = {`column ${middle}`}>
            <SoundButton/>
            <NewGameButton/>
        </div>
        <MoveCounter class = {stats}/>
    </div>
}

export default ControlPanel;