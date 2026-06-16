import styles from './PostModelo.module.css';

const PostModelo = ({children,  fotoCapa, titulo}) =>{
    return(
        <article className={styles.PostModeloContainer}>
            <div 
            className={styles.fotoCapa}
            style={{backgroundImage: `url(${fotoCapa})`}}
            >
            </div>

            <h2 className={styles.titulo}>
                {titulo}
            </h2>

            <div className={styles.PostConteudoContainer}>
                {children}

            </div>
        </article>
    )
}

export default PostModelo