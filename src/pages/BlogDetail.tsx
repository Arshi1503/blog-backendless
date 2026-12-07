import Loading from "@/components/Loading";
import NotFound from "@/components/NotFound";
import { Badge } from "@/components/ui/badge";
import useGetBlog from "@/hooks/api/useGetBlog";
import { useParams } from "react-router";

function BlogDetail() {
  const params = useParams();
  const { data: blog, isLoading } = useGetBlog(params.objectId);
  if (isLoading) {
    return (
      <Loading/>
    );
  }
  if (!blog) {
    return (
      <NotFound message="Blog Not Found"/>
    );
  }
  return (
    <>
      <div className="container mx-auto p-4 space-y-2">
        <Badge>{blog.category}</Badge>
        <h1 className="text-4xl font-bold">{blog.title}</h1>
        <img className="w-full h-72 object-cover"src={blog.thumbnail} alt="Thumbnail Blog" />
        <p>
            {blog.content}
        </p>
      </div>
    </>
  );
}

export default BlogDetail;
