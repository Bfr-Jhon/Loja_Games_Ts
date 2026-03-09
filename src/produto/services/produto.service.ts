import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";

@Injectable()
export class ProdutoService {

    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>
    ) {}

    async findAll(): Promise<Produto[]> {
        return await this.produtoRepository.find({
            relations: ["categoria"]
        });
    }

    async findById(id: number): Promise<Produto> {

        const produto = await this.produtoRepository.findOne({
            where: { id },
            relations: ["categoria"]
        });

        if (!produto)
            throw new NotFoundException("Produto não encontrado");

        return produto;
    }

    async create(produto: Produto): Promise<Produto> {
        return await this.produtoRepository.save(produto);
    }

    async update(produto: Produto): Promise<Produto> {

        const buscaProduto = await this.findById(produto.id);

        if (!buscaProduto)
            throw new NotFoundException("Produto não encontrado");

        return await this.produtoRepository.save(produto);
    }

    async delete(id: number) {

        const buscaProduto = await this.findById(id);

        if (!buscaProduto)
            throw new NotFoundException("Produto não encontrado");

        await this.produtoRepository.delete(id);
    }
}