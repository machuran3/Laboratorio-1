import { type ValidationType, AppError, ZERO } from '../../../../core';
import { type CoreDto } from '../../../shared';

export class GetTodosFilterDto implements CoreDto<GetTodosFilterDto> {
	private constructor(public readonly completed?: boolean) {}

	public validate(_dto: GetTodosFilterDto): void {
		// Validation is performed during static creation from raw query values.
	}

	/**
	 * Creates a validated GetTodosFilterDto from query parameters.
	 * @param object Raw query parameters
	 * @returns A new GetTodosFilterDto instance
	 */
	public static create(object: Record<string, unknown>): GetTodosFilterDto {
		const { completed } = object;
		if (completed === undefined) {
			return new GetTodosFilterDto(undefined);
		}

		const errors: ValidationType[] = [];
		let parsedCompleted: boolean | undefined;

		if (typeof completed === 'boolean') {
			parsedCompleted = completed;
		} else if (completed === 'true') {
			parsedCompleted = true;
		} else if (completed === 'false') {
			parsedCompleted = false;
		} else {
			errors.push({
				fields: ['completed'],
				constraint: 'completed must be a valid boolean (true or false)'
			});
		}

		if (errors.length > ZERO) {
			throw AppError.badRequest('Error validating todos filter', errors);
		}

		return new GetTodosFilterDto(parsedCompleted);
	}
}
