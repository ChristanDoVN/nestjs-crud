import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';

import { AppService } from './app.service';

import { ProductsModule } from './modules/products/products.module';

import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

import { GraphQLModule } from '@nestjs/graphql';

import { join } from 'path';
import {CategoryModule} from "./modules/category/category.module";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',

      host: 'localhost',
      port: 5432,

      username: 'postgres',
      password: 'postgrespassword',

      database: 'postgres',
      schema: 'hasura_test_01',

      autoLoadEntities: true,

      synchronize: true,
    }),

    ProductsModule,
    CategoryModule,

    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,

      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),

      playground: true,
    }),
  ],

  controllers: [AppController],

  providers: [AppService],
})

export class AppModule {}