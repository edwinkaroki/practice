import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BookModule } from './book/book.module.js';
import { BooksController } from './books/books.controller.js';
import { BooksService } from './books/books.service.js';
import { BooksModule } from './books/books.module.js';

@Module({
  imports: [BookModule, BooksModule],
  controllers: [AppController, BooksController],
  providers: [AppService, BooksService],
})
export class AppModule {}
