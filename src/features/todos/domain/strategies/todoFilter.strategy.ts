import { type TodoEntity } from '../entities';

export interface TodoFilterStrategy {
	filter: (todos: TodoEntity[]) => TodoEntity[];
}

export class AllTodosFilterStrategy implements TodoFilterStrategy {
	public filter(todos: TodoEntity[]): TodoEntity[] {
		return todos;
	}
}

export class CompletedTodosFilterStrategy implements TodoFilterStrategy {
	public filter(todos: TodoEntity[]): TodoEntity[] {
		return todos.filter((todo) => todo.isCompleted);
	}
}

export class PendingTodosFilterStrategy implements TodoFilterStrategy {
	public filter(todos: TodoEntity[]): TodoEntity[] {
		return todos.filter((todo) => !todo.isCompleted);
	}
}

export class TodoFilterStrategyFactory {
	public static create(completed?: boolean): TodoFilterStrategy {
		if (completed === undefined) {
			return new AllTodosFilterStrategy();
		}
		return completed ? new CompletedTodosFilterStrategy() : new PendingTodosFilterStrategy();
	}
}
