import assert from 'node:assert/strict';
import test from 'node:test';
import { inferDecisionLanguage } from './decision-language';

test('infers Russian from legacy decision text', () => {
  assert.equal(
    inferDecisionLanguage(
      {
        title: 'Внешний рывок и новые горизонты',
        summary: 'Перейти на новую работу для освоения иных технологий.',
        options: [],
      },
      'en'
    ),
    'ru'
  );
});

test('infers English from legacy decision text', () => {
  assert.equal(
    inferDecisionLanguage(
      {
        title: 'A new career direction',
        summary: 'Move to a new company to learn different technologies.',
        options: [],
      },
      'ru'
    ),
    'en'
  );
});

test('prefers the saved content language over language detection', () => {
  assert.equal(
    inferDecisionLanguage(
      {
        contentLanguage: 'ru',
        title: 'Move to a new company',
      },
      'en'
    ),
    'ru'
  );
});
