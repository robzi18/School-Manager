import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { handleTraineeCommand } from '../src/traineeCommands.js';
import { loadTraineeData, saveTraineeData } from '../src/storage.js';

const { mockPromptFn, getFakeTrainees, setFakeTrainees } = vi.hoisted(() => {
  let store = [];
  return {
    mockPromptFn: vi.fn(() => 'Y'),
    getFakeTrainees: () => store,
    setFakeTrainees: (next) => {
      store = [...next];
    },
  };
});

vi.mock('prompt-sync', () => ({
  default: () => mockPromptFn,
}));

vi.mock('../src/storage.js', () => ({
  loadTraineeData: vi.fn(() => [...getFakeTrainees()]),
  saveTraineeData: vi.fn((updated) => {
    setFakeTrainees(updated);
  }),
}));

describe('Trainee commands', () => {
  beforeEach(() => {
    setFakeTrainees([]);
    mockPromptFn.mockReset();
    mockPromptFn.mockReturnValue('Y');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
  // -------ADD TRAINEE TESTS
  test('adds a trainee with valid names and a 5-digit ID when confirmed with Y', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleTraineeCommand('ADD', ['alice', 'smith']);

    expect(getFakeTrainees()).toHaveLength(1);
    expect(getFakeTrainees()[0]).toMatchObject({
      firstName: 'Alice',
      lastName: 'Smith',
    });
    expect(getFakeTrainees()[0].id).toMatch(/^\d{5}$/);
    expect(saveTraineeData).toHaveBeenCalledTimes(1);
    expect(log).toHaveBeenCalled();
  });
  //  TEST FOR FAILING ADD ON ABORTING THE PROCESS.
  test('does not add a trainee when confirmation is N', () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    mockPromptFn.mockReturnValueOnce('N');

    handleTraineeCommand('ADD', ['alice', 'smith']);

    expect(getFakeTrainees()).toHaveLength(0);
    expect(saveTraineeData).not.toHaveBeenCalled();
  });

  //  TEST ADDING A TRAINEE USING INVALID NAME.
  test('rejects invalid names with numbers', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleTraineeCommand('ADD', ['Alice123', 'Smith']);

    const output = log.mock.calls.flat().join('\n');
    expect(getFakeTrainees()).toHaveLength(0);
    expect(output).toContain(
      'Please enter valid names (letters, spaces, or hyphens only).'
    );
  });
  // -------GET ALL TRAINEE TEST
  test('lists all trainees with ALL', () => {
    setFakeTrainees([{ id: '00123', firstName: 'Alice', lastName: 'Smith' }]);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleTraineeCommand('ALL', []);

    const allOutput = log.mock.calls.flat().join('\n');
    expect(allOutput).toContain('Alice');
    expect(allOutput).toContain('Total: 1');
  });
  // -------GET A TRAINEE WITH ID TEST
  test('finds a trainee by ID with GET', () => {
    setFakeTrainees([{ id: '00123', firstName: 'Alice', lastName: 'Smith' }]);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleTraineeCommand('GET', ['00123']);

    const output = log.mock.calls.flat().join('\n');
    expect(output).toContain('00123');
    expect(output).toContain('Alice');
  });
  // -------TRY TO GET A TRAINEE WITH INVALID ID TEST
  test('shows a message when GET does not find a matching trainee', () => {
    setFakeTrainees([{ id: '00123', firstName: 'Alice', lastName: 'Smith' }]);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleTraineeCommand('GET', ['99999']);

    const output = log.mock.calls.flat().join('\n');
    expect(output).toContain('There is no trainee with ID');
  });
  // -------SEARCH A TRAINEE WITH NAME TEST
  test('searches a trainee by name with SEARCH', () => {
    setFakeTrainees([{ id: '00123', firstName: 'Alice', lastName: 'Smith' }]);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});

    handleTraineeCommand('SEARCH', ['alice']);

    const output = log.mock.calls.flat().join('\n');
    expect(output).toContain('Alice');
    expect(output).toContain('Smith');
  });

  // -------UPDATE A TRAINEE WITH ID TEST
  test('updates an existing trainee with UPDATE', () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    setFakeTrainees([{ id: '00123', firstName: 'Alice', lastName: 'Smith' }]);

    handleTraineeCommand('UPDATE', ['00123', 'alicia', 'jones']);

    expect(getFakeTrainees()[0]).toEqual({
      id: '00123',
      firstName: 'Alicia',
      lastName: 'Jones',
    });
  });
  // -------DELETE A TRAINEE WITH ID TEST
  test('deletes an existing trainee with DELETE', () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    setFakeTrainees([{ id: '00123', firstName: 'Alice', lastName: 'Smith' }]);

    handleTraineeCommand('DELETE', ['00123']);

    expect(getFakeTrainees()).toHaveLength(0);
  });
});
