
import {
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
  BaseEntity as TypeOrmBaseEntity,
  UpdateDateColumn,
} from 'typeorm';
import {Field, Int, ObjectType} from "@nestjs/graphql";

@ObjectType({ isAbstract: true })
export abstract class BaseEntity extends TypeOrmBaseEntity {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @CreateDateColumn({
    name: 'created_at',
  })
  @Field()
  createdAt?: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  @Field()
  updatedAt?: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
  })
  @Field({ nullable: true })
  deletedAt?: Date;
}