import {Body, Controller, Post, Query} from '@nestjs/common';
import {ProductsService} from "./products.service";
import {CreateProductInput, HasuraActionDto} from "./dto/create-product.input";

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {
    }

    @Post('/create')
    createProduct(
        @Body('input') body: HasuraActionDto
    ): Promise<object> {
        console.log(body);
        return this.productsService.create(
            body.productInput
        );
    }
}
