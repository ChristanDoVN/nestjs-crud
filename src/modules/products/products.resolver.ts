import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql';
import {ProductsService} from './products.service';
import {CreateProductInput} from './dto/create-product.input';
import {UpdateProductInput} from './dto/update-product.input';
import {Product} from "./entities/product.entity";
import {FilterProductInput} from "@modules/products/dto/filter-product.input";
import {UpdateResult} from "typeorm";

@Resolver('Product')
export class ProductsResolver {
    constructor(private readonly productsService: ProductsService) {
    }

    @Query(() => String)
    hello() {
        return 'hello world';
    }

    @Mutation(() => Product, {
        name: 'createProduct',
    })
    create(@Args('createProductInput') createProductInput: CreateProductInput) {
        return this.productsService.create(createProductInput);
    }

    @Query(() => [
        Product
    ], {
        name: 'productWithFilter'
    })
    async findAllWithFilter(
        @Args('filterProductInput',
            {
                nullable: true,
            }) filterProductInput: FilterProductInput,
    ) {
        return this.productsService.findAllWithFilter(
            filterProductInput,
        );
    }

    @Query(() => [Product],
        {name: 'products'}
    )
    findAll(
        @Args('limit', {
            type: () => Int,
            nullable: true,
        })
        limit?: number,
        @Args('offset', {
            type: () => Int,
            nullable: true,
        })
        offset?: number,
    ) {
        return this.productsService.findAll(limit, offset);
    }

    @Query(() => Product, {
        name: 'product',
    })
    findOne(
        @Args('id', {type: () => Int})
        id: number,
    ) {
        return this.productsService.findOne(id);
    }

    @Mutation(() => Product,
        {name: 'updateProduct'}
    )
    update(@Args('updateProductInput') updateProductInput: UpdateProductInput) {
        return this.productsService.update(updateProductInput.id, updateProductInput);
    }

    @Mutation(() => Boolean, {name: 'softDeleteProduct'})
    remove(@Args('id', {type: () => Int}) id: number) {
        return this.productsService.remove(id);
    }
}
