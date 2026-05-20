import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';

import { AppService } from './app.service';

import { ProductsModule } from './modules/products/products.module';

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
  ],

  controllers: [AppController],

  providers: [AppService],
})

export class AppModule {}