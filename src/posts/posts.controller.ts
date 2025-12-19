import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { PostDTO, CreatePostDTO } from './interfaces';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  addPost(@Body() body: CreatePostDTO) {
    this.postsService.addPost(body.title);
    return;
  }

  @Get()
  findAll(): PostDTO[] {
    return this.postsService.findAll();
  }

  @Patch(':id')
  likePost(@Param('id') id: string) {
    this.postsService.likePost(Number(id));
    return;
  }
}
