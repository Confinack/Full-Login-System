import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';

import { UsersModule } from '../users/users.module.js';
import { MailsenderModule } from '../mail-sender/mailsender.module.js';
import { DatabaseModule } from '../database/database.module.js';
import { OtpModule } from './otp/otp.module.js';
import { JwtModule } from "@nestjs/jwt";

import { AuthService } from './auth.service.js';
import { PasswordresetService } from './password-reset/password-reset.service.js';

@Module({
  imports: [
    UsersModule, 
    OtpModule, 
    MailsenderModule, 
    DatabaseModule,
    JwtModule.register({
      secret: process.env.SECRET_KEY,
      signOptions: { expiresIn: "15m" }
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, PasswordresetService]
})
export class AuthModule {}
