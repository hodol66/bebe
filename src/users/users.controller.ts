import { Controller, Get} from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(public readonly userService: UsersService){}

    @Get()
    getUsers(){
        return this.userService.get();
    }
}
