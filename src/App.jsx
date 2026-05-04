import Cardapio from "./components/Cardapio";
import styles from  "./components/Cardapio.module.css";

function app() {
    return(
        <>
        <div>
        <div className={styles.app} />
        <div className={styles.container} />
        <Cardapio />
        </div>
        </>
    )
}
export default app;