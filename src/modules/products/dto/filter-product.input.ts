import {
    InputType,
    Field,
    Int,
} from '@nestjs/graphql';

import {
    IsOptional,
    IsString,
    IsInt, IsBoolean,
} from 'class-validator';

@InputType()
export class FilterProductInput {

    @Field({
        nullable: true,
    })
    @IsOptional()
    @IsString()
    nameSearch?: string;

    @Field(() => Int, {
        nullable: true,
    })
    @IsOptional()
    @IsInt()
    categoryId?: number;

    @Field(() => Int, {
        nullable: true,
    })
    @IsOptional()
    @IsInt()
    minPrice?: number;

    @Field(() => Int, {
        nullable: true,
    })
    @IsOptional()
    @IsInt()
    maxPrice?: number;

    @Field(() => Int, {
        nullable: true,
    })
    @IsOptional()
    @IsInt()
    limit?: number;

    @Field(() => Int, {
        nullable: true,
    })
    @IsOptional()
    @IsInt()
    offset?: number;

    @Field( {
        nullable: true,
    })
    @IsOptional()
    @IsString()
    orderBy?: string;

    @Field({
        nullable: true,
    })
    @IsOptional()
    @IsBoolean()
    reverse?: boolean;
}