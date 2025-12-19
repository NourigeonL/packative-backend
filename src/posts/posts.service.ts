import { Injectable } from '@nestjs/common';
import { Post } from './entity';

@Injectable()
export class PostsService {

    private readonly posts: Post[] = []

    findAll(): Post[]{
        return this.posts
    }

    addPost(title: string){
        const nbPosts = this.posts.length
        this.posts.push({id:nbPosts+1, title:title, likes:0})
    }

    likePost(id: number){
        const post = this.posts.find(p => p.id === id);
        if (post) {
            post.likes = (post.likes || 0) + 1;
        }
    }
}
