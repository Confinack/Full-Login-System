import { 
    Controller,
    Delete,
    Param,
    Res,
    HttpCode,
    HttpStatus,
    Get,
    UseGuards,
    Req
} from '@nestjs/common';

import { JwtAuthGuard } from '../common/guards/jwt-auth-guard/jwt-auth.guard.js';

import { UsersService } from './users.service.js';

import type { IAuthenticatedRequest } from '../common/interfaces/jwt-authenticated-request.interface.js';
import type { Response } from "express";

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService){}

    @Get("about-me")
    @HttpCode(HttpStatus.FOUND)
    @UseGuards(JwtAuthGuard)
    async aboutMe(@Req() request: IAuthenticatedRequest, @Res() response: Response): Promise<void> {
        response.json({
            message: "Protected route accessed",
            payload: request.user
        });
    }

    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    async delete(@Param("id") id: string, @Res() response: Response): Promise<void>{
        await this.userService.delete(id);
        response.end();
    }
}
