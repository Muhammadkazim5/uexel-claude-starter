import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'

export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

@Injectable()
export class UsersService {
  // 🔧 TODO: Supabase client inject karo yahan
  // constructor(private readonly supabase: SupabaseService) {}

  // In-memory store for demo — replace with Supabase
  private users: User[] = [
    { id: '1', name: 'Ali Hassan', email: 'ali@example.com', createdAt: new Date().toISOString() },
    { id: '2', name: 'Sara Khan', email: 'sara@example.com', createdAt: new Date().toISOString() },
  ]

  async findAll(): Promise<User[]> {
    // Supabase example:
    // const { data, error } = await this.supabase.client.from('users').select('*')
    // if (error) throw new InternalServerErrorException(error.message)
    return this.users
  }

  async findOne(id: string): Promise<User> {
    const user = this.users.find((u) => u.id === id)
    if (!user) throw new NotFoundException(`User ${id} not found`)
    return user
  }

  async create(dto: CreateUserDto): Promise<User> {
    const newUser: User = {
      id: Date.now().toString(),
      ...dto,
      createdAt: new Date().toISOString(),
    }
    this.users.push(newUser)
    return newUser
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const index = this.users.findIndex((u) => u.id === id)
    if (index === -1) throw new NotFoundException(`User ${id} not found`)
    this.users[index] = { ...this.users[index], ...dto }
    return this.users[index]
  }

  async remove(id: string): Promise<void> {
    const index = this.users.findIndex((u) => u.id === id)
    if (index === -1) throw new NotFoundException(`User ${id} not found`)
    this.users.splice(index, 1)
  }
}
