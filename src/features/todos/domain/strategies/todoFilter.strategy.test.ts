import { TodoEntity } from '../entities';
import {
	AllTodosFilterStrategy,
	CompletedTodosFilterStrategy,
	PendingTodosFilterStrategy,
	TodoFilterStrategyFactory
} from './todoFilter.strategy';

describe('tests in todoFilter.strategy.ts', () => {
	const todos = [
		new TodoEntity(1, 'Todo 1', false),
		new TodoEntity(2, 'Todo 2', true),
		new TodoEntity(3, 'Todo 3', false)
	];

	test('AllTodosFilterStrategy should return all todos', () => {
		const strategy = new AllTodosFilterStrategy();
		expect(strategy.filter(todos)).toEqual(todos);
	});

	test('CompletedTodosFilterStrategy should return only completed todos', () => {
		const strategy = new CompletedTodosFilterStrategy();
		expect(strategy.filter(todos)).toEqual([todos[1]]);
	});

	test('PendingTodosFilterStrategy should return only pending todos', () => {
		const strategy = new PendingTodosFilterStrategy();
		expect(strategy.filter(todos)).toEqual([todos[0], todos[2]]);
	});

	test('TodoFilterStrategyFactory should return the right strategy', () => {
		expect(TodoFilterStrategyFactory.create(undefined)).toBeInstanceOf(AllTodosFilterStrategy);
		expect(TodoFilterStrategyFactory.create(true)).toBeInstanceOf(CompletedTodosFilterStrategy);
		expect(TodoFilterStrategyFactory.create(false)).toBeInstanceOf(PendingTodosFilterStrategy);
	});
});
