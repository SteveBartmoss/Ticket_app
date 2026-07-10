import { PostStatusValue } from "../catalogs/post-status.catalog";


export class PostStatus {

    private constructor(
        private readonly value: PostStatusValue
    ){}

    static active(): PostStatus {
        return new PostStatus('ACTIVE')
    }

    static deleted(): PostStatus {
        return new PostStatus("DELETED")
    }

    static drafted(): PostStatus {
        return new PostStatus("DRAFT")
    }

    toPrimitive(): PostStatusValue {
        return this.value
    }

    equals(other: PostStatus): boolean {
        return this.value === other.value
    }
    
}