import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid', unique: true, default: () => 'uuid_generate_v4()' })
  user_id: string; // UUID column

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  age: number;

}