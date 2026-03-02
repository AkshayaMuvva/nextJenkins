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

interface Product {
    productId: number;
    quantity: number;
}

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: Product[];
}

interface Parameters {
    id: string;
}

export default async function UserCartsPage({ params }: { params: Promise<Parameters> }) {
    const { id } = await params;
    
    const usersResponse = await fetch("https://fakestoreapi.com/users");
    const users: User[] = await usersResponse.json();
    const user = users.find((u: User) => u.id === parseInt(id));

    const cartsResponse = await fetch("https://fakestoreapi.com/carts");
    const allCarts: Cart[] = await cartsResponse.json();
    const userCarts = allCarts.filter((cart: Cart) => cart.userId === parseInt(id));


    if (!user) {
        return (
            <div>
                <div>
                    <h1 >User not found</h1>
                    <Link href="/users" >
                        ← Back to Users
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div>
               
                <h1 className="text-3xl">{user.name.firstname} {user.name.lastname}'s Carts    </h1>
                <p className="text-2xl">Username: {user.username}</p>

                {userCarts.length === 0 ? (
                    <div>
                        <p>No carts found for this user.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {userCarts.map((cart: Cart) => (
                            <div key={cart.id}>
                                <div>
                                    <hr></hr>
                                    <h2>Cart {cart.id}</h2>
                                    <p>
                                        <span className="font-medium">Ordered:</span> {new Date(cart.date).toLocaleDateString()}
                                    </p>
                                </div>
                                
                                <div>
                                    <h3>Products:</h3>
                                    {cart.products && cart.products.length > 0 ? (
                                        <div>
                                            <table className="w-full border-collapse border border-gray-300">
                                                <thead>
                                                    <tr>
                                                        <th className="border border-gray-300 px-4 py-2">Product ID</th>
                                                        <th className="border border-gray-300 px-4 py-2">Quantity</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {cart.products.map((product: Product) => (
                                                        <tr key={product.productId}>
                                                            <td className="border border-gray-300 px-4 py-2">{product.productId}</td>
                                                            <td className="border border-gray-300 px-4 py-2">{product.quantity}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p>No products in this cart.</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                <br></br>
                 <Link href="/users">
                    ← Back to Users
                </Link>
            </div>
        </div>
    );
}
