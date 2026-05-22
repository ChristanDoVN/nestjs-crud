import {
    InputType,
    Field,
    Int,
    Float,
} from '@nestjs/graphql';

import {
    IsNotEmpty,
    IsNumber,
    IsString,
    Min,
    MinLength,
    ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

@InputType()
export class CreateProductInput {

    @Field()
    @MinLength(6)
    @IsNotEmpty()
    @IsString()
    name: string;

    @Field(() => Int)
    @Type(() => Number)
    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    quantity: number;

    @Field(() => Float)
    @Type(() => Number)
    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    price: number;

    @Field(() => Int)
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