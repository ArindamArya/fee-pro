import { useEffect, useContext, useState } from "react";
import { UserContext } from "./Countercontext";

function ComponentA() {
    const { setUsers } = useContext(UserContext);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                const response = await fetch("https://dummyjson.com/users");

                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await response.json();

                setUsers(data.users);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, [setUsers]);

    if (loading) return <h2>Loading users...</h2>;
    if (error) return <h2>{error}</h2>;

    return <h2>Data fetched successfully in Component A!</h2>;
}

export default ComponentA;