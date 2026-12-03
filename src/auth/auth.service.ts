import { Injectable } from '@nestjs/common';;
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService){}

    async validateUser(email: string, password: string){

        const user = this.usersService.findByEmail(email);

        if(!user){
            return null;
        }

        if (user.password != password){
            return null;
        }

        return {
            id: user.id,
            email: user.email,
        };
    }
}
