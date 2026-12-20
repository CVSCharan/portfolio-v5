import { db } from "@/src/prisma/db";
import Link from "next/link";
import { deleteBlog } from "@/src/actions/blogs";

export default async function AdminBlogsPage() {
  const blogs = await db.orm.public.BlogPost.all();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Blog Posts</h1>
        <Link href="/admin/blogs/new" className="btn btn-primary btn-sm">
          Add New Post
        </Link>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Tags</th>
              <th className="p-4">Published</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((b) => (
              <tr key={b.id} className="border-b border-border">
                <td className="p-4">{b.title}</td>
                <td className="p-4">{b.slug}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {b.tags?.map((tag) => (
                      <span key={tag} className="badge text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-4">{b.published ? "Yes" : "No"}</td>
                <td className="p-4 flex gap-2">
                  <Link href={`/admin/blogs/${b.id}`} className="text-secondary hover:underline">
                    Edit
                  </Link>
                  <form action={async () => {
                    "use server";
                    await deleteBlog(b.id);
                  }}>
                    <button type="submit" className="text-destructive hover:underline">Delete</button>
                  </form>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-muted-foreground">No blog posts found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
