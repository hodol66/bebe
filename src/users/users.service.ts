import { Injectable } from '@nestjs/common';
import { users } from './user.data.js';
import {v4 as uuid} from "uuid";

@Injectable()
export class UsersService {
    get(){
        return users;
    }

    findByEmail(email: String){
        return users.find((user) => user.email == email)
    }
}
