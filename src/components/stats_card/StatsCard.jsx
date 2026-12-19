import styles from './StatsCard.module.css';

function StatsCard(props) {
    const { text, signal } = props;
    const { p1, statsCard} = styles;
    const classes = `${statsCard} ${props.class}`;
    return <div class = {`column ${classes} fontBungee`}>
        <p>{text}</p>
        <p class = {p1}>{signal()}</p>
    </div>
}

export default StatsCard;