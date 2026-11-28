import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <h1> Welcome to Todo App </h1>
        <p> Organize your tasks and manage your day </p>
        <Link className={styles.button} href="/todolist">
          Todo List
        </Link>
      </div>
    </main>
  );
}
