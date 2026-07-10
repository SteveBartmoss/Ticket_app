import { PostEntity } from "../entities/post.entity";


export interface PostRepository {

    create(post: PostEntity): Promise<PostEntity>;

    save(post: PostEntity): Promise<PostEntity>;

    updateStatus(id: PostEntity['id'],status: PostEntity['status']): Promise<PostEntity>

}