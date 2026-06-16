import posts from './../../json/posts.json';
import PostCard from '../../Componentes/PostCard/PostCard';
import styles from './Inicio.module.css';

const inicio = () => {
  return (
    <main>
      <ul className={styles.post}>
        {posts.map((post) => (
          <li key={post.id}>
            <PostCard post={post}></PostCard>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default inicio