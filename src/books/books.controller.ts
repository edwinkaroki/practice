import { Controller, Get, Param } from '@nestjs/common';
import { BooksService } from './books.service.js';

@Controller('books')
export class BooksController {
  constructor(private booksservice: BooksService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksservice.findOne(Number(id));
  }
}
