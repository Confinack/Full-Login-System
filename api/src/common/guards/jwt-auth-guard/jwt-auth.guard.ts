import { 
  BadRequestException,
  CanActivate, 
  ExecutionContext, 
  Injectable, 
  UnauthorizedException} 
from '@nestjs/common';
import { Observable } from 'rxjs';

import { JwtService } from '@nestjs/jwt';
import { IAuthenticatedRequest } from "../../interfaces/jwt-authenticated-request.interface.js";
import { IPayloadJWT } from "../../interfaces/jwt-payload.interface.js";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService){};
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<IAuthenticatedRequest>();

    const authorization = request.headers.authorization;
    const [scheme, token] = typeof authorization === "string" ? authorization.split(" ") : [];
    if(!scheme || !token){throw new BadRequestException("Token invalid")};

    try {
      const payload: IPayloadJWT = this.jwtService.verify(token);
      request.user = payload;
    } catch(E: any) {
      throw new UnauthorizedException({status: E.status, error: E.message});
    }

    return true;
  }
}
