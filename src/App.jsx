import Board from './components/board/Board';
import ControlPanel from './components/control_panel/ControlPanel';
import Overlay from './components/overlay/Overlay';
import About from './components/about/About';
import Header from './components/header/Header';
import styles from './App.module.css';
import NotificationBoard from './components/notification_board/NotificationBoard';

function App() {

  const { pageContainer, gameContainer } = styles;

  return <>
          <Header/>
          <main>
                <div class = {`row ${pageContainer}`}>
                  <div class = {`column ${gameContainer}`}>
                    <Board/>
                    <ControlPanel/>
                    <NotificationBoard/>
                    <Overlay/>
                    <About/>
                  </div>
                </div> 
  </main>
  </>
}

export default App
