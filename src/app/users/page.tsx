import Link from "next/link";

interface UserName {
    firstname: string;
    lastname: string;
}

interface User {
    id: number;
    username: string;
    name: UserName;
    email: string;
    phone: string;
}

export default async function UsersPage() {
    const response = await fetch("https://fakestoreapi.com/users");
    const users: User[] = await response.json();

    return (
        <div>
            <div>

                <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr>
                <th className="border border-gray-300 px-4 py-2">Username</th>
                <th className="border border-gray-300 px-4 py-2">Name</th>
                <th className="border border-gray-300 px-4 py-2">Email</th>
                <th className="border border-gray-300 px-4 py-2">Phone</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user: User) => (
                <tr key={user.id}>
                    
                  <td className="border border-gray-300 px-4 py-2"><Link href={`/users/${user.id}`}>{user.username}</Link> </td>
                  <td className="border border-gray-300 px-4 py-2"><Link href={`/users/${user.id}`}>{user.name.firstname} {user.name.lastname}</Link></td>
                  <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                  <td className="border border-gray-300 px-4 py-2">{user.phone}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <Link href={`/users/${user.id}`}>View Carts</Link> 
                  </td>
                </tr> 
              ))}
            </tbody>
          </table>

               
            </div>
        </div>
    );
}

