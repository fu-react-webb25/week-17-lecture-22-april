import './index.css';

export const StatCard = ({ icon, text, sum, type }) => {
    return (
        <article className={`card card--${type}`}>
            <div className="card__icon-bg">
                <i className={icon}></i>
            </div>
            <h4 className="card__title">{ text }</h4>
            <p className="card__sum">{ sum }</p>
        </article>
    )
}