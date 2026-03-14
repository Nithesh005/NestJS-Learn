import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [UsersModule, TypeOrmModule.forRoot({
    type: 'postgres',
    url: "postgresql://fluid_solution_db_user:DwPN7XctO5jL70BLuQB2CMyXHPDh8kX4@dpg-d6mmmhdactks7386f6u0-a.virginia-postgres.render.com/lesson1",
    autoLoadEntities: true,
    synchronize: true,
    ssl: {
      rejectUnauthorized: false,
    },
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
