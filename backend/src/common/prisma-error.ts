import {HttpException} from '@nestjs/common';
import {Prisma} from "../generated/prisma/client.js";

type PrismaErrorCode = 'P2002' | 'P2003' | 'P2025';

export const mapPrismaError = (e: unknown, exceptions: Partial<Record<PrismaErrorCode, HttpException>>): unknown => {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code in exceptions) {
        return exceptions[e.code as PrismaErrorCode];
    }
    return e;
};
