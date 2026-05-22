import { PartialType, InputType, Field, Int } from '@nestjs/graphql';
import { CreateProductInput } from './create-product.input';

import {
  IsNotEmpty,
  IsNumber,
  Min,
} from 'class-validator';

@InputType()
export class UpdateProductInput extends PartialType(
    CreateProductInput,
) {

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  id: number;
}