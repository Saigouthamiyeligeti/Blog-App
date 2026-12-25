export interface Blog {
  id: number;
  name: string;
  description: string;
  author: string;
  imageUrl: string;
}

export type CreateBlog = Omit<Blog, "id">;


