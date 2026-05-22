import {Injectable} from '@nestjs/common';
import {CreateProductInput} from './dto/create-product.input';
import {UpdateProductInput} from './dto/update-product.input';
import {Product} from "./entities/product.entity";
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {skip, take} from "rxjs";
import {FilterProductInput} from "@modules/products/dto/filter-product.input";

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) {
    }


    async create(
        createProductInput: CreateProductInput,
    ): Promise<Product> {

        const product = this.productRepository.create({
            name: createProductInput.name,
            quantity: createProductInput.quantity,
            price: createProductInput.price,
            category_id: createProductInput.category_id,
        });

        return await this.productRepository.save(product);
    }

    findAllWithFilter(filter?: FilterProductInput): Promise<Product[]> {
        const query =
            this.productRepository
                .createQueryBuilder('product')
                .leftJoinAndSelect(
                    'product.category',
                    'category',
                );

        if (filter?.nameSearch) {
            query.andWhere(
                'product.name ILIKE :keyword',
                {
                    keyword: `%${filter.nameSearch}%`,
                },
            );
        }

        if (filter?.categoryId) {
            query.andWhere(
                'category.id = :categoryId',
                {
                    categoryId: filter.categoryId,
                },
            );
        }

        if (filter?.minPrice) {
            query.andWhere(
                'product.price >= :minPrice',
                {
                    minPrice: filter.minPrice,
                },
            );
        }

        if (filter?.maxPrice) {
            query.andWhere(
                'product.price <= :maxPrice',
                {
                    maxPrice: filter.maxPrice,
                },
            );
        }

        if (filter?.limit) {
            query.take(filter.limit);
        }

        if (filter?.offset) {
            query.skip(filter.offset);
        }

        if (filter?.orderBy && filter.reverse) {
            query.orderBy(filter.orderBy, filter.reverse ? "DESC" : "ASC", "NULLS LAST")
        }

        return query.getMany();
    }

    findAll(limit: number = 10,
            offset: number = 0
    ): Promise<Product[]> {
        return this.productRepository.find(
            {
                take: limit,
                skip: offset,
                relations: {
                    category: true,
                }
            }
        );
    }

    findOne(id: number): Promise<Product | null> {
        return this.productRepository.findOne({
            where: {
                id,
            },
            relations: {
                category: true,
            },
        });
    }

    async update(id: number, updateProductInput: UpdateProductInput): Promise<Product | null> {
        const product = await this.productRepository.findOne({
            where: {id},
        });

        if (!product) {
            throw new Error('Product not found');
        }

        // product.name = updateProductInput.name;

        Object.assign(product, updateProductInput);

        return this.productRepository.save(product);
    }

    async remove(id: number) {
        const result = await this.productRepository.softDelete({
            id: id
        });
        return (result.affected ?? 0) > 0;
    }
}
