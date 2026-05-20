import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
} from 'typeorm';
import {BaseEntity} from "../../../base/entities/base.entity";

@Entity({ name: 'products', synchronize: true})
export class Product extends BaseEntity {

    @Column()
    name: string;

    @Column()
    quantity: number;

    @Column()
    price: number;

    @Column()
    category_id: number;
}