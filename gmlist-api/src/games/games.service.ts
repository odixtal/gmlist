import { BadRequestException, Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from './game.entity';
import { CreateGameDto, UpdateGameDto } from './dto/create-game.dto';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private readonly gamesRepository: Repository<Game>,
  ) {}

  findAll(): Promise<Game[]> {
    return this.runQuery('Не удалось получить список игр', () => this.gamesRepository.find());
  }

  async findOne(id: number): Promise<Game> {
    const game = await this.runQuery('Не удалось получить игру', () =>
      this.gamesRepository.findOneBy({ id }),
    );
    if (!game) {
      throw new NotFoundException(`Игра с ID ${id} не найдена`);
    }
    return game;
  }

  create(data: CreateGameDto): Promise<Game> {
    return this.runQuery('Не удалось создать игру', () =>
      this.gamesRepository.save(this.gamesRepository.create(data)),
    );
  }

  async update(id: number, data: UpdateGameDto): Promise<Game> {
    const game = await this.findOne(id);
    return this.runQuery('Не удалось обновить игру', () =>
      this.gamesRepository.save(this.gamesRepository.merge(game, data)),
    );
  }

  async saveReview(id: number, text: unknown, rating?: unknown) {
    const review = typeof text === 'string' ? text.trim() : '';
    if (!review || review.length > 2000) {
      throw new BadRequestException('Введите рецензию длиной от 1 до 2000 символов.');
    }
    if (rating !== undefined && (typeof rating !== 'number' || !Number.isFinite(rating) || rating < 0 || rating > 5)) {
      throw new BadRequestException('Введите оценку от 0 до 5.');
    }
    const values = rating === undefined ? { review } : { review, reviewRating: rating as number };
    const result = await this.runQuery('Не удалось сохранить рецензию', () =>
      this.gamesRepository.update({ id }, values),
    );
    if (!result.affected) throw new NotFoundException(`Игра с ID ${id} не найдена`);
    return values;
  }

  async remove(id: number): Promise<void> {
    const game = await this.findOne(id);
    await this.runQuery('Не удалось удалить игру', () => this.gamesRepository.remove(game));
  }

  private async runQuery<T>(message: string, query: () => Promise<T>): Promise<T> {
    try {
      return await query();
    } catch {
      throw new InternalServerErrorException(message);
    }
  }
}
