import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PostsRepository } from './posts.repository';
import { PostEntity } from './entities/post.entity';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(private readonly postsRepository: PostsRepository) {}

  create(createUserDto: CreatePostDto): Promise<PostEntity> {
    return this.postsRepository.createPost(createUserDto);
  }

  findAll(): Promise<PostEntity[]> {
    return this.postsRepository.find();
  }

  async findOne(id: string): Promise<PostEntity> {
    const post = await this.postsRepository.findOneBy({ id });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto): Promise<PostEntity> {
    const result = await this.postsRepository.update({ id }, updatePostDto);

    if (!result.affected) {
      throw new NotFoundException('Post not found');
    }

    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.postsRepository.delete(id);
  }
}
