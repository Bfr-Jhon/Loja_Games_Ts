import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, MoreThan, LessThan } from "typeorm";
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

        await this.findById(produto.id);

        return await this.produtoRepository.save(produto);
    }

    async delete(id: number) {

        await this.findById(id);

        await this.produtoRepository.delete(id);
    }

    // EXTRA - Produtos com preço maior que X
    async findByPrecoMaior(valor: number): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: {
                preco: MoreThan(valor)
            },
            relations: ["categoria"]
        });
    }

    // EXTRA - Produtos com preço menor que X
    async findByPrecoMenor(valor: number): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: {
                preco: LessThan(valor)
            },
            relations: ["categoria"]
        });
    }
}