import StatsCard from '../stats_card/StatsCard';
import { totalMoves, setShowNote, showNote } from '../../tools/gameData';
import Button from '../button/Button';

function MoveCounter(props) {
    return <div class = 'column' data-container = 'stats'>
            <StatsCard text = 'MOVES:' signal = {totalMoves} class = {props.class}/>
            <Button onClick = {() => setShowNote((old) => !old)} glowSignal = {() => false}>
                {showNote() ? 'SHOW NOTE' : 'HIDE NOTE'}
            </Button>
    </div>
}

export default MoveCounter;