import sounds from '../tools/sounds';
import { createEvenPermutation } from "./permutation";
import { createSignal } from 'solid-js';

const {winSound, shuffleSound} = sounds;

const tilesObjects = createEvenPermutation().map((value, index) => {
    const [getPos, setPos] = createSignal(value);
    const [tileIsMoving, setTileIsMoving] = createSignal(false);
    return {
        value: index + 1,
        getPos: getPos,
        setPos: setPos,
        tileIsMoving: tileIsMoving,
        setTileIsMoving: setTileIsMoving
    }
});

const coordinates = [
                        {x:0, y:0}, {x:1, y:0}, {x:2, y:0}, {x:3, y:0},
                        {x:0, y:1}, {x:1, y:1}, {x:2, y:1}, {x:3, y:1},
                        {x:0, y:2}, {x:1, y:2}, {x:2, y:2}, {x:3, y:2},
                        {x:0, y:3}, {x:1, y:3}, {x:2, y:3}, {x:3, y:3},
                    ]

const [win, setWin] = createSignal(false);
const [newGameStarted, setNewGameStarted] = createSignal(false);
const [totalMoves, setTotalMoves] = createSignal(0);
const [time, setTime] = createSignal(0);
const [soundOn, setSoundOn] = createSignal(true);
const [pauseOn, setPauseOn] = createSignal(false);
const [showOverlay, setShowOverlay] = createSignal(false);
const [noteIndex, setNoteIndex] = createSignal(0);
const [jokeIndex, setJokeIndex] = createSignal(0);
const [showNote, setShowNote] = createSignal(false);
const [bestTime, setBestTime] = createSignal(+localStorage.getItem('time'));
const [bestMoves, setBestMoves] = createSignal(+localStorage.getItem('moves'));
const [timeRecord, setTimeRecord] = createSignal(false);
const [movesRecord, setMovesRecord] = createSignal(false);
const [showAbout, setShowAbout] = createSignal(false);




function record() {
    const t = bestTime();
    const m= bestMoves();
    if(t*m === 0) {localStorage.setItem('time', time()); localStorage.setItem('moves', totalMoves()); setBestTime(time()); setBestMoves(totalMoves())}
    if(time() < t) { localStorage.setItem('time', time()); setBestTime(time()); setTimeRecord(true)}
    if(totalMoves() < m) {localStorage.setItem('moves', totalMoves()); setBestMoves(totalMoves()); setMovesRecord(true)}
}




function playSound(sound) {
    soundOn() && sound.play();
}


const freeField = {value: 15}

let interval;
function startTimer() {
    clearInterval(interval);
    interval = setInterval(() => setTime((old) => old + 1), 1000);
}
function stopTimer() {
    clearInterval(interval);
}

function togglePauseTimer() {
    if(win()) return;
    setPauseOn((old) => !old);
    pauseOn() ? stopTimer() : startTimer();
}

startTimer(); //kada se igra ucita prvi put odmah krece timer

function newGame() {
    setWin(false);
    setNoteIndex((old) => old + 1)
    setTotalMoves(0);
    setTime(0);
    setTimeRecord(false);
    setMovesRecord(false);
    startTimer();
    freeField.value = 15;
    setNewGameStarted(true);
    playSound(shuffleSound)
    createEvenPermutation().forEach((item, index) => {

        const { getPos, setPos, setTileIsMoving } = tilesObjects[index];
    
        setTileIsMoving(!(getPos() === item));
        setPos(item);
    });
}

function newGameBtnHandler() {
    if(!win()) {
        stopTimer();
        setShowOverlay(true);
    } else {
        newGame();
    }
}

function checkForWin() {
    setTotalMoves((old) => old + 1);
    setWin(tilesObjects.every((item) => item.getPos() + 1 === item.value));
    if(win()) {
        stopTimer();
        setJokeIndex((old) => old + 1);
        playSound(winSound);
        record();
    }
}

function toggleSound() {
    setSoundOn((old) => !old);
}

function closeOverlay() {
    setShowOverlay(false);
    startTimer();
    setPauseOn(false);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function aboutToggle() {
    setShowAbout((old) => !old);
}



const moves = [
                [1,4],[0,2,5],[1,3,6],[2,7],
                [0,5,8],[1,4,6,9],[2,5,7,10],[3,6,11],
                [4,9,12],[5,8,10,13],[6,9,11,14],[7,10,15],
                [8,13],[9,12,14],[10,13,15],[11,14]
              ];



export {  
         newGame,
         newGameBtnHandler, 
         moves, 
         win,  
         freeField, 
         newGameStarted, 
         setNewGameStarted,
         coordinates,
         tilesObjects, 
         checkForWin,
         totalMoves, 
         time,
         toggleSound,
         soundOn,
         playSound,
         togglePauseTimer,
         pauseOn,
         showOverlay,
         setShowOverlay,
         closeOverlay,
         noteIndex,
         jokeIndex,
         shuffle,
         showNote,
         setShowNote,
         bestTime,
         bestMoves,
         timeRecord,
         movesRecord,
         showAbout,
         aboutToggle
        }