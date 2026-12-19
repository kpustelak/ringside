import {BadRequestException} from '@nestjs/common';

export const parseDate = (value: string, field: string): Date => {
    const date = new Date(value);
    if (typeof value !== 'string' || Number.isNaN(date.getTime())) {
        throw new BadRequestException(`${field} must be a valid date`);
    }
    return date;
};
