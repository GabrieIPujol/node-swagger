import z from "zod";
import { FastifyTypedInstace } from "./types";
import { randomUUID } from "node:crypto";

interface User{
    id: string, 
    name: string
}

const users = [

]

export async function routes(app: FastifyTypedInstace){
    app.get('/users', {
        schema: {
            tags: ['users'],
            description: 'List users',
            response: {
                200: z.array(z.object({
                    id: z.string(),
                    name: z.string(),
                    email: z.string()
                }))
            }
        }
    }, () => {
        return []
    })

    app.post('/users', {
        schema: {
            tags: ['users'],
            description: 'Create a new user',
            body: z.object({
                name: z.string(),
                email: z.string().email(),
            }),
            response: {
                201: z.null().describe('User created!')
            }
        }
    }, async (request, reply) => {
        const { name, email } = request.body
        
        users.push({
            id: randomUUID(),
            name,
            email,
        })
        return reply.status(201)
    })
}