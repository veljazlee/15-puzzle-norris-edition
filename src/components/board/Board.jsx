import styles from './Board.module.css';
import Tile from '../tile/Tile';
import { tilesObjects, pauseOn, newGameStarted } from  '../../tools/gameData';

function Board() {
    
    const tiles = tilesObjects.map((item) => <Tile data = {item}/>);

    return <div class = {styles.board} data-pauseOn = {pauseOn()} data-newGameStarted = {newGameStarted()}>
            {tiles}      
    </div>
}

export default Board;