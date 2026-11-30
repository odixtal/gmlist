import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, ValidateIf } from 'class-validator';

class GameDetailsDto {
  @IsString()
  @IsOptional()
  background_image?: string | null;

  @IsNumber()
  @Min(0, { message: 'Рейтинг не может быть отрицательным' })
  @ValidateIf((_, value) => value !== undefined)
  rating?: number;

  @IsString()
  @IsOptional()
  released?: string | null;
}

export class CreateGameDto extends GameDetailsDto {
  @IsString()
  @IsNotEmpty({ message: 'Название игры не может быть пустым' })
  name: string;
}

export class UpdateGameDto extends GameDetailsDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty({ message: 'Название игры не может быть пустым' })
  name?: string;
}
