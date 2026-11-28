"use client";

import { useState } from "react";
import styles from "./todo.module.css";

type List = {
  id: number;
  name: string;
  completed: boolean;
};
// export function todolist({ title }: todolistProps) {}
const Todo = () => {
  const [title, setTitle] = useState("");
  const [lists, setLists] = useState<List[]>([]);
  const handleAdd = () => {
    if (!title.length) return;
    const newList = {
      id: Date.now(),
      name: title,
      completed: false,
    };
    setTitle("");
    setLists([...lists, newList]);
  };
  const handleTick = (id: number) => {
    setLists(
      lists.map((item) => {
        if (item.id === id) {
          return {
            id: item.id,
            name: item.name,
            completed: !item.completed,
          };
        } else {
          return item;
        }
      }),
    );
  };
  const handleDelete = (id: number) => {
    setLists(
      lists.filter((item) => {
        if (item.id === id) {
          return false;
        } else {
          return true;
        }
      }),
    );
  };
  //const getValue = (e) => {
  // console.log(e);
  //setTitle(e.target.value);
  //};

  return (
    <main className={styles.container}>
      <h1> Tasks </h1>
      <ul className={styles.list}>
        {lists.map((list) => (
          <li className={styles.item} key={list.id}>
            {list.name}
            <button onClick={() => handleDelete(list.id)}> Delete</button>
            <input
              type="checkbox"
              checked={list.completed}
              onChange={() => handleTick(list.id)}
            />
          </li>
        ))}
      </ul>
      <input
        className={styles.taskInput}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        //   onChange={getValue}
        //   onChange={(e) => getValue(e)}
      />
      <button className={styles.add} onClick={handleAdd}>
        {" "}
        Add{" "}
      </button>
    </main>
  );
};
export default Todo;
