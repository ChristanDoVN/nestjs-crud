import { Injectable } from '@nestjs/common';
import {randomInt} from "node:crypto";

@Injectable()
export class AppService {
  getHello(): object {
    console.log("Hello World!");
    return {
      id: 1,
      name: "test",
      quantity: randomInt(0,5)
    };
  }
}
