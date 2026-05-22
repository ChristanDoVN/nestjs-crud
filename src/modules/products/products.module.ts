import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsResolver } from './products.resolver';
import { ProductsController } from './products.controller';
import {Product} from "./entities/product.entity";
import { TypeOrmModule } from '@nestjs/typeorm';
import {Category} from "../category/entities/category.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
        Product,
        Category
    ]),
  ],
  providers: [ProductsResolver, ProductsService],
  controllers: [ProductsController],
})
export class ProductsModule {}
