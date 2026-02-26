export default function UserList({ users }){
    return(
        <section style={{padding: 12}}>
            <h2>Users</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </section>
    );
}