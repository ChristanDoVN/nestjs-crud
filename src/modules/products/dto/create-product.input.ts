import {
    IsNotEmpty,
    IsNumber,
    IsString,
    Min,
    MinLength,
    ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateProductInput {

    @MinLength(6)
    @IsNotEmpty()
    @IsString()
    name: string;

    @Type(() => Number)
    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    quantity: number;

    @Type(() => Number)
    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    price: number;

    @Type(() => Number)
    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    category_id: number;
}

export class HasuraActionDto {

    @ValidateNested()
    @Type(() => CreateProductInput)
    productInput: CreateProductInput;
}