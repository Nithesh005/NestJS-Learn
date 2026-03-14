import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    private users = [
        { id: 1, name: "John" },
        { id: 2, name: "Mike" }
    ];

    findAll() {
        return this.users;
    }

    findOne(id: number) {
        return this.users.find(user => user.id === id);
    }

    create(body: any) {
        // 1️⃣ Create a new User instance from DTO
        const user = this.userRepository.create(body);

        // 2️⃣ Save the user in the database
        return this.userRepository.save(user);
    }
}
