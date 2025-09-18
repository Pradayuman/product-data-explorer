
import { Controller, Get } from '@nestjs/common';

@Controller('products')
export class AppController {
  @Get()
  getProducts() {
    return [
      { id: 1, name: 'Product 1' },
      { id: 2, name: 'Product 2' },
    ];
  }
}
