import { Controller, UseGuards, Post } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { User } from './user.decorator.js';
import type { User as UserType } from '../users/user.types.js';


@Controller('auth')
export class AuthController {
    @Post("Login")
    @UseGuards(AuthGuard("local"))
    login(@User() user: UserType){
        return user;
    }
}
