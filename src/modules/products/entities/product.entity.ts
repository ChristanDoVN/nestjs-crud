import {
    Column,
    Entity, JoinColumn, ManyToOne,
} from 'typeorm';

import {
    ObjectType,
    Field,
    Int,
    Float,
} from '@nestjs/graphql';

import { BaseEntity } from '../../../base/entities/base.entity';
import {Category} from "../../category/entities/category.entity";

@Entity({ name: 'products', synchronize: false })
@ObjectType()
export class Product extends BaseEntity {

    @Field()
    @Column()
    name?: string;

    @Field(() => Int)
    @Column()
    quantity: number;

    @Field(() => Int)
    @Column()
    price: number;

    @Field(() => Int)
    @Column()
    category_id: number;

    @ManyToOne(
        () => Category,
        (category) => category.products,
    )
    @Field(() => Category,{
        nullable: true
    })
    @JoinColumn({
        name: 'category_id',
    })
    category: Category;
}