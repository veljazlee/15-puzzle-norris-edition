import styles from './NotificationBoard.module.css';
import { createResource } from 'solid-js';
import { noteIndex, jokeIndex, win, shuffle, showNote,  bestTime, bestMoves, timeRecord, movesRecord} from '../../tools/gameData';
import StatsCard from '../stats_card/StatsCard';
import chuck from '../../assets/chuck.webp';



function NotificationBoard() {
    const [notes] = createResource(() => fetch('/notes/notes.json').then((r) => r.json()));
    const [jokes] = createResource(() => fetch('/jokes/jokes.json').then((r) => r.json()).then((data) => shuffle(data.jokes)));
    
    const { board, note, joke, headLogo, record } = styles;

    return <div class = {`column ${board} fontFlower`}>
              <Show when = {notes() && jokes()}>
                    <div class = {`column ${note}`} data-show = {!win()} data-hideNote = {showNote()}>
                      <p>{notes().notes[noteIndex() % notes().notes.length]}</p>
                    </div>
                    <div class = {`column ${joke}`} data-showJoke = {win()} >
                       <div class = 'row' style = {{width: '100%'}} data-recordTime = {timeRecord()} data-recordMoves = {movesRecord()}>
                           <StatsCard text = 'BEST TIME:' signal = {bestTime} class = {record}/>
                           <img src = {chuck} class = {headLogo}/>
                           <StatsCard text = 'BEST MOVES:' signal = {bestMoves} class = {record}/>
                        </div>
                       <p>{jokes()[jokeIndex() % jokes().length]}</p>
                    </div>
              </Show>
            </div>
        
}

export default NotificationBoard;