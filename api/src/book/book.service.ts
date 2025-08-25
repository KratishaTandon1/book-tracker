import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './entities/book.entity';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
  ) {}

  create(createBookDto: CreateBookDto, filePath: string | null): Promise<Book> {
    const newBook = this.booksRepository.create({
      ...createBookDto,
      filePath: filePath,
    });
    return this.booksRepository.save(newBook);
  }

  findAll(): Promise<Book[]> {
    return this.booksRepository.find();
  }

  async findOne(id: number): Promise<Book> {
    const book = await this.booksRepository.findOneBy({ id });
    if (!book) {
      throw new NotFoundException(`Book with ID #${id} not found`);
    }
    return book;
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    const result = await this.booksRepository.update(id, updateBookDto);
    if (result.affected === 0) {
      throw new NotFoundException(`Book with ID #${id} not found`);
    }
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const book = await this.findOne(id);

    if (book && book.filePath) {
      try {
        // Construct the full path to the file to be deleted
        const fullPath = join(process.cwd(), 'uploads', book.filePath.split('/')[2]);
        await unlink(fullPath);
      } catch (error) {
        console.error("Error deleting file:", error);
      }
    }

    const result = await this.booksRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Book with ID #${id} not found`);
    }
  }
}