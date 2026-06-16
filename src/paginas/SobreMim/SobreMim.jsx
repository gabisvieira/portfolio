import PostModelo from "../../Componentes/PostModelo/PostModelo"
import fotoCapa from '../../assets/sobre_mim_capa.png';
import minhaFoto from '../../assets/minhaFoto.jpg'
import styles from './SobreMim.module.css';

const SobreMim = () => {
  return (
    <PostModelo
      fotoCapa={fotoCapa}
      titulo="Sobre Mim"
    >
      <h3 className={styles.subtitulo}>
        Gabriela Vieira Martinez
      </h3>

      <img
        className={styles.fotoSobreMim}
        src={minhaFoto}
        alt="Foto da Gabriela"
      />

      <p className={styles.paragrafo}>
        Apaixonada por tecnologia, criatividade e novos desafios, estou construindo minha jornada no mundo do desenvolvimento enquanto transformo ideias em projetos reais.
        Cada linha de código representa uma oportunidade de aprender, evoluir e criar algo incrível.
        Sou movida pela curiosidade, pela vontade de crescer e pela busca constante de novos conhecimentos. Aqui você encontrará um pouco sobre quem eu sou, meus projetos e tudo o que estou construindo ao longo dessa caminhada.
        Obrigada pela visita e espero que você goste de conhecer um pouco mais sobre mim!
      </p>
    </PostModelo>
  );
};

export default SobreMim