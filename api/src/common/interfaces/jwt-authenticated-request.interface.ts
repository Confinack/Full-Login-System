import { Request } from "express";
import { IPayloadJWT } from "./jwt-payload.interface.js";

export interface IAuthenticatedRequest extends Request {
    user?: IPayloadJWT;
}