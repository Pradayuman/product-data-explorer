import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getNavigation() {
    return [
      { id: 1, title: 'Books', slug: 'books' },
      { id: 2, title: 'Children\'s Books', slug: 'children-books' },
    ];
  }
}
