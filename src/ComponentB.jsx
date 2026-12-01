import { useContext } from "react";
import { UserContext } from "./Countercontext";

function ComponentB() {
    const { users } = useContext(UserContext);

    return (
        <div>
            <h2>Users from Component A</h2>

            {users.map((user) => (
                <div key={user.id}>
                    <h3>{user.firstName} {user.lastName}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
}

export default ComponentB;