import { IsDefined, IsNotEmpty, IsNumber, IsString, Min, ValidateIf } from 'class-validator';

export class ReplaceGameDto {
  @IsString()
  @IsNotEmpty({ message: 'Название игры не может быть пустым' })
  name: string;

  @IsDefined({ message: 'Для PUT укажите background_image или передайте null' })
  @ValidateIf((_, value) => value !== null)
  @IsString()
  background_image: string | null;

  @IsDefined({ message: 'Для PUT укажите рейтинг' })
  @IsNumber()
  @Min(0, { message: 'Рейтинг не может быть отрицательным' })
  rating: number;

  @IsDefined({ message: 'Для PUT укажите released или передайте null' })
  @ValidateIf((_, value) => value !== null)
  @IsString()
  released: string | null;
}
