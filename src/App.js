import React, { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const [page, setPage] = useState("home"); // home, login, signup, todo
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Stockage utilisateurs en dur (pour démo)
  const [users, setUsers] = useState([{ username: "admin", password: "1234" }]);
  const [currentUser, setCurrentUser] = useState(null);

  // Connexion
  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      setError("");
      setPage("todo");
    } else {
      setError("Nom d'utilisateur ou mot de passe incorrect");
    }
  };

  // Création de compte
  const handleSignup = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Veuillez remplir tous les champs");
      return;
    }
    if (users.find((u) => u.username === username)) {
      setError("Nom d'utilisateur déjà utilisé");
      return;
    }
    const newUser = { username, password };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setError("");
    setPage("todo");
  };

  // Déconnexion
  const handleLogout = () => {
    setCurrentUser(null);
    setUsername("");
    setPassword("");
    setPage("home");
  };

  // Fonctions Todo
  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: input.trim() } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text: input.trim(), completed: false },
      ]);
    }
    setInput("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id) => {
    const todoToEdit = todos.find((todo) => todo.id === id);
    setInput(todoToEdit.text);
    setEditId(id);
  };

  return (
    <div className="App">
      {page === "home" && (
        <div className="home-wrapper">
          <h1>Bienvenue</h1>
          <button onClick={() => setPage("login")}>Se connecter</button>
          <button onClick={() => setPage("signup")}>Créer un compte</button>
        </div>
      )}

      {page === "login" && (
        <div className="login-wrapper">
          <h1>Connexion</h1>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Se connecter</button>
          </form>
          {error && <p className="error">{error}</p>}
          <p>
            Pas de compte ?{" "}
            <span className="link" onClick={() => setPage("signup")}>
              Créer un compte
            </span>
          </p>
          <p className="link" onClick={() => setPage("home")}>
            Retour
          </p>
        </div>
      )}

      {page === "signup" && (
        <div className="login-wrapper">
          <h1>Créer un compte</h1>
          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Créer un compte</button>
          </form>
          {error && <p className="error">{error}</p>}
          <p>
            Déjà un compte ?{" "}
            <span className="link" onClick={() => setPage("login")}>
              Se connecter
            </span>
          </p>
          <p className="link" onClick={() => setPage("home")}>
            Retour
          </p>
        </div>
      )}

      {page === "todo" && currentUser && (
        <div className="TodoWrapper">
          <h1>My Todo List ({currentUser.username})</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Déconnexion
          </button>

          <form className="TodoForm" onSubmit={addTodo}>
            <input
              type="text"
              className="todo-input"
              placeholder="Add a task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="todo-btn" type="submit">
              {editId ? "Update" : "Add"}
            </button>
          </form>

          <div className="todo-list">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={`todo-item ${
                  todo.completed ? "completed" : ""
                }`}
              >
                <span onClick={() => toggleComplete(todo.id)}>
                  {todo.text}
                </span>
                <div className="todo-actions">
                  <button onClick={() => editTodo(todo.id)}>Edit</button>
                  <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
