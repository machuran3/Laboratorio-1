import { AppError } from '../../../../core';
import { GetTodosFilterDto } from './getAll.dto';

describe('tests in getAll.dto.ts', () => {
	test('should return undefined completed when not provided', () => {
		const dto = GetTodosFilterDto.create({});
		expect(dto.completed).toBeUndefined();
	});

	test('should parse "true" and true as true', () => {
		expect(GetTodosFilterDto.create({ completed: 'true' }).completed).toBe(true);
		expect(GetTodosFilterDto.create({ completed: true }).completed).toBe(true);
	});

	test('should parse "false" and false as false', () => {
		expect(GetTodosFilterDto.create({ completed: 'false' }).completed).toBe(false);
		expect(GetTodosFilterDto.create({ completed: false }).completed).toBe(false);
	});

	test('should throw AppError.badRequest for invalid completed value', () => {
		expect(() => GetTodosFilterDto.create({ completed: 'invalid' })).toThrow(AppError);
	});
});
