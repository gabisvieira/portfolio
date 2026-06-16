import styles from './Rodape.module.css'
import marcaRegistrada from '../../assets/marca_registrada.svg'

const Rodape = () => {
    return (
        <footer className={styles.rodape}>
            <img src={marcaRegistrada} alt="Marca registrada" />
            Desenvolvido pelos alunos do 3º DEV do Sesi/Senai
        </footer>
    )
}

export default Rodape