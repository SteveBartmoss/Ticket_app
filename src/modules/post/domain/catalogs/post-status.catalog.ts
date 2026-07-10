

export const POST_STATUSES = [
    'ACTIVE',
    'DELETED',
    'DRAFT',
] as const

export type PostStatusValue = typeof POST_STATUSES[number]