export class PostDTO {
    id: number;
    title: string;
    likes?: number= 0;
  }

export class CreatePostDTO {
    title: string;
  }
  