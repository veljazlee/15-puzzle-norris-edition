import { showOverlay, closeOverlay } from '../../tools/gameData';
import Modal from '../modal/Modal';


function Overlay(props) {
    
    return <Show when = {showOverlay()}>
          <div class = {`column overlay fontBungee`} onClick = {closeOverlay}>
                <Modal/>
          </div>
        </Show>
}

export default Overlay;