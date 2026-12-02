import { type PaginationDto, type PaginationResponseEntity } from '../../../shared';
import { type TodoEntity } from '../entities';
import { type TodoRepository } from '../repositories/respository';

export interface GetTodosUseCase {
	execute: (pagination: PaginationDto, completed?: boolean) => Promise<PaginationResponseEntity<TodoEntity[]>>;
}

export class GetTodos implements GetTodosUseCase {
	constructor(private readonly repository: TodoRepository) {}

	async execute(pagination: PaginationDto, completed?: boolean): Promise<PaginationResponseEntity<TodoEntity[]>> {
		if (completed !== undefined) {
			return await this.repository.getAll(pagination, completed);
		}
		return await this.repository.getAll(pagination);
	}
}
