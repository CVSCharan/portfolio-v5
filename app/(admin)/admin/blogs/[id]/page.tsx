import { db } from "@/src/prisma/db";
import { redirect } from "next/navigation";
import { AdminBlogForm } from "@/components/AdminBlogForm";
import { getUniqueTags } from "@/app/actions/blogActions";

export default async function AdminBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  
  let blog = null;
  if (!isNew) {
    blog = await db.orm.public.BlogPost.where({ id: Number(id) }).first();
    if (!blog) redirect("/admin/blogs");
  }

  const allTags = await getUniqueTags();

  return <AdminBlogForm isNew={isNew} id={id} blog={blog} allTags={allTags} />;
}
