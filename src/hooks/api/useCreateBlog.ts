import { type RegisterSchema } from "@/schemas/auth";
import { axiosInstance } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";
import type { CreateBlogSchema } from "@/schemas/blog";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

interface ResponseFileService {
  fileURL: string;
  filePath: string;
}

function useCreateBlog() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (values: CreateBlogSchema) => {
      // Step 1:
      const formData = new FormData();
      formData.append("file", values.thumbnail);
      const folderName: string = "images";
      const fileName = Date.now() + Math.floor(Math.random() * 1000);
      const response = await axiosInstance.post<ResponseFileService>(
        `/files/${folderName}/${fileName}`,
        formData,
      );
      //Step 2:
      await axiosInstance.post("/data/Blogs", {
        title: values.title,
        description: values.description,
        author: values.author,
        category: values.category,
        content: values.content,
        thumbnail: response.data.fileURL,
      });
    },
    onSuccess: () => {
      toast.success("Create Blog Success")
      navigate("/");
    },
    onError: () => {
      toast.error("Create Blog failed!");
    },
  });
}

export default useCreateBlog;
