import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Game {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('varchar', { nullable: true })
  background_image: string | null;

  @Column('text', { nullable: true })
  review: string | null;

  @Column('float', { nullable: true })
  reviewRating: number | null;

  @Column('float', { default: 0 })
  rating: number;

  @Column('varchar', { nullable: true })
  released: string | null;
}