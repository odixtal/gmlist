import { Controller, Get, Post, Body, Param, Put, Patch, Delete, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { GamesService } from './games.service';
import { CreateGameDto, UpdateGameDto } from './dto/create-game.dto';
import { ReplaceGameDto } from './dto/replace-game.dto';

const gameBodyPipe = new ValidationPipe({ whitelist: true });

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get()
  findAll() {
    return this.gamesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.findOne(id);
  }

  @Post()
  create(@Body(gameBodyPipe) createGameDto: CreateGameDto) {
    return this.gamesService.create(createGameDto);
  }

  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body(gameBodyPipe) replaceGameDto: ReplaceGameDto) {
    return this.gamesService.update(id, replaceGameDto);
  }

  @Patch(':id')
  partialUpdate(@Param('id', ParseIntPipe) id: number, @Body(gameBodyPipe) updateGameDto: UpdateGameDto) {
    return this.gamesService.update(id, updateGameDto);
  }

  @Put(':id/review')
  saveReview(@Param('id', ParseIntPipe) id: number, @Body('text') text: unknown, @Body('rating') rating: unknown) {
    return this.gamesService.saveReview(id, text, rating);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.remove(id);
  }
}
