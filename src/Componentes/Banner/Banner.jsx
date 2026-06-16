import styles from './Banner.module.css'
import minhaFoto from '../../assets/minhaFoto.jpg'
import circuloColorido from '../../assets/circulo_colorido.png'

const Banner = () => {
    return(
        <div className={styles.banner}>
            <div>
                <h1 className={styles.titulo}>Olá, Mundo!</h1>
                <p className={styles.paragrafo}>
                    Boas vindas ao meu Portfólio. Meu nome é Gabi, aluna do SESI/SENAI e gosto de praia e sorvete entao, e quero ser feliz aprendendo React
                </p>
            </div>

            <div className={styles.imagens}>
                <img
                    className={styles.circuloColorido}
                    src={circuloColorido} alt="Círculo colorido" />
                <img
                    className={styles.minhaFoto}
                    src={minhaFoto} alt="Foto de perfil" />
            </div>
        </div>
)
}

export default Banner