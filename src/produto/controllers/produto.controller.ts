import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseFloatPipe,
  Post,
  Put
} from "@nestjs/common";

import { ProdutoService } from "../services/produto.service";
import { Produto } from "../entities/produto.entity";

@Controller("/produtos")
export class ProdutoController {

  constructor(private readonly produtoService: ProdutoService) {}

  @Get()
  findAll() {
    return this.produtoService.findAll();
  }

  @Get("/:id")
  findById(@Param("id") id: number) {
    return this.produtoService.findById(id);
  }

  @Post()
  create(@Body() produto: Produto) {
    return this.produtoService.create(produto);
  }

  @Put()
  update(@Body() produto: Produto) {
    return this.produtoService.update(produto);
  }

  @Delete("/:id")
  delete(@Param("id") id: number) {
    return this.produtoService.delete(id);
  }

  @Get('/preco/maior/:valor')
findByPrecoMaior(@Param('valor', ParseFloatPipe) valor: number) {
  return this.produtoService.findByPrecoMaior(valor);
}

  @Get('/preco/menor/:valor')
findByPrecoMenor(@Param('valor', ParseFloatPipe) valor: number) {
  return this.produtoService.findByPrecoMenor(valor);
}

}