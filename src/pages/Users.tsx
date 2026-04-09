import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("http://localhost:8081/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-background text-foreground">
      <h1 className="text-3xl font-bold mb-6">Users List</h1>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div className="grid gap-4">
          {users.map(user => (
            <div key={user.id} className="p-4 rounded-lg bg-muted">
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Users;