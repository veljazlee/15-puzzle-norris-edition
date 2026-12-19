import { showAbout, aboutToggle } from '../../tools/gameData';
import ja from '../../assets/ja.webp';
import email from '../../assets/email.webp';
import github from '../../assets/github.webp';
import styles from './About.module.css';

function About() {
    const { icon, about, contact, copyrights, close } = styles;
    return <Show when = {showAbout()}>
            <div class = {`column overlay ${about} fontRoboto` }>
                <img alt = 'author image' src = {ja} class = {styles.img}/>
                <p>
                    A plastic 15 puzzle was a childhood gift from my dad, and I stayed up far too late trying to solve it. 
                    Now I’ve turned those memories into this web game and tribute to a famous actor. 
                    It is a small project built around nostalgia, logic, and craft. Enjoy!
                </p>
                <div class = {`column ${contact}`}>
                    <a href = 'mailto:grcakveljko@gmail.com'><img src = {email} class = {icon}/>grcakveljko@gmail.com</a>
                    <a href = 'https://github.com/veljazlee/15-puzzle-norris-edition' target = '_blank'><img src = {github} class = {icon}/>GitHub repo</a>
                </div>
                <span class = {copyrights}>&#169 veljazlee industries</span>
                <button type = 'bitton' class = {close} aria-label='close about' onClick = {aboutToggle}/>
           </div>
        </Show>
}

export default About;