import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GamesModule } from './games/games.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: process.env.NODE_ENV === 'test' ? ':memory:' : 'gmlist.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    GamesModule,
  ],
})
export class AppModule {}