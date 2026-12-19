import styles from './Tile.module.css';
import sounds from '../../tools/sounds';
import { moves, win, checkForWin, freeField, newGameStarted, setNewGameStarted, coordinates, playSound, pauseOn } from '../../tools/gameData';

function click(pos, signalSetter, signalSetter2) {
    let temp = freeField.value;
    if(moves[pos].includes(temp)) {
        setNewGameStarted(false);
        signalSetter2(true);
        freeField.value = pos;
        signalSetter(temp);
        checkForWin();
    }
}

function Tile(props) {

    const { tileContainer, tile } = styles;

    const { getPos, setPos, tileIsMoving, setTileIsMoving, value } = props.data;
    
    function reactiveStyle() {
        const { x, y } = coordinates[getPos()];
        return {
            'transform' : `translate(calc(${x} * var(--unitSize)), calc(${y} * var(--unitSize)))`
        }
    }

    return <div class = {`${tileContainer} row`} 
                style = {reactiveStyle()}
                onTransitionEnd={
                                    () => {
                                            setTileIsMoving(false);
                                            !newGameStarted() && playSound(sounds.tileSound);  
                                          }
                                }
                >
        <div class = {`row ${tile} fontLemon`} 
             data-onPosition = {!tileIsMoving() && getPos() + 1 === value}
             onClick = {() => !win() && !pauseOn() &&  click(getPos(), setPos, setTileIsMoving)}
             onTransitionEnd = {(ev) => ev.stopPropagation()}
            >
            {value}
        </div>
    </div>
}

export default Tile;