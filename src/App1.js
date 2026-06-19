import React, { useState, useEffect } from "react";

const API_BASE_URL = 'http://localhost:5000/api/todos';

function App1 () {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState('');

    useEffect (() => {
        fetchTodos ();
    }, []);

    const fetchTodos = async () => {
        try{
            const response = await fetch(API_BASE_URL);
            const data = await response.json();
            setTodos(data);
        }catch(error){
            console.error("Error fetching todos:", error);
        }
    };

    const addTodo = async (e) => {
        e.preventDefault();
        if(!newTodo.trim()) return;

        try{
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {'Content-Type' : 'application/json'},
                body: JSON.stringify( {text : newTodo} )
            });
            const data = await response.json();
            setTodos([...todos, data]);
            setNewTodo('');
        }catch(error){
            console.error("Error adding todo:", error);
        }
    };

    const toggleCompleted = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'PUT' });
      const updatedTodo = await response.json();
      
      setTodos(todos.map(todo => todo._id === id ? updatedTodo : todo));
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

    const deleteTodo = async(id) => {
        try{
            await fetch(`${API_BASE_URL}/${id}`, {method: 'DELETE'});

            setTodos(todos.filter (todo => todo._id !== id) );
        }catch(error){
            console.error("Error deleting todo:", error);
        }
    };

    const styles = {
    container: { maxWidth: '500px', margin: '50px auto', fontFamily: 'sans-serif' },
    header: { textAlign: 'center', color: '#333' },
    form: { display: 'flex', marginBottom: '20px' },
    input: { flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px 0 0 4px', border: '1px solid #ccc' },
    addButton: { padding: '10px 20px', cursor: 'pointer', background: '#28a745', color: 'white', border: 'none', borderRadius: '0 4px 4px 0', fontSize: '16px' },
    list: { listStyle: 'none', padding: 0 },
    listItem: { display: 'flex', alignItems: 'center', padding: '12px', borderBottom: '1px solid #eee' },
    text: (completed) => ({ flex: 1, cursor: 'pointer', textDecoration: completed ? 'line-through' : 'none', color: completed ? '#888' : '#000' }),
    deleteButton: { padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  return(
    <div style = {styles.container} >
        <h2 style = {styles.header} > MERN TO - DO List </h2>

        <form onSubmit= {addTodo} style = {styles.form} >
            <input
            type = "text"
            value = {newTodo}
            onChange = {(e) => setNewTodo (e.target.value)}
            placeholder = "What needs to be done ?"
            style = {styles.input}
            />
            <button type = "submit" style = {styles.addButton} >
                Add
            </button>
        </form>

        <ul style = {styles.list} >
            {todos.map (todo => (
                <li key = {todo._id} style = {styles.listItem} >

                    <span
                    onClick = {() => toggleCompleted (todo._id)}
                    style = {styles.text (todo.completed)}
                    >
                            {todo.text}
                    </span>

                    <button
                    onClick = {() => deleteTodo (todo._id)}
                    style = {styles.deleteButton}
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>

        {todos.length === 0 && <p style = { {textAlign: 'center', color: '#777'} }> No tasks yet. Add one above ! </p>}
    </div>
  );
}

export default App1;