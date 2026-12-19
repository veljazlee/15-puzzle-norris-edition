import styles from './Button.module.css';


function Button(props) {
    
    const classes = `${styles.button} ${props.class}`
    return <button type = 'button' onClick = {props.onClick} class = {classes} data-glow = {props.glowSignal()}>
        {props.children}
    </button>
}

export default Button;