export type User = {
    _id: string
    agentCode: string
    fullName: string
    passwordHash: string
    role: 'admin' | 'agent'
    createdAt: string | undefined
}