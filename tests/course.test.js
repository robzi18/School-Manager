import { describe, expect, test, vi } from 'vitest';
import { handleCourseCommand } from '../src/courseCommands.js';

describe('Course commands', () => {
  test('ADD without date shows error', () => {
    const log = vi.spyOn(console, 'log');
    handleCourseCommand('ADD', ['JavaScript']);
    expect(log.mock.calls[0][0]).toContain(
      'ERROR: Must provide course name and start date'
    );
    log.mockRestore();
  });
  test('ADD with wrong date format shows error', () => {
    const log = vi.spyOn(console, 'log');
    handleCourseCommand('ADD', ['JavaScript', '15-01-2026']);
    expect(log.mock.calls[0][0]).toContain(
      'ERROR: Invalid start date. Must be in yyyy-MM-dd format'
    );
    log.mockRestore();
  });

  test('JOIN without trainee ID shows error', () => {
    const log = vi.spyOn(console, 'log');
    handleCourseCommand('JOIN', ['123']);
    expect(log.mock.calls[0][0]).toContain(
      'ERROR: Must provide course ID and trainee ID'
    );
    log.mockRestore();
  });

  test('unknown subcommand shows error', () => {
    const log = vi.spyOn(console, 'log');
    handleCourseCommand('BLAH', []);
    expect(log.mock.calls[0][0]).toContain('Unknown course command');
    log.mockRestore();
  });
});
