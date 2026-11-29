import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { UsersModule } from './users/users.module.js';
import { MailsenderModule } from './mail-sender/mailsender.module.js';
import { AuthModule } from './auth/auth.module.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    DatabaseModule, 
    UsersModule, 
    MailsenderModule, 
    AuthModule,
    JwtModule.register({
      global: true,
      secret: process.env.SECRET_KEY,
      signOptions: { expiresIn: "15m" }
    })
  ]
})
export class AppModule {}
