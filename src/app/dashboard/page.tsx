import Image from "next/image";
import reviews from "@/public/assets/dummy";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white">Reviews Data</h1>
        <div className="mt-10 w-full">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr>
                <th className="border border-gray-300 px-4 py-2">ID</th>
                <th className="border border-gray-300 px-4 py-2">Product ID</th>
                <th className="border border-gray-300 px-4 py-2">Rating</th>
                <th className="border border-gray-300 px-4 py-2">Comment</th>
                <th className="border border-gray-300 px-4 py-2">Reviewer Name</th>
                <th className="border border-gray-300 px-4 py-2">Reviewer Email</th>
                <th className="border border-gray-300 px-4 py-2">Tags</th>
                <th className="border border-gray-300 px-4 py-2">Status</th>
                <th className="border border-gray-300 px-4 py-2">Created At</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id}>
                  <td className="border border-gray-300 px-4 py-2">{review.id}</td>
                  <td className="border border-gray-300 px-4 py-2">{review.productId}</td>
                  <td className="border border-gray-300 px-4 py-2">{review.rating}</td>
                  <td className="border border-gray-300 px-4 py-2">{review.comment}</td>
                  <td className="border border-gray-300 px-4 py-2">{review.reviewer.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{review.reviewer.email}</td>
                  <td className="border border-gray-300 px-4 py-2">{review.tags.join(", ")}</td>  
                  <td className="border border-gray-300 px-4 py-2">{review.status}</td>
                  <td className="border border-gray-300 px-4 py-2">{new Date(review.createdAt).toLocaleString()}</td>
                </tr> 
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
