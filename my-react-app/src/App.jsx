// Note the updated path: ./components/UserList
import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header>
        <h1>User Profiles</h1>
      </header>
      <main>
        {/* React finds the component inside the components folder */}
        <UserList />
      </main>
    </div>
  );
}

export default App;
