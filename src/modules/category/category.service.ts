import { Injectable } from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import {Category} from "./entities/category.entity";

@Injectable()
export class CategoryService {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) {
    }

    findAll(limit: number = 10,
            offset: number =  0
    ): Promise<Category[]> {
        return this.categoryRepository.find(
            {
                take: limit,
                skip: offset,
                relations: {
                    products: true,
                }
            }
        );
    }
}
