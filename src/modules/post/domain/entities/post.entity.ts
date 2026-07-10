import { PostStatus } from "../value-objects/post-status.vo";


export class PostEntity {

    constructor(
        public readonly id: string,
        public autorId: string,
       
        public title: string,
        public content: string,

        public status: PostStatus,

        public createdAt: Date,
        public updatedAt: Date,
        public deletedAt: Date,

    ){}

    delete(at: Date = new Date()): void {
        this.status = PostStatus.deleted()
        this.updatedAt = at
        this.deletedAt = at
    }
   
}