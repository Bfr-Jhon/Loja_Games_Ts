import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './produto/entities/produto.entity';
import { Categoria } from './categoria/entities/categoria.entity';
import { ProdutoModule } from './produto/produto.module';
import { CategoriaModule } from './categoria/categoria.module';
import { CategoriaController } from './categoria/controllers/categoria.controller';
import { ProdutoController } from './produto/controllers/produto.controller';
import { CategoriaService } from './categoria/services/categoria.service';
import { ProdutoService } from './produto/services/produto.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'db_loja_games',
      entities: [Produto, Categoria],
      synchronize: true,
      logging: true,
    }),
    ProdutoModule,
    CategoriaModule,
  ],
  controllers: [CategoriaController, ProdutoController],
  providers: [CategoriaService, ProdutoService],
})
export class AppModule { }