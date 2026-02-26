import Header from "./components/Header";
import UserList from "./components/UserList";
import StatePractice from "./components/StatePractice";

export default function App() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];

  return (
    <>
    <Header />
    <UserList users={users} />
    <StatePractice /> 
    </>
  );
}