import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { LocalStrategy } from './local.strategy.js';
import { PassportModule } from '@nestjs/passport';

@Module({
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy],  // ✅ LocalStrategy ДОЛЖЕН быть здесь
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'local' }),  // ✅ PassportModule ДОЛЖЕН быть здесь
  ],
})
export class AuthModule {}