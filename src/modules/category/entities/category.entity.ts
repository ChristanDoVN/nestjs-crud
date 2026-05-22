import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
} from 'typeorm';

import {Product} from '../../products/entities/product.entity'

import {Field, Int, ObjectType} from "@nestjs/graphql";
import {BaseEntity} from "@base/entities/base.entity";

@Entity({name: 'categories', synchronize: false})
@ObjectType()
export class Category extends BaseEntity {

    @Field()
    @Column()
    name: string;

    @Field(() => [Product], {
        nullable: true
    })
    @OneToMany(
        () => Product,
        (product) => product.category,
    )
    products?: Product[];
}

// @ObjectType()
// @Entity('categories')
// export class Category {
//
//     @PrimaryGeneratedColumn()
//     @Field(() => Int)
//     id: number;
//
//     @Column({nullable: true})
//     @Field({nullable: true})
//     name?: string;
//
//     @OneToMany(
//         () => Product,
//         (product) => product.category,
//     )
//     products?: Product[];
// }