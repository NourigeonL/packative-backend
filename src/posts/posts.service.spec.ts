import { Test, TestingModule } from '@nestjs/testing';
import { PostsService } from './posts.service';
import { Post } from './entity';

describe('PostsService', () => {
  let service: PostsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PostsService],
    }).compile();

    service = module.get<PostsService>(PostsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  
  it('should return empty', () => {
    (service as any).posts = [];
    const result = [];
    expect(service.findAll()).toEqual(result);
  });
  it('should return one element', () => {
    const result = [{id:1, title:"first Post",likes:0}];
    (service as any).posts = result
    expect(service.findAll()).toEqual(result)
  });
  it('should return many elements', () => {
    const result = [{id:1, title:"first Post", likes:0}, {id:2, title:"second Post", likes:0}];
    (service as any).posts = result
    expect(service.findAll()).toEqual(result)
  });
  
  it('should add one post', () => {
    (service as any).posts = [];
    const result = [{id:1,title:"First post", likes:0}];
    service.addPost("First post")
    expect(service.findAll()).toEqual(result)
  });
  it('should add second post', () => {
    (service as any).posts = [{id:1,title:"First post", likes:0}];
    const result = [{id:1,title:"First post", likes:0}, {id:2,title:"Second post", likes:0}];
    service.addPost("Second post")
    expect(service.findAll()).toEqual(result)
  });
  
  it('should add a like', () => {
    (service as any).posts = [{id:1,title:"First post", likes:0}];
    const result = [{id:1,title:"First post", likes:1}];
    service.likePost(1)
    expect(service.findAll()).toEqual(result)
  });
});
