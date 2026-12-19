import StatsCard from '../stats_card/StatsCard';
import Button from '../button/Button';
import { togglePauseTimer, pauseOn, time, win }from '../../tools/gameData';

function TimeCounter(props) {
return <div class = 'column' data-container = 'stats'>
            <StatsCard text = 'TIME:' signal = {time} class = {props.class}/>
            <Button  onClick = {togglePauseTimer} glowSignal = {pauseOn}>{pauseOn() ? 'PLAY' : 'PAUSE'}</Button>
        </div>
}

export default TimeCounter;