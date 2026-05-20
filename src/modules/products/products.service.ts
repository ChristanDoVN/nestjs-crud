import { Injectable } from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input';
import { UpdateProductInput } from './dto/update-product.input';
import {Product} from "./entities/product.entity";
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";

@Injectable()
export class ProductsService {
  constructor(
      @InjectRepository(Product)
      private readonly productRepository: Repository<Product>,
  ) {}


  async create(createProductInput: CreateProductInput): Promise<object> {
    // const product = this.productRepository.create({
    //   name: createProductInput.name,
    //   quantity: createProductInput.quantity,
    //   price: createProductInput.price,
    // });
    // console.log(111)
    // return await this.productRepository.save(product);

    try {

      const product =
          this.productRepository.create({
            name: createProductInput.name,
            quantity: createProductInput.quantity,
            price: createProductInput.price,
            category_id: createProductInput.category_id,
          });

      console.log(product);

      const result =
          await this.productRepository.save(product);

      console.log(result);

      return result;

    } catch (e) {

      console.log(e);

      throw e;
    }

  }

  findAll() {
    return `This action returns all products`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductInput: UpdateProductInput) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
