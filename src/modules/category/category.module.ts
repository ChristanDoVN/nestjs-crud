import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {CategoryResolver} from "./category.resolver";
import {CategoryService} from "./category.service";
import {Product} from "../products/entities/product.entity";
import {Category} from "./entities/category.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Product,
            Category
        ]),
    ],
    providers: [CategoryResolver, CategoryService],
})
export class CategoryModule {}
