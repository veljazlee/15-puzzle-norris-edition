import styles from './Modal.module.css';
import Button from '../button/Button';
import { closeOverlay, newGame } from '../../tools/gameData';

function Modal() {
    const { modal, buttons } = styles;
    return <div class = {`column ${modal}`} onClick = {(ev) => {ev.stopPropagation()}}>
                        ARE YOU SURE?
                        <div class = {`row ${buttons}`}>
                              <Button onClick = {() => {closeOverlay();newGame()}} glowSignal = {() => false}>YES</Button>
                              <Button onClick = {closeOverlay} glowSignal = {() => true}>NO</Button>
                        </div>
                </div>
}

export default Modal;