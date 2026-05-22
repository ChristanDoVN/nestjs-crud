import {Args, Int, Query, Resolver} from '@nestjs/graphql';
import {CategoryService} from "./category.service";
import {Category} from "./entities/category.entity";

@Resolver()
export class CategoryResolver {
    constructor(private readonly categoryService: CategoryService) {
    }

    @Query(() => [Category], {
        name: 'listCategory',
    })
    async findAll(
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
        return this.categoryService.findAll(limit, offset);
    }
}
